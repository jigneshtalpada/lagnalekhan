"use client";

import React from "react";
import { useReducedMotion } from "framer-motion";
import { useInvitation } from "@/components/frame/ScrollContext";
import type { ThemeVariant } from "@/lib/types";

interface PetalConfig {
  left: string;
  duration: string;
  delay: string;
  drift: string;
  rot: string;
  size: number;
}

const THEME_PETAL_COLORS: Record<ThemeVariant, [string, string, string]> = {
  "kumkum-royal": ["#F4B41A", "#E8741E", "#B3122B"],
  "haldi-mehndi": ["#F4B41A", "#FFD147", "#7DA343"],
  "patola-magenta": ["#E6397A", "#F4B41A", "#2AB3B4"],
  "peacock-morpankh": ["#7AE0D3", "#D8A82E", "#4F8B4C"],
  "bandhani-saffron": ["#E8741E", "#F4B41A", "#FFF8EC"],
  "mogra-chandan": ["#FFFDF7", "#E6C79C", "#D49B9E"],
  "navratri-neela": ["#F6E39C", "#8DB4F2", "#D9AC32"],
};

const PETALS: PetalConfig[] = [
  { left: "8%", duration: "11.5s", delay: "0s", drift: "22px", rot: "210deg", size: 10 },
  { left: "18%", duration: "13.2s", delay: "2.1s", drift: "-18px", rot: "290deg", size: 9 },
  { left: "29%", duration: "10.6s", delay: "3.8s", drift: "26px", rot: "180deg", size: 10 },
  { left: "41%", duration: "12.8s", delay: "1.1s", drift: "-22px", rot: "250deg", size: 11 },
  { left: "54%", duration: "11.0s", delay: "4.4s", drift: "20px", rot: "310deg", size: 9 },
  { left: "66%", duration: "12.5s", delay: "2.5s", drift: "-24px", rot: "220deg", size: 10 },
  { left: "78%", duration: "10.2s", delay: "1.4s", drift: "-16px", rot: "190deg", size: 10 },
  { left: "89%", duration: "12.0s", delay: "4.0s", drift: "-20px", rot: "260deg", size: 9 },
];

/**
 * Theme-matched lightweight floating flower petals / stardust (max 8 GPU-composited nodes).
 */
export function Petals() {
  const reduceMotion = useReducedMotion();
  const { theme } = useInvitation();

  if (reduceMotion) return null;
  const palette = THEME_PETAL_COLORS[theme];

  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
      {PETALS.map((petal, idx) => (
        <span
          key={idx}
          className="animate-petal-fall absolute -top-6 block opacity-0"
          style={
            {
              left: petal.left,
              width: `${petal.size}px`,
              height: `${Math.round(petal.size * 0.7)}px`,
              backgroundColor: palette[idx % palette.length],
              borderRadius:
                theme === "navratri-neela" ? "9999px" : "70% 30% 65% 35% / 60% 40% 60% 40%",
              "--petal-dur": petal.duration,
              "--petal-delay": petal.delay,
              "--petal-drift": petal.drift,
              "--petal-rot": petal.rot,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}
