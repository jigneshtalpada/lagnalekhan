import { NextResponse } from "next/server";
import { z } from "zod";
import { getWeddingBySlug } from "@/data/weddings";
import type { WishEntry } from "@/lib/types";

const wishSchema = z.object({
  slug: z.string().trim().min(1),
  name: z.string().trim().min(2).max(60),
  relation: z.string().trim().max(50).optional(),
  message: z.string().trim().min(2).max(260),
});

const memoryWishes: Record<string, WishEntry[]> = {};

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON payload" }, { status: 400 });
  }

  const parsed = wishSchema.safeParse(body);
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

  const wish: WishEntry = {
    id: `wish-${Date.now()}`,
    name: parsed.data.name,
    relation: parsed.data.relation,
    message: parsed.data.message,
    createdAt: new Date().toISOString(),
  };

  const supabaseUrl = process.env.SUPABASE_URL;
  const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (supabaseUrl && supabaseKey) {
    try {
      await fetch(`${supabaseUrl.replace(/\/$/, "")}/rest/v1/wishes`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          apikey: supabaseKey,
          Authorization: `Bearer ${supabaseKey}`,
          Prefer: "return=minimal",
        },
        body: JSON.stringify({
          wedding_slug: parsed.data.slug,
          name: wish.name,
          relation: wish.relation ?? null,
          message: wish.message,
          created_at: wish.createdAt,
        }),
      });
    } catch {
      // Graceful non-blocking fallback for guestbook preview
    }
  }

  memoryWishes[parsed.data.slug] = [wish, ...(memoryWishes[parsed.data.slug] ?? [])];
  return NextResponse.json({ ok: true, wish }, { status: 201 });
}
