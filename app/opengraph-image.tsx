import { OG_SIZE, renderGujaratiOgCard } from "@/lib/og-render";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "લગ્નલેખન • શાહી ગુજરાતી ડિજિટલ લગ્ન કંકોત્રી";

export default async function RootOpenGraphImage() {
  const png = await renderGujaratiOgCard({
    theme: "kumkum-royal",
    topLine: "॥ શ્રી ગણેશાય નમઃ ॥ • આપ સૌને ભાવભર્યું સ્વાગત",
    mainTitle: "લગ્નલેખન",
    subtitle: "શાહી ગુજરાતી ડિજિટલ લગ્ન કંકોત્રી",
    pillText: "૭ શાહી ગુજરાતી થીમ • સંગીત • લાઇવ RSVP",
    footerText: "lagnalekhan.in — પરંપરાગત સ્નેહ અને ડિજિટલ કલાત્મકતા",
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
