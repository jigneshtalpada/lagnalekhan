import type { Metadata, Viewport } from "next";
import {
  Hind_Vadodara,
  Noto_Sans_Gujarati,
  Noto_Serif_Gujarati,
  Shrikhand,
} from "next/font/google";
import "./globals.css";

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

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "https://lagnalekhan.in"),
  title: {
    default: "લગ્નલેખન • શાહી ગુજરાતી ડિજિટલ લગ્ન કંકોત્રી",
    template: "%s | લગ્નલેખન (lagnalekhan.in)",
  },
  description:
    "પરંપરાગત ગુજરાતી સ્નેહ અને આધુનિક ડિજિટલ કલાત્મકતાથી સજાવેલી શાહી લગ્ન કંકોત્રી — lagnalekhan.in",
  applicationName: "લગ્નલેખન (lagnalekhan.in)",
  keywords: [
    "ગુજરાતી લગ્ન કંકોત્રી",
    "ડિજિટલ કંકોત્રી",
    "લગ્ન આમંત્રણ",
    "lagnalekhan.in",
    "શાહી ગુજરાતી કંકોત્રી",
  ],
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
