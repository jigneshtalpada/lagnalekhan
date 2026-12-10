import type { ThemeVariant } from "./types";

export type GateStyle =
  | "double-doors"
  | "curtain-bloom"
  | "silk-curtains"
  | "temple-arch"
  | "envelope-seal"
  | "scroll-unroll"
  | "starlight-curtain";

export type HeroStyle =
  | "palace-medallion"
  | "sunlit-garden"
  | "editorial-split"
  | "pichwai-shrine"
  | "kutch-sunburst"
  | "minimal-luxury"
  | "darbar-chandeliers";

export type CoupleStyle =
  | "stacked-arch"
  | "side-by-side"
  | "horizontal-split"
  | "paired-shrine"
  | "polaroid-folk"
  | "minimal-editorial"
  | "dark-velvet";

export type CountdownStyle =
  | "royal-boxes"
  | "circular-rings"
  | "diamond-tiles"
  | "lotus-pills"
  | "mirror-medallions"
  | "minimal-serif"
  | "starry-glass";

export type EventsStyle =
  | "cards"
  | "accordion-ribbon"
  | "woven-ledger"
  | "timeline-rail"
  | "kutch-stamps"
  | "clean-list"
  | "darbar-cards";

export interface ThemeArchitecture {
  gateStyle: GateStyle;
  heroStyle: HeroStyle;
  coupleStyle: CoupleStyle;
  countdownStyle: CountdownStyle;
  eventsStyle: EventsStyle;
  isLightHero: boolean;
  roshniGlow: string;
}

export const THEME_ARCHITECTURE: Record<ThemeVariant, ThemeArchitecture> = {
  "kumkum-royal": {
    gateStyle: "double-doors",
    heroStyle: "palace-medallion",
    coupleStyle: "stacked-arch",
    countdownStyle: "royal-boxes",
    eventsStyle: "cards",
    isLightHero: false,
    roshniGlow:
      "radial-gradient(circle, rgba(255,248,214,0.98) 0%, rgba(244,180,26,0.78) 32%, rgba(232,116,30,0.42) 60%, rgba(90,15,30,0) 82%)",
  },
  "haldi-mehndi": {
    gateStyle: "curtain-bloom",
    heroStyle: "sunlit-garden",
    coupleStyle: "side-by-side",
    countdownStyle: "circular-rings",
    eventsStyle: "accordion-ribbon",
    isLightHero: true,
    roshniGlow:
      "radial-gradient(circle, rgba(255,253,224,0.98) 0%, rgba(255,209,71,0.82) 34%, rgba(125,163,67,0.38) 62%, rgba(37,56,18,0) 82%)",
  },
  "patola-magenta": {
    gateStyle: "silk-curtains",
    heroStyle: "editorial-split",
    coupleStyle: "horizontal-split",
    countdownStyle: "diamond-tiles",
    eventsStyle: "woven-ledger",
    isLightHero: false,
    roshniGlow:
      "radial-gradient(circle, rgba(255,245,220,0.98) 0%, rgba(244,180,26,0.78) 32%, rgba(196,30,96,0.4) 62%, rgba(77,8,35,0) 82%)",
  },
  "peacock-morpankh": {
    gateStyle: "temple-arch",
    heroStyle: "pichwai-shrine",
    coupleStyle: "paired-shrine",
    countdownStyle: "lotus-pills",
    eventsStyle: "timeline-rail",
    isLightHero: false,
    roshniGlow:
      "radial-gradient(circle, rgba(255,250,224,0.98) 0%, rgba(245,205,88,0.8) 34%, rgba(69,183,184,0.42) 62%, rgba(7,53,59,0) 82%)",
  },
  "bandhani-saffron": {
    gateStyle: "envelope-seal",
    heroStyle: "kutch-sunburst",
    coupleStyle: "polaroid-folk",
    countdownStyle: "mirror-medallions",
    eventsStyle: "kutch-stamps",
    isLightHero: false,
    roshniGlow:
      "radial-gradient(circle, rgba(255,247,214,0.98) 0%, rgba(255,174,43,0.85) 34%, rgba(200,75,18,0.45) 62%, rgba(94,29,9,0) 82%)",
  },
  "mogra-chandan": {
    gateStyle: "scroll-unroll",
    heroStyle: "minimal-luxury",
    coupleStyle: "minimal-editorial",
    countdownStyle: "minimal-serif",
    eventsStyle: "clean-list",
    isLightHero: true,
    roshniGlow:
      "radial-gradient(circle, rgba(255,254,248,0.98) 0%, rgba(243,222,138,0.82) 35%, rgba(181,134,82,0.38) 62%, rgba(66,37,24,0) 82%)",
  },
  "navratri-neela": {
    gateStyle: "starlight-curtain",
    heroStyle: "darbar-chandeliers",
    coupleStyle: "dark-velvet",
    countdownStyle: "starry-glass",
    eventsStyle: "darbar-cards",
    isLightHero: false,
    roshniGlow:
      "radial-gradient(circle, rgba(255,255,255,0.98) 0%, rgba(246,227,156,0.82) 34%, rgba(102,153,238,0.42) 62%, rgba(13,30,61,0) 82%)",
  },
};
