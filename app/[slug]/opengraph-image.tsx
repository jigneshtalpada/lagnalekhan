import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import sharp from "sharp";
import { getWeddingBySlug } from "@/data/weddings";
import type { ThemeVariant } from "@/lib/types";

async function loadPortraitPngDataUri(publicRelPath?: string): Promise<string | null> {
  if (!publicRelPath || !publicRelPath.startsWith("/")) return null;
  try {
    const absPath = path.join(process.cwd(), "public", publicRelPath.replace(/^\/+/, ""));
    const raw = await readFile(absPath);
    const pngBuf = await sharp(raw)
      .resize(168, 168, { fit: "cover", position: "top" })
      .png()
      .toBuffer();
    return `data:image/png;base64,${pngBuf.toString("base64")}`;
  } catch {
    return null;
  }
}

export const runtime = "nodejs";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const OG_PALETTES: Record<
  ThemeVariant,
  { bgTop: string; bgBot: string; accent: string; pillBg: string }
> = {
  "kumkum-royal": {
    bgTop: "#5A0F1E",
    bgBot: "#2D0710",
    accent: "#C9A227",
    pillBg: "#B3122B",
  },
  "haldi-mehndi": {
    bgTop: "#253812",
    bgBot: "#152108",
    accent: "#F4B41A",
    pillBg: "#4F6B2C",
  },
  "patola-magenta": {
    bgTop: "#4D0823",
    bgBot: "#240310",
    accent: "#D4A024",
    pillBg: "#9E1349",
  },
  "peacock-morpankh": {
    bgTop: "#07353B",
    bgBot: "#031E22",
    accent: "#D8A82E",
    pillBg: "#0B5D63",
  },
  "bandhani-saffron": {
    bgTop: "#5E1D09",
    bgBot: "#2B0C04",
    accent: "#F4B41A",
    pillBg: "#C84B12",
  },
  "mogra-chandan": {
    bgTop: "#422518",
    bgBot: "#221109",
    accent: "#C9A227",
    pillBg: "#8B5E34",
  },
  "navratri-neela": {
    bgTop: "#0D1E3D",
    bgBot: "#071022",
    accent: "#D9AC32",
    pillBg: "#1A3A6E",
  },
};

export default async function OpenGraphImage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const wedding = getWeddingBySlug(slug);

  const [shrikhandFont, hindFont, groomPortraitUri, bridePortraitUri] = await Promise.all([
    readFile(path.join(process.cwd(), "lib/fonts/Shrikhand-Regular.ttf")),
    readFile(path.join(process.cwd(), "lib/fonts/HindVadodara-SemiBold.ttf")),
    loadPortraitPngDataUri(wedding?.groom.photo.src),
    loadPortraitPngDataUri(wedding?.bride.photo.src),
  ]);

  const palette = OG_PALETTES[wedding?.theme ?? "kumkum-royal"];

  const coupleGu = wedding?.coupleDisplayTitle ?? "શુભ વિવાહ";
  const subNames = wedding
    ? `${wedding.groom.fullName} અને ${wedding.bride.fullName}`
    : "શાહી ગુજરાતી લગ્ન કંકોત્રી";
  const dateGu = wedding?.weddingDateDisplay ?? "મંગલ લગ્નોત્સવ";
  const cityGu = wedding?.weddingCityDisplay ?? "ગુજરાત";
  const inviteLine = "॥ શ્રી ગણેશાય નમઃ ॥ • આપ સૌને હાર્દિક નિમંત્રણ";

  return new ImageResponse(
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        background: `linear-gradient(145deg, ${palette.bgTop} 0%, ${palette.bgBot} 100%)`,
        color: "#FFF8EC",
        position: "relative",
        padding: "48px",
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: "22px",
          border: `3px solid ${palette.accent}`,
          borderRadius: "28px",
          display: "flex",
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: "34px",
          border: "1px solid rgba(246, 227, 156, 0.45)",
          borderRadius: "20px",
          display: "flex",
        }}
      />

      <div
        style={{
          fontFamily: "HindVadodara",
          fontSize: 22,
          color: "#F3DE8A",
          marginBottom: 18,
          display: "flex",
        }}
      >
        {inviteLine}
      </div>

      {groomPortraitUri && bridePortraitUri && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "24px",
            marginBottom: 14,
          }}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={groomPortraitUri}
            alt={wedding?.groom.firstName ?? "Groom"}
            width={136}
            height={136}
            style={{
              borderRadius: "9999px",
              border: `4px solid ${palette.accent}`,
              objectFit: "cover",
            }}
          />
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: "9999px",
              backgroundColor: palette.pillBg,
              border: `2px solid ${palette.accent}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: 22,
              color: "#F6E39C",
            }}
          >
            ♥
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={bridePortraitUri}
            alt={wedding?.bride.firstName ?? "Bride"}
            width={136}
            height={136}
            style={{
              borderRadius: "9999px",
              border: `4px solid ${palette.accent}`,
              objectFit: "cover",
            }}
          />
        </div>
      )}

      <div
        style={{
          fontFamily: "Shrikhand",
          fontSize: 72,
          color: "#F6E39C",
          lineHeight: 1.35,
          paddingTop: 6,
          paddingBottom: 6,
          display: "flex",
        }}
      >
        {coupleGu}
      </div>

      <div
        style={{
          fontFamily: "HindVadodara",
          fontSize: 28,
          color: "#FFF8EC",
          marginTop: 2,
          display: "flex",
        }}
      >
        {subNames}
      </div>

      <div
        style={{
          marginTop: 22,
          backgroundColor: palette.pillBg,
          border: `2px solid ${palette.accent}`,
          borderRadius: "999px",
          padding: "11px 32px",
          fontFamily: "HindVadodara",
          fontSize: 24,
          color: "#FFF8EC",
          display: "flex",
        }}
      >
        {dateGu} • {cityGu}
      </div>

      <div
        style={{
          position: "absolute",
          bottom: 42,
          fontFamily: "HindVadodara",
          fontSize: 19,
          color: "#F3DE8A",
          opacity: 0.85,
          display: "flex",
        }}
      >
        lagnalekhan.in — શાહી ગુજરાતી ડિજિટલ કંકોત્રી
      </div>
    </div>,
    {
      ...size,
      fonts: [
        {
          name: "Shrikhand",
          data: shrikhandFont,
          style: "normal",
          weight: 400,
        },
        {
          name: "HindVadodara",
          data: hindFont,
          style: "normal",
          weight: 600,
        },
      ],
    }
  );
}
