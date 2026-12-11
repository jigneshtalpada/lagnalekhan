import { readFile } from "node:fs/promises";
import path from "node:path";
import sharp, { type OverlayOptions } from "sharp";
import type { ThemeVariant } from "@/lib/types";

export const OG_SIZE = { width: 1200, height: 630 } as const;

export const OG_PALETTES: Record<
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

function escapePango(text: string): string {
  return text
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

interface TextLayer {
  buffer: Buffer;
  width: number;
  height: number;
}

async function renderTextLayer(opts: {
  text: string;
  font: string;
  fontfile: string;
  color: string;
  dpi: number;
  maxWidth: number;
  maxHeight?: number;
}): Promise<TextLayer> {
  const markup = `<span foreground="${opts.color}">${escapePango(opts.text)}</span>`;
  const img = sharp({
    text: {
      text: markup,
      font: opts.font,
      fontfile: opts.fontfile,
      rgba: true,
      dpi: opts.dpi,
      align: "centre",
    },
  });

  let { data, info } = await img.png().toBuffer({ resolveWithObject: true });

  const needsWidthClamp = info.width > opts.maxWidth;
  const needsHeightClamp = opts.maxHeight ? info.height > opts.maxHeight : false;

  if (needsWidthClamp || needsHeightClamp) {
    const resized = await sharp(data)
      .resize({
        width: opts.maxWidth,
        height: opts.maxHeight,
        fit: "inside",
        withoutEnlargement: true,
      })
      .png()
      .toBuffer({ resolveWithObject: true });
    data = resized.data;
    info = resized.info;
  }

  return { buffer: data, width: info.width, height: info.height };
}

async function renderCircularPortrait(
  publicRelPath: string | undefined,
  size: number,
  borderColor: string
): Promise<Buffer | null> {
  if (!publicRelPath || !publicRelPath.startsWith("/")) return null;
  try {
    const absPath = path.join(process.cwd(), "public", publicRelPath.replace(/^\/+/, ""));
    const raw = await readFile(absPath);
    const innerSize = size - 8;
    const radius = innerSize / 2;

    const maskSvg = Buffer.from(
      `<svg width="${innerSize}" height="${innerSize}" xmlns="http://www.w3.org/2000/svg">
        <circle cx="${radius}" cy="${radius}" r="${radius}" fill="#ffffff"/>
      </svg>`
    );

    const circularInner = await sharp(raw)
      .resize(innerSize, innerSize, { fit: "cover", position: "top" })
      .ensureAlpha()
      .composite([{ input: maskSvg, blend: "dest-in" }])
      .png()
      .toBuffer();

    const ringRadius = size / 2 - 2;
    const ringSvg = Buffer.from(
      `<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
        <circle cx="${size / 2}" cy="${size / 2}" r="${ringRadius}" fill="none" stroke="${borderColor}" stroke-width="4"/>
      </svg>`
    );

    return await sharp({
      create: {
        width: size,
        height: size,
        channels: 4,
        background: { r: 0, g: 0, b: 0, alpha: 0 },
      },
    })
      .composite([
        { input: circularInner, left: 4, top: 4 },
        { input: ringSvg, left: 0, top: 0 },
      ])
      .png()
      .toBuffer();
  } catch {
    return null;
  }
}

function buildBackgroundSvg(opts: {
  bgTop: string;
  bgBot: string;
  accent: string;
  pillBg: string;
  pillWidth: number;
  pillHeight: number;
  pillTop: number;
  hasPortraits: boolean;
  portraitsTop: number;
  portraitSize: number;
}): Buffer {
  const {
    bgTop,
    bgBot,
    accent,
    pillBg,
    pillWidth,
    pillHeight,
    pillTop,
    hasPortraits,
    portraitsTop,
    portraitSize,
  } = opts;
  const pillLeft = Math.round((OG_SIZE.width - pillWidth) / 2);
  const pillRx = Math.round(pillHeight / 2);

  // Heart medallion between the two portraits
  const heartCenterY = portraitsTop + Math.round(portraitSize / 2);
  const heartMedallion = hasPortraits
    ? `<circle cx="600" cy="${heartCenterY}" r="22" fill="${pillBg}" stroke="${accent}" stroke-width="2.5"/>
       <path d="M600 ${heartCenterY + 8} C600 ${heartCenterY + 8} 588 ${heartCenterY + 1} 588 ${heartCenterY - 5} C588 ${heartCenterY - 9} 591.5 ${heartCenterY - 12} 595 ${heartCenterY - 12} C597.4 ${heartCenterY - 12} 599.2 ${heartCenterY - 10.5} 600 ${heartCenterY - 8.5} C600.8 ${heartCenterY - 10.5} 602.6 ${heartCenterY - 12} 605 ${heartCenterY - 12} C608.5 ${heartCenterY - 12} 612 ${heartCenterY - 9} 612 ${heartCenterY - 5} C612 ${heartCenterY + 1} 600 ${heartCenterY + 8} 600 ${heartCenterY + 8} Z" fill="#F6E39C"/>`
    : `<g transform="translate(600, 152)">
         <circle cx="0" cy="0" r="48" fill="${pillBg}" fill-opacity="0.7" stroke="${accent}" stroke-width="2.5"/>
         <circle cx="0" cy="0" r="39" fill="none" stroke="#F6E39C" stroke-opacity="0.5" stroke-width="1"/>
         <path d="M0 -24 L6 -6 L24 0 L6 6 L0 24 L-6 6 L-24 0 L-6 -6 Z" fill="#F6E39C"/>
         <circle cx="0" cy="0" r="6" fill="${pillBg}" stroke="#F6E39C" stroke-width="1.5"/>
       </g>`;

  const svg = `<svg width="${OG_SIZE.width}" height="${OG_SIZE.height}" viewBox="0 0 ${OG_SIZE.width} ${OG_SIZE.height}" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="${bgTop}"/>
        <stop offset="100%" stop-color="${bgBot}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="45%" r="55%">
        <stop offset="0%" stop-color="${accent}" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="${bgBot}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="1200" height="630" fill="url(#bgGrad)"/>
    <rect width="1200" height="630" fill="url(#glow)"/>
    <rect x="22" y="22" width="1156" height="586" rx="28" fill="none" stroke="${accent}" stroke-width="3"/>
    <rect x="34" y="34" width="1132" height="562" rx="20" fill="none" stroke="#F6E39C" stroke-opacity="0.45" stroke-width="1.5"/>
    <circle cx="52" cy="52" r="5" fill="${accent}"/>
    <circle cx="1148" cy="52" r="5" fill="${accent}"/>
    <circle cx="52" cy="578" r="5" fill="${accent}"/>
    <circle cx="1148" cy="578" r="5" fill="${accent}"/>
    ${heartMedallion}
    <rect x="${pillLeft}" y="${pillTop}" width="${pillWidth}" height="${pillHeight}" rx="${pillRx}" fill="${pillBg}" stroke="${accent}" stroke-width="2"/>
  </svg>`;

  return Buffer.from(svg);
}

export interface RenderOgCardInput {
  theme?: ThemeVariant;
  topLine: string;
  mainTitle: string;
  subtitle: string;
  pillText: string;
  footerText: string;
  groomPhotoPath?: string;
  bridePhotoPath?: string;
}

/**
 * Render a 1200x630 Gujarati Open Graph card using Sharp + Pango/HarfBuzz so Indic conjuncts and matras shape cleanly.
 */
export async function renderGujaratiOgCard(input: RenderOgCardInput): Promise<Buffer> {
  const palette = OG_PALETTES[input.theme ?? "kumkum-royal"];
  const shrikhandPath = path.join(process.cwd(), "lib/fonts/Shrikhand-Regular.ttf");
  const hindPath = path.join(process.cwd(), "lib/fonts/HindVadodara-SemiBold.ttf");

  const portraitSize = 132;

  const [groomBuf, brideBuf, topLayer, titleLayer, subLayer, pillLayer, footerLayer] =
    await Promise.all([
      renderCircularPortrait(input.groomPhotoPath, portraitSize, palette.accent),
      renderCircularPortrait(input.bridePhotoPath, portraitSize, palette.accent),
      renderTextLayer({
        text: input.topLine,
        font: "Hind Vadodara SemiBold",
        fontfile: hindPath,
        color: "#F3DE8A",
        dpi: 125,
        maxWidth: 1020,
      }),
      renderTextLayer({
        text: input.mainTitle,
        font: "Shrikhand",
        fontfile: shrikhandPath,
        color: "#F6E39C",
        dpi: 350,
        maxWidth: 1020,
        maxHeight: 112,
      }),
      renderTextLayer({
        text: input.subtitle,
        font: "Hind Vadodara SemiBold",
        fontfile: hindPath,
        color: "#FFF8EC",
        dpi: 155,
        maxWidth: 1020,
      }),
      renderTextLayer({
        text: input.pillText,
        font: "Hind Vadodara SemiBold",
        fontfile: hindPath,
        color: "#FFF8EC",
        dpi: 135,
        maxWidth: 940,
      }),
      renderTextLayer({
        text: input.footerText,
        font: "Hind Vadodara SemiBold",
        fontfile: hindPath,
        color: "#F3DE8A",
        dpi: 110,
        maxWidth: 980,
      }),
    ]);

  const hasPortraits = Boolean(groomBuf && brideBuf);
  const pillWidth = Math.min(1040, Math.max(320, pillLayer.width + 72));
  const pillHeight = Math.max(50, pillLayer.height + 22);

  // Vertical layout coordinates
  const topLineY = 56;
  const portraitsY = 104;
  const titleY = hasPortraits ? 258 : 226;
  const subtitleY = titleY + titleLayer.height + 12;
  const pillY = Math.min(468, subtitleY + subLayer.height + 24);
  const footerY = 554;

  const bgSvg = buildBackgroundSvg({
    bgTop: palette.bgTop,
    bgBot: palette.bgBot,
    accent: palette.accent,
    pillBg: palette.pillBg,
    pillWidth,
    pillHeight,
    pillTop: pillY,
    hasPortraits,
    portraitsTop: portraitsY,
    portraitSize,
  });

  const centerX = (layerWidth: number) => Math.round((OG_SIZE.width - layerWidth) / 2);

  const composites: OverlayOptions[] = [
    { input: topLayer.buffer, left: centerX(topLayer.width), top: topLineY },
    { input: titleLayer.buffer, left: centerX(titleLayer.width), top: titleY },
    { input: subLayer.buffer, left: centerX(subLayer.width), top: subtitleY },
    {
      input: pillLayer.buffer,
      left: centerX(pillLayer.width),
      top: pillY + Math.round((pillHeight - pillLayer.height) / 2),
    },
    { input: footerLayer.buffer, left: centerX(footerLayer.width), top: footerY },
  ];

  if (hasPortraits && groomBuf && brideBuf) {
    // 600 is center; heart medallion is 44px wide (578..622), gap 18px on each side
    const groomLeft = 600 - 22 - 18 - portraitSize;
    const brideLeft = 600 + 22 + 18;
    composites.push(
      { input: groomBuf, left: groomLeft, top: portraitsY },
      { input: brideBuf, left: brideLeft, top: portraitsY }
    );
  }

  return await sharp(bgSvg)
    .composite(composites)
    .png({ compressionLevel: 9, palette: true, quality: 92 })
    .toBuffer();
}
