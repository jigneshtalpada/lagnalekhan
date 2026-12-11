import { getAllWeddingSlugs, getWeddingBySlug } from "@/data/weddings";
import { OG_SIZE, renderGujaratiOgCard } from "@/lib/og-render";

export const runtime = "nodejs";
export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllWeddingSlugs().map((slug) => ({ slug }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);

  const png = await renderGujaratiOgCard({
    theme: wedding?.theme ?? "kumkum-royal",
    topLine: "॥ શ્રી ગણેશાય નમઃ ॥ • આપ સૌને હાર્દિક નિમંત્રણ",
    mainTitle: wedding?.coupleDisplayTitle ?? "શુભ વિવાહ",
    subtitle: wedding
      ? `${wedding.groom.fullName} અને ${wedding.bride.fullName}`
      : "શાહી ગુજરાતી લગ્ન કંકોત્રી",
    pillText: `${wedding?.weddingDateDisplay ?? "મંગલ લગ્નોત્સવ"} • ${wedding?.weddingCityDisplay ?? "ગુજરાત"}`,
    footerText: "lagnalekhan.in — શાહી ગુજરાતી ડિજિટલ કંકોત્રી",
    groomPhotoPath: wedding?.groom.photo.src,
    bridePhotoPath: wedding?.bride.photo.src,
  });

  return new Response(new Uint8Array(png), {
    headers: {
      "Content-Type": contentType,
      "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
    },
  });
}
