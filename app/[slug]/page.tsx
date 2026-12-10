import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAllWeddingSlugs, getWeddingBySlug } from "@/data/weddings";
import { WeddingInvitationView } from "@/components/sections/WeddingInvitationView";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getAllWeddingSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);
  if (!wedding) {
    return {
      title: "આમંત્રણ મળ્યું નથી",
    };
  }

  const title = `${wedding.coupleDisplayTitle} — શુભ લગ્ન કંકોત્રી`;
  const description = `${wedding.invitationBody} • ${wedding.weddingDateDisplay} • ${wedding.venue.name}`;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "gu_IN",
      siteName: "લગ્નલેખન (lagnalekhan.in)",
      url: `/${wedding.slug}`,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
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
