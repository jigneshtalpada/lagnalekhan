import type { Metadata, Viewport } from "next";
import {
  Hind_Vadodara,
  Noto_Sans_Gujarati,
  Noto_Serif_Gujarati,
  Shrikhand,
} from "next/font/google";
import "./globals.css";
import { getSiteUrl, SITE_NAME } from "@/lib/site-url";

const shrikhand = Shrikhand({
  weight: "400",
  subsets: ["gujarati", "latin"],
  variable: "--font-shrikhand",
  display: "swap",
});

const notoSerifGujarati = Noto_Serif_Gujarati({
  subsets: ["gujarati", "latin"],
  variable: "--font-noto-serif-gu",
  display: "swap",
});

const hindVadodara = Hind_Vadodara({
  weight: ["400", "500", "600", "700"],
  subsets: ["gujarati", "latin"],
  variable: "--font-hind-vadodara",
  display: "swap",
});

const notoSansGujarati = Noto_Sans_Gujarati({
  subsets: ["gujarati", "latin"],
  variable: "--font-noto-sans-gu",
  display: "swap",
});

const ROOT_TITLE = "લગ્નલેખન • શાહી ગુજરાતી ડિજિટલ લગ્ન કંકોત્રી";
const ROOT_DESCRIPTION =
  "પરંપરાગત ગુજરાતી સ્નેહ અને આધુનિક ડિજિટલ કલાત્મકતાથી સજાવેલી શાહી લગ્ન કંકોત્રી — ૭ ગુજરાતી થીમ્સ, સંગીત અને RSVP સાથે";

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: ROOT_TITLE,
    template: `%s | ${SITE_NAME}`,
  },
  description: ROOT_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "ગુજરાતી લગ્ન કંકોત્રી",
    "ડિજિટલ કંકોત્રી",
    "લગ્ન આમંત્રણ",
    "lagnalekhan.in",
    "શાહી ગુજરાતી કંકોત્રી",
  ],
  openGraph: {
    type: "website",
    locale: "gu_IN",
    siteName: SITE_NAME,
    title: ROOT_TITLE,
    description: ROOT_DESCRIPTION,
    url: "/",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: ROOT_TITLE,
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: ROOT_TITLE,
    description: ROOT_DESCRIPTION,
    images: ["/opengraph-image"],
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: "#5A0F1E",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="gu"
      className={[
        shrikhand.variable,
        notoSerifGujarati.variable,
        hindVadodara.variable,
        notoSansGujarati.variable,
      ].join(" ")}
    >
      <body className="font-gu-body antialiased selection:bg-[#C9A227]/30 selection:text-[#5A0F1E]">
        {children}
      </body>
    </html>
  );
}
