import { NextResponse } from "next/server";
import { z } from "zod";
import { getWeddingBySlug } from "@/data/weddings";

const rsvpRequestSchema = z.object({
  slug: z.string().trim().min(1),
  name: z.string().trim().min(2).max(100),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/),
  guestsCount: z.number().int().min(1).max(20),
  attendingEvents: z.array(z.string().min(1)).min(1).max(20),
  message: z.string().trim().max(400).optional(),
});

export interface StoredRsvpRecord {
  slug: string;
  name: string;
  phone: string;
  guestsCount: number;
  attendingEvents: string[];
  message?: string;
  submittedAt: string;
}

// Seeded demo responses + runtime submissions when external DB isn't configured
const demoRsvps: StoredRsvpRecord[] = [
  {
    slug: "rahul-weds-priya",
    name: "કેતનભાઈ અને મીનાબેન શાહ",
    phone: "9825011223",
    guestsCount: 4,
    attendingEvents: ["sangeet-garba", "jaan-aagman", "hastmelap", "swaruchi-bhojan"],
    message: "સહપરિવાર ગરબા અને લગ્નમાં અચૂક પધારીશું!",
    submittedAt: "2026-12-08T11:30:00.000Z",
  },
  {
    slug: "rahul-weds-priya",
    name: "કિરીટભાઈ અમીન (મામા પક્ષ)",
    phone: "9898044556",
    guestsCount: 6,
    attendingEvents: [
      "ganesh-sthapana",
      "mandap-muhurat",
      "pithi-haldi",
      "sangeet-garba",
      "hastmelap",
      "swaruchi-bhojan",
    ],
    message: "મામેરાની તૈયારીઓ સાથે આનંદભેર આવીએ છીએ.",
    submittedAt: "2026-12-09T14:15:00.000Z",
  },
  {
    slug: "kirtan-weds-diya",
    name: "દીપકભાઈ ગાંધી",
    phone: "9725033445",
    guestsCount: 3,
    attendingEvents: ["haldi-kirtan", "garba-kirtan", "hastmelap-kirtan"],
    message: "હાર્દિક શુભેચ્છાઓ!",
    submittedAt: "2026-12-09T16:40:00.000Z",
  },
];

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const slug = searchParams.get("slug")?.trim() ?? "";
  const pin = searchParams.get("pin")?.trim() ?? "";

  const expectedPin = process.env.ADMIN_PIN ?? "1234";
  if (pin !== expectedPin) {
    return NextResponse.json({ ok: false, error: "Unauthorized PIN" }, { status: 401 });
  }

  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return NextResponse.json({ ok: false, error: "Wedding not found" }, { status: 404 });
  }

  let records: StoredRsvpRecord[] = [];
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (supabaseUrl && supabaseKey) {
    try {
      const sbRes = await fetch(
        `${supabaseUrl.replace(/\/$/, "")}/rest/v1/rsvps?wedding_slug=eq.${encodeURIComponent(slug)}&order=submitted_at.desc`,
        {
          headers: {
            apikey: supabaseKey,
            Authorization: `Bearer ${supabaseKey}`,
          },
          cache: "no-store",
        }
      );
      if (sbRes.ok) {
        const rows = (await sbRes.json()) as Array<{
          wedding_slug: string;
          guest_name: string;
          phone: string;
          guests_count: number;
          attending_events: string[];
          message?: string | null;
          submitted_at: string;
        }>;
        records = rows.map((r) => ({
          slug: r.wedding_slug,
          name: r.guest_name,
          phone: r.phone,
          guestsCount: r.guests_count,
          attendingEvents: Array.isArray(r.attending_events) ? r.attending_events : [],
          message: r.message ?? undefined,
          submittedAt: r.submitted_at,
        }));
      }
    } catch {
      records = demoRsvps.filter((r) => r.slug === slug);
    }
  } else {
    records = demoRsvps.filter((r) => r.slug === slug);
  }

  const eventCounts: Record<string, number> = {};
  for (const ev of wedding.events) {
    eventCounts[ev.id] = 0;
  }

  let totalGuests = 0;
  for (const rec of records) {
    totalGuests += rec.guestsCount;
    for (const evId of rec.attendingEvents) {
      eventCounts[evId] = (eventCounts[evId] ?? 0) + rec.guestsCount;
    }
  }

  return NextResponse.json({
    ok: true,
    records,
    totalFamilies: records.length,
    totalGuests,
    eventCounts,
  });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = rsvpRequestSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { ok: false, error: "Validation failed", details: parsed.error.flatten() },
      { status: 400 }
    );
  }

  const wedding = getWeddingBySlug(parsed.data.slug);
  if (!wedding) {
    return NextResponse.json({ ok: false, error: "Wedding not found" }, { status: 404 });
  }

  const record: StoredRsvpRecord = {
    ...parsed.data,
    submittedAt: new Date().toISOString(),
  };

  // Option 1: Google Sheets Apps Script Webhook
  const sheetsUrl = process.env.GOOGLE_SHEETS_WEBHOOK_URL;
  if (sheetsUrl) {
    try {
      const sheetRes = await fetch(sheetsUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
      });
      if (!sheetRes.ok) {
        return NextResponse.json(
          { ok: false, error: "Upstream Google Sheets webhook rejected submission" },
          { status: 502 }
        );
      }
      return NextResponse.json({ ok: true, mode: "google-sheets", record }, { status: 201 });
    } catch {
      return NextResponse.json(
        { ok: false, error: "Failed to reach Google Sheets webhook" },
        { status: 502 }
      );
    }
  }

  // Option 2: Supabase REST insert
  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      const sbRes = await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/rsvps`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          wedding_slug: record.slug,
          guest_name: record.name,
          phone: record.phone,
          guests_count: record.guestsCount,
          attending_events: record.attendingEvents,
          message: record.message ?? null,
          submitted_at: record.submittedAt,
        }),
      });
      if (!sbRes.ok) {
        return NextResponse.json({ ok: false, error: "Supabase insert failed" }, { status: 502 });
      }
      return NextResponse.json({ ok: true, mode: "supabase", record }, { status: 201 });
    } catch {
      return NextResponse.json({ ok: false, error: "Failed to reach Supabase" }, { status: 502 });
    }
  }

  // Option 3: Local verified demo fallback
  demoRsvps.unshift(record);
  return NextResponse.json({ ok: true, mode: "demo", record }, { status: 201 });
}
