"use client";

import React from "react";
import type { ThemeVariant } from "@/lib/types";
import { useInvitation } from "@/components/frame/ScrollContext";
import { cn } from "@/lib/utils";
import { BandhaniWatermark, PatolaBorder, RangoliCorner } from "./Patterns";

interface OrnateCardProps {
  children: React.ReactNode;
  className?: string;
  variant?: "ivory" | "deep";
  withWatermark?: boolean;
  themeOverride?: ThemeVariant;
}

/**
 * Theme-aware royal card adapting border geometry and corner ornaments per Gujarati theme.
 */
export function OrnateCard({
  children,
  className,
  variant = "ivory",
  withWatermark = false,
  themeOverride,
}: OrnateCardProps) {
  const { theme: contextTheme } = useInvitation();
  const theme = themeOverride ?? contextTheme;

  const innerFrameClass = {
    "kumkum-royal": "rounded-xl border border-[var(--theme-accent)]/28",
    "haldi-mehndi": "rounded-2xl border border-dashed border-[var(--theme-botanical)]/35",
    "patola-magenta": "rounded-lg border-2 border-[var(--theme-secondary)]/25",
    "peacock-morpankh": "rounded-2xl border border-[var(--theme-accent)]/40",
    "bandhani-saffron": "rounded-xl border border-dotted border-[var(--theme-primary)]/40",
    "mogra-chandan": "rounded-lg border border-[var(--theme-accent)]/35",
    "navratri-neela": "rounded-2xl border border-[var(--theme-accent)]/45",
  }[theme];

  const outerRadiusClass =
    theme === "patola-magenta" || theme === "mogra-chandan" ? "rounded-xl" : "rounded-2xl";

  return (
    <div
      className={cn(
        "relative overflow-hidden border p-5",
        outerRadiusClass,
        variant === "ivory"
          ? "card-embossed-ivory border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)]"
          : "card-embossed-royal border-[#C9A227]/55 bg-gradient-to-b from-[var(--theme-primary-deep)] to-[var(--theme-footer-end)] text-[#FFF8EC]",
        className
      )}
      style={{ contain: "layout style" }}
    >
      {/* Subtle Handmade Letterpress Paper / Silk Texture */}
      <div
        className={cn(
          "luxury-paper-grain pointer-events-none absolute inset-0",
          variant === "ivory" ? "opacity-75" : "opacity-35"
        )}
        aria-hidden="true"
      />
      {/* Gentle Diagonal Gold Foil Reflection Sweep */}
      <div
        className="animate-foil-sweep pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-[#F6E39C]/14 to-transparent"
        aria-hidden="true"
      />
      {withWatermark && <BandhaniWatermark />}
      {theme === "patola-magenta" && variant === "ivory" && (
        <PatolaBorder className="pointer-events-none absolute inset-x-3 top-0 opacity-45" />
      )}
      <div
        className={cn("pointer-events-none absolute inset-[6px]", innerFrameClass)}
        aria-hidden="true"
      />
      <RangoliCorner position="tl" theme={theme} />
      <RangoliCorner position="tr" theme={theme} />
      <RangoliCorner position="bl" theme={theme} />
      <RangoliCorner position="br" theme={theme} />
      <div className="relative z-10">{children}</div>
    </div>
  );
}
