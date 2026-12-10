"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { UI_TEXT } from "@/data/i18n";
import { THEME_ARCHITECTURE } from "@/lib/theme-config";
import type { WeddingConfig } from "@/lib/types";
import { cn, padGujarati } from "@/lib/utils";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { ThemeBackdropPattern } from "@/components/motifs/ThemeDecor";

interface TimeLeft {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isLive: boolean;
}

function computeTimeLeft(targetISO: string): TimeLeft {
  const diff = new Date(targetISO).getTime() - Date.now();
  if (Number.isNaN(diff) || diff <= 0) {
    return { days: 0, hours: 0, minutes: 0, seconds: 0, isLive: true };
  }
  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);
  return { days, hours, minutes, seconds, isLive: false };
}

export function CountdownSection({ wedding }: { wedding: WeddingConfig }) {
  const [timeLeft, setTimeLeft] = useState<TimeLeft | null>(null);
  const reduceMotion = useReducedMotion();

  const arch = THEME_ARCHITECTURE[wedding.theme];
  const isLightBand =
    arch.countdownStyle === "circular-rings" || arch.countdownStyle === "minimal-serif";

  useEffect(() => {
    setTimeLeft(computeTimeLeft(wedding.weddingDateISO));
    const timer = window.setInterval(() => {
      setTimeLeft(computeTimeLeft(wedding.weddingDateISO));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [wedding.weddingDateISO]);

  const boxes = [
    { label: UI_TEXT.countdown.days, val: timeLeft ? padGujarati(timeLeft.days) : "--" },
    { label: UI_TEXT.countdown.hours, val: timeLeft ? padGujarati(timeLeft.hours) : "--" },
    { label: UI_TEXT.countdown.minutes, val: timeLeft ? padGujarati(timeLeft.minutes) : "--" },
    { label: UI_TEXT.countdown.seconds, val: timeLeft ? padGujarati(timeLeft.seconds) : "--" },
  ];

  const sectionBgClass = {
    "royal-boxes":
      "bg-gradient-to-br from-[var(--theme-primary-deep)] via-[var(--theme-hero-mid)] to-[var(--theme-primary-deep)] text-[#FFF8EC]",
    "circular-rings": "bg-[#FFF6D6] text-[#1F2E10] border-y border-[#4F6B2C]/20",
    "diamond-tiles": "bg-gradient-to-r from-[#0E6E6E] via-[#0B5454] to-[#4D0823] text-[#FFF8EC]",
    "lotus-pills": "bg-gradient-to-b from-[#062C31] to-[#0B5D63] text-[#FFF8EC]",
    "mirror-medallions":
      "bg-gradient-to-br from-[#8F2E07] via-[#C84B12] to-[#5E1D09] text-[#FFF8EC]",
    "minimal-serif": "bg-[#F6EFE2] text-[#2C180F] border-y border-[#C9A227]/35",
    "starry-glass": "bg-gradient-to-br from-[#071022] via-[#1A3A6E] to-[#0D1E3D] text-[#FFF8EC]",
  }[arch.countdownStyle];

  return (
    <section id="countdown" className={cn("relative overflow-hidden px-4 py-10", sectionBgClass)}>
      <ThemeBackdropPattern
        theme={wedding.theme}
        className={isLightBand ? "opacity-15" : "opacity-22"}
      />

      <div className="relative z-10">
        <GoldHeading
          darkBg={!isLightBand}
          title={UI_TEXT.countdown.sectionTitle}
          subtitle={UI_TEXT.countdown.sectionSubtitle}
        />

        {timeLeft?.isLive ? (
          <div className="mt-5 rounded-2xl border border-[var(--theme-accent)]/50 bg-black/20 p-5 text-center">
            <p className="font-gu-serif text-base font-bold text-[#F3DE8A]">
              {UI_TEXT.countdown.celebrationLive}
            </p>
          </div>
        ) : arch.countdownStyle === "minimal-serif" ? (
          /* Minimalist Hairline Serif Bar (Mogra-Chandan) */
          <div className="mt-5 grid grid-cols-4 divide-x divide-[#C9A227]/45 rounded-2xl border border-[#C9A227]/45 bg-[#FFFDF9] py-4 shadow-sm">
            {boxes.map((box) => (
              <div key={box.label} className="flex flex-col items-center justify-center px-1">
                <span className="font-gu-display text-2xl tabular-nums text-[#8B5E34]">
                  {box.val}
                </span>
                <span className="font-gu-body mt-0.5 text-[11px] font-medium text-[#684A3B]">
                  {box.label}
                </span>
              </div>
            ))}
          </div>
        ) : (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.45 }}
            className="mt-5 grid grid-cols-4 gap-2"
          >
            {boxes.map((box) => {
              const cardClass = {
                "royal-boxes": "rounded-2xl border border-[#C9A227]/60 bg-black/30 text-[#FFF8EC]",
                "circular-rings":
                  "aspect-square rounded-full border-2 border-[#4F6B2C] bg-[#FFFDF7] ring-2 ring-[#F4B41A]/55 shadow-sm",
                "diamond-tiles":
                  "rounded-tl-2xl rounded-br-2xl rounded-tr-sm rounded-bl-sm border-2 border-[#F4B41A]/75 bg-black/30",
                "lotus-pills":
                  "rounded-t-full rounded-b-xl border border-[#D8A82E]/70 bg-black/30 pt-4 pb-3",
                "mirror-medallions":
                  "aspect-square rounded-full border-2 border-dashed border-[#FFF8EC]/85 bg-black/25 shadow-inner",
                "minimal-serif": "",
                "starry-glass":
                  "rounded-2xl border border-[#F6E39C]/55 bg-white/10 backdrop-blur-md",
              }[arch.countdownStyle];

              return (
                <div
                  key={box.label}
                  className={cn("flex flex-col items-center justify-center px-1 py-3.5", cardClass)}
                >
                  <span
                    className={cn(
                      "font-gu-display text-2xl tabular-nums",
                      isLightBand ? "text-[#4F6B2C]" : "text-gold-gradient-light"
                    )}
                  >
                    {box.val}
                  </span>
                  <span
                    className={cn(
                      "font-gu-body mt-1 text-[11px] font-medium",
                      isLightBand ? "text-[#253812]" : "text-[#F3DE8A]/90"
                    )}
                  >
                    {box.label}
                  </span>
                </div>
              );
            })}
          </motion.div>
        )}

        <p
          className={cn(
            "font-gu-body mt-4 text-center text-xs",
            isLightBand ? "font-semibold text-[var(--theme-primary-deep)]" : "text-[#F3DE8A]/85"
          )}
        >
          {wedding.muhuratLabel}
        </p>
      </div>
    </section>
  );
}
