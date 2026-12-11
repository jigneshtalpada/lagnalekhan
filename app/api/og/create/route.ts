import { NextRequest } from "next/server";
import { OG_PALETTES, renderGujaratiOgCard } from "@/lib/og-render";
import type { ThemeVariant } from "@/lib/types";

export const runtime = "nodejs";

function cleanParam(val: string | null, fallback: string, maxLen = 60): string {
  const trimmed = val?.trim();
  return trimmed ? trimmed.slice(0, maxLen) : fallback;
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const groom = cleanParam(searchParams.get("groom"), "રાહુલ", 40);
  const bride = cleanParam(searchParams.get("bride"), "પ્રિયા", 40);
  const date = cleanParam(searchParams.get("date"), "૧૪ ફેબ્રુઆરી, ૨૦૨૭", 60);
  const city = cleanParam(searchParams.get("city"), "અમદાવાદ", 50);
  const family = cleanParam(searchParams.get("family"), "પટેલ અને દેસાઈ પરિવાર", 70);
  const rawTheme = searchParams.get("theme")?.trim() ?? "kumkum-royal";
  const theme: ThemeVariant =
    rawTheme in OG_PALETTES ? (rawTheme as ThemeVariant) : "kumkum-royal";

  const png = await renderGujaratiOgCard({
    theme,
    topLine: "॥ શ્રી ગણેશાય નમઃ ॥ • શુભ લગ્ન આમંત્રણ",
    mainTitle: `${groom} અને ${bride}`,
    subtitle: `નિમંત્રક: ${family}`,
    pillText: `${date} • ${city}`,
    footerText: "lagnalekhan.in — લાઇવ ગુજરાતી ડિજિટલ કંકોત્રી",
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": "image/png",
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
