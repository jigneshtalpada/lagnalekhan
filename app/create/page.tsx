import type { Metadata } from "next";
import { headers } from "next/headers";
import { OG_PALETTES } from "@/lib/og-render";
import { resolveRequestOrigin, SITE_NAME } from "@/lib/site-url";
import { BuilderView } from "@/components/sections/BuilderView";

interface CreatePageProps {
  searchParams: Promise<{
    groom?: string;
    bride?: string;
    date?: string;
    city?: string;
    family?: string;
    theme?: string;
  }>;
}

export async function generateMetadata({ searchParams }: CreatePageProps): Promise<Metadata> {
  const params = await searchParams;
  const origin = resolveRequestOrigin(await headers());

  const groom = params.groom?.trim().slice(0, 40);
  const bride = params.bride?.trim().slice(0, 40);
  const date = params.date?.trim().slice(0, 60);
  const city = params.city?.trim().slice(0, 50);
  const family = params.family?.trim().slice(0, 70);
  const theme = params.theme?.trim();
  const hasCustom = Boolean(groom || bride || date || city || family || theme);

  if (!hasCustom) {
    const title = "લાઇવ કંકોત્રી બનાવી જુઓ";
    const ogTitle = "લાઇવ કંકોત્રી બનાવી જુઓ • લગ્નલેખન";
    const description =
      "તમારી વિગતો ભરીને ૭ ગુજરાતી થીમમાં લાઇવ લગ્ન કંકોત્રી પ્રિવ્યૂ બનાવો.";
    const ogImageUrl = `${origin}/opengraph-image`;

    return {
      metadataBase: new URL(origin),
      title,
      description,
      alternates: { canonical: `${origin}/create` },
      openGraph: {
        title: ogTitle,
        description,
        type: "website",
        locale: "gu_IN",
        siteName: SITE_NAME,
        url: `${origin}/create`,
        images: [
          {
            url: ogImageUrl,
            width: 1200,
            height: 630,
            alt: ogTitle,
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

  const coupleTitle = `${groom || "રાહુલ"} અને ${bride || "પ્રિયા"}`;
  const title = `${coupleTitle} — શુભ લગ્ન કંકોત્રી પ્રિવ્યૂ`;
  const description = [
    date || "૧૪ ફેબ્રુઆરી, ૨૦૨૭",
    city || "અમદાવાદ",
    family ? `નિમંત્રક: ${family}` : null,
  ]
    .filter(Boolean)
    .join(" • ");

  const qs = new URLSearchParams();
  if (groom) qs.set("groom", groom);
  if (bride) qs.set("bride", bride);
  if (date) qs.set("date", date);
  if (city) qs.set("city", city);
  if (family) qs.set("family", family);
  if (theme && theme in OG_PALETTES) qs.set("theme", theme);

  const queryStr = qs.toString();
  const pageUrl = `${origin}/create${queryStr ? `?${queryStr}` : ""}`;
  const ogImageUrl = `${origin}/api/og/create${queryStr ? `?${queryStr}` : ""}`;

  return {
    metadataBase: new URL(origin),
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: "gu_IN",
      siteName: SITE_NAME,
      url: pageUrl,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          alt: title,
          type: "image/png",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImageUrl],
    },
  };
}

export default function CreateInvitationPage() {
  return <BuilderView />;
}
