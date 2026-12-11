import type { Metadata } from "next";
import { headers } from "next/headers";
import { notFound } from "next/navigation";
import { getAllWeddingSlugs, getWeddingBySlug } from "@/data/weddings";
import { resolveRequestOrigin, SITE_NAME } from "@/lib/site-url";
import { WeddingInvitationView } from "@/components/sections/WeddingInvitationView";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{ guest?: string; to?: string }>;
}

export function generateStaticParams() {
  return getAllWeddingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const [{ slug }, resolvedSearch] = await Promise.all([params, searchParams]);
  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return {
      title: "આમંત્રણ મળ્યું નથી",
    };
  }

  const rawGuest = (resolvedSearch.guest ?? resolvedSearch.to)?.trim();
  const guestName = rawGuest ? rawGuest.slice(0, 80) : null;
  const origin = resolveRequestOrigin(await headers());

  const title = guestName
    ? `આદરણીય શ્રી ${guestName}ને નિમંત્રણ — ${wedding.coupleDisplayTitle}`
    : `${wedding.coupleDisplayTitle} — શુભ લગ્ન કંકોત્રી`;

  const ogTitle = guestName
    ? `🙏 આદરણીય શ્રી ${guestName} અને સહપરિવારને નિમંત્રણ • ${wedding.coupleDisplayTitle}`
    : `${wedding.coupleDisplayTitle} — શુભ લગ્ન કંકોત્રી`;

  const description = guestName
    ? `${wedding.coupleDisplayTitle} ના શુભ લગ્નનું હાર્દિક નિમંત્રણ • ${wedding.weddingDateDisplay} • ${wedding.venue.name}, ${wedding.weddingCityDisplay}`
    : `${wedding.weddingDateDisplay} • ${wedding.venue.name}, ${wedding.weddingCityDisplay} — ${wedding.invitationQuote}`;

  const canonicalUrl = `${origin}/${wedding.slug}`;
  const shareUrl = guestName
    ? `${canonicalUrl}?guest=${encodeURIComponent(guestName)}`
    : canonicalUrl;
  const ogImageUrl = `${origin}/${wedding.slug}/opengraph-image`;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: ogTitle,
      description,
      type: "website",
      locale: "gu_IN",
      siteName: SITE_NAME,
      url: shareUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: `${wedding.coupleDisplayTitle} — શુભ લગ્ન કંકોત્રી`,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: ogTitle,
      description,
      images: [ogImageUrl],
    },
  };
}

export default async function WeddingPage({ params }: PageProps) {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);

  if (!wedding) {
    notFound();
  }

  return <WeddingInvitationView wedding={wedding} />;
}
