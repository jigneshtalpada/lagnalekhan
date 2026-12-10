import React from "react";
import type { ThemeVariant } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ThemeBackdropPattern } from "./ThemeDecor";

/**
 * Legacy-compatible Bandhani/Theme backdrop wrapper delegating to the active theme's custom pattern.
 */
export function BandhaniPaisleyBackdrop({
  className,
  theme = "kumkum-royal",
}: {
  className?: string;
  theme?: ThemeVariant;
}) {
  return <ThemeBackdropPattern theme={theme} className={className} />;
}

/**
 * Subtle cream-surface watermark for section cards.
 */
export function BandhaniWatermark({ className }: { className?: string }) {
  return (
    <div
      className={cn(
        "pointer-events-none absolute inset-0 overflow-hidden opacity-[0.055]",
        className
      )}
      aria-hidden="true"
    >
      <svg className="h-full w-full" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <pattern id="bandhani-soft" width="56" height="56" patternUnits="userSpaceOnUse">
            <circle cx="28" cy="28" r="1.5" fill="var(--theme-primary)" />
            <circle cx="28" cy="18" r="1" fill="var(--theme-accent)" />
            <circle cx="28" cy="38" r="1" fill="var(--theme-accent)" />
            <circle cx="18" cy="28" r="1" fill="var(--theme-accent)" />
            <circle cx="38" cy="28" r="1" fill="var(--theme-accent)" />
          </pattern>
        </defs>
        <rect width="100%" height="100%" fill="url(#bandhani-soft)" />
      </svg>
    </div>
  );
}

/**
 * Patola (Patan double-ikat) geometric woven divider border.
 */
export function PatolaBorder({ className }: { className?: string }) {
  return (
    <div className={cn("w-full overflow-hidden py-1", className)} aria-hidden="true">
      <svg viewBox="0 0 360 20" className="h-4 w-full" preserveAspectRatio="none">
        <defs>
          <pattern id="patola-tile" width="24" height="20" patternUnits="userSpaceOnUse">
            <rect width="24" height="20" fill="none" />
            <path
              d="M12 2 L22 10 L12 18 L2 10 Z"
              fill="none"
              stroke="var(--theme-accent)"
              strokeWidth="1.2"
            />
            <path
              d="M12 5.5 L17.5 10 L12 14.5 L6.5 10 Z"
              fill="var(--theme-primary)"
              fillOpacity="0.85"
            />
            <circle cx="12" cy="10" r="1.6" fill="#F3DE8A" />
            <circle cx="0" cy="10" r="1.3" fill="var(--theme-botanical)" />
            <circle cx="24" cy="10" r="1.3" fill="var(--theme-botanical)" />
          </pattern>
        </defs>
        <line
          x1="0"
          y1="1.5"
          x2="360"
          y2="1.5"
          stroke="var(--theme-accent)"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
        <rect x="0" y="0" width="360" height="20" fill="url(#patola-tile)" />
        <line
          x1="0"
          y1="18.5"
          x2="360"
          y2="18.5"
          stroke="var(--theme-accent)"
          strokeOpacity="0.45"
          strokeWidth="0.8"
        />
      </svg>
    </div>
  );
}

/**
 * Theme-unique corner ornament (7 distinct corner motifs matching each Gujarati theme).
 */
export function RangoliCorner({
  position,
  theme = "kumkum-royal",
  className,
}: {
  position: "tl" | "tr" | "bl" | "br";
  theme?: ThemeVariant;
  className?: string;
}) {
  const rotationClass = {
    tl: "top-1.5 left-1.5 rotate-0",
    tr: "top-1.5 right-1.5 rotate-90",
    br: "bottom-1.5 right-1.5 rotate-180",
    bl: "bottom-1.5 left-1.5 -rotate-90",
  }[position];

  return (
    <svg
      viewBox="0 0 40 40"
      className={cn(
        "pointer-events-none absolute h-7 w-7 text-[var(--theme-accent)]",
        rotationClass,
        className
      )}
      aria-hidden="true"
    >
      {theme === "haldi-mehndi" && (
        <>
          <path d="M4 34 Q4 8 34 4" fill="none" stroke="var(--theme-botanical)" strokeWidth="1.5" />
          <path
            d="M9 18 C7 11 13 7 18 9 C15 15 12 17 9 18 Z"
            fill="var(--theme-botanical)"
            fillOpacity="0.7"
          />
          <circle cx="8" cy="8" r="3" fill="#F4B41A" />
          <circle cx="8" cy="8" r="1.2" fill="#E8741E" />
        </>
      )}

      {theme === "patola-magenta" && (
        <>
          <path d="M3 28 V3 H28" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <polygon points="9,3 15,9 9,15 3,9" fill="var(--theme-secondary)" fillOpacity="0.85" />
          <circle cx="9" cy="9" r="1.8" fill="#F3DE8A" />
        </>
      )}

      {theme === "peacock-morpankh" && (
        <>
          <path d="M4 34 C4 14 14 4 34 4" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <ellipse
            cx="11"
            cy="11"
            rx="6"
            ry="4"
            transform="rotate(-45 11 11)"
            fill="var(--theme-primary)"
            fillOpacity="0.75"
          />
          <circle cx="11" cy="11" r="2" fill="#F5CD58" />
        </>
      )}

      {theme === "bandhani-saffron" && (
        <>
          <path d="M4 26 L4 4 L26 4" fill="none" stroke="currentColor" strokeWidth="1.6" />
          <circle
            cx="10"
            cy="10"
            r="4.2"
            fill="#FFF8EC"
            stroke="var(--theme-primary)"
            strokeWidth="1.5"
          />
          <polygon points="18,4 22,8 18,12" fill="var(--theme-primary)" />
          <polygon points="4,18 8,22 12,18" fill="var(--theme-primary)" />
        </>
      )}

      {theme === "mogra-chandan" && (
        <>
          <path d="M4 32 V8 Q4 4 8 4 H32" fill="none" stroke="currentColor" strokeWidth="1.2" />
          <circle cx="10" cy="10" r="2.2" fill="currentColor" />
          <circle cx="10" cy="5.5" r="1.4" fill="var(--theme-secondary)" fillOpacity="0.7" />
          <circle cx="5.5" cy="10" r="1.4" fill="var(--theme-secondary)" fillOpacity="0.7" />
        </>
      )}

      {theme === "navratri-neela" && (
        <>
          <path d="M4 30 V4 H30" fill="none" stroke="currentColor" strokeWidth="1.4" />
          <path
            d="M11 4 L12.5 9.5 L18 11 L12.5 12.5 L11 18 L9.5 12.5 L4 11 L9.5 9.5 Z"
            fill="currentColor"
          />
          <circle cx="22" cy="7" r="1.2" fill="currentColor" />
          <circle cx="7" cy="22" r="1.2" fill="currentColor" />
        </>
      )}

      {theme === "kumkum-royal" && (
        <>
          <path
            d="M3 36 L3 9 C3 5.5 5.5 3 9 3 L36 3"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
          <path
            d="M8 26 C8 14 14 8 26 8"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.1"
            strokeOpacity="0.8"
            strokeLinecap="round"
          />
          <path
            d="M10 10 C12.5 10 14 11.5 14 14 C11.5 14 10 12.5 10 10 Z"
            fill="var(--theme-primary)"
            fillOpacity="0.75"
          />
          <circle cx="6.5" cy="6.5" r="2" fill="currentColor" />
        </>
      )}
    </svg>
  );
}
