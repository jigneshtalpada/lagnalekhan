"use client";

import React, { useRef, useState } from "react";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { CalendarPlus, Check, ChevronDown, MapPin } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { downloadEventIcs } from "@/lib/ics";
import { THEME_ARCHITECTURE } from "@/lib/theme-config";
import type { WeddingConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useInvitation } from "@/components/frame/ScrollContext";
import { PatolaBorder } from "@/components/motifs/Patterns";
import { Petals } from "@/components/motifs/Petals";
import { GaneshMotif, PeacockFeatherMotif } from "@/components/motifs/SacredSymbols";
import { ThemeBackdropPattern, ThemeHeroCrown } from "@/components/motifs/ThemeDecor";
import { Toran } from "@/components/motifs/Toran";

export function HeroSection({ wedding }: { wedding: WeddingConfig }) {
  const { scrollContainerRef, scrollToSection, guestName } = useInvitation();
  const [savedDate, setSavedDate] = useState(false);
  const heroRef = useRef<HTMLElement | null>(null);
  const reduceMotion = useReducedMotion();

  const arch = THEME_ARCHITECTURE[wedding.theme];

  const { scrollYProgress } = useScroll({
    container: scrollContainerRef,
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const parallaxY = useTransform(scrollYProgress, [0, 1], [0, 30]);

  const handleSaveTheDate = () => {
    const mainEvent =
      wedding.events.find((e) => e.isMuhuratHighlight) ?? wedding.events[wedding.events.length - 1];
    if (mainEvent) {
      downloadEventIcs(mainEvent, wedding.coupleDisplayTitle);
      setSavedDate(true);
      setTimeout(() => setSavedDate(false), 3000);
    }
  };

  // Distinct Hero canvas background per theme (light vs jewel vs dark)
  const heroBgClass = {
    "palace-medallion":
      "bg-gradient-to-b from-[var(--theme-primary-deep)] via-[var(--theme-hero-mid)] to-[var(--theme-primary-deep)] text-[#FFF8EC]",
    "sunlit-garden": "bg-gradient-to-b from-[#FFF7CF] via-[#FDE68A]/55 to-[#FFF9E6] text-[#1F2E10]",
    "editorial-split": "bg-gradient-to-b from-[#4D0823] via-[#83103D] to-[#0E6E6E] text-[#FFF8EC]",
    "pichwai-shrine": "bg-gradient-to-b from-[#05292E] via-[#0B5D63] to-[#062C31] text-[#FFF8EC]",
    "kutch-sunburst": "bg-gradient-to-b from-[#6B1E08] via-[#B84310] to-[#5E1D09] text-[#FFF8EC]",
    "minimal-luxury": "bg-gradient-to-b from-[#FCF9F2] via-[#F7EFE0] to-[#FCF9F2] text-[#2C180F]",
    "darbar-chandeliers":
      "bg-gradient-to-b from-[#060E1F] via-[#132952] to-[#0B1730] text-[#FFF8EC]",
  }[arch.heroStyle];

  return (
    <section
      id="hero"
      ref={heroRef}
      className={cn(
        "relative flex min-h-dvh flex-col justify-between overflow-hidden pb-16",
        heroBgClass
      )}
    >
      <ThemeBackdropPattern
        theme={wedding.theme}
        className={arch.isLightHero ? "opacity-25" : "opacity-28"}
      />

      {/* Minimal Luxury Outer Champagne Frame (Theme 6) */}
      {arch.heroStyle === "minimal-luxury" && (
        <div
          className="pointer-events-none absolute inset-3 rounded-3xl border border-[#C9A227]/50"
          aria-hidden="true"
        />
      )}

      {/* Pichwai Temple Shrine Arch Silhouette (Theme 4) */}
      {arch.heroStyle === "pichwai-shrine" && (
        <div
          className="pointer-events-none absolute inset-x-4 bottom-6 top-16 rounded-t-[190px] border-2 border-[#D8A82E]/45"
          aria-hidden="true"
        />
      )}

      {/* Kutch Giant Rotating Sunburst Mandala (Theme 5) */}
      {arch.heroStyle === "kutch-sunburst" && (
        <div
          className="pointer-events-none absolute left-1/2 top-1/2 h-[330px] w-[330px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-[#F4B41A]/35"
          aria-hidden="true"
        />
      )}

      <Petals />

      <div className="relative z-10 pt-11">
        {arch.heroStyle === "minimal-luxury" ? (
          <PatolaBorder className="mx-auto max-w-[260px] opacity-70" />
        ) : (
          <Toran />
        )}
      </div>

      {/* Hero Centerpiece Content */}
      <motion.div
        style={reduceMotion ? undefined : { y: parallaxY }}
        className="relative z-10 mx-auto flex w-full max-w-[360px] flex-1 flex-col items-center justify-center px-5 py-3 text-center"
      >
        <ThemeHeroCrown theme={wedding.theme} />

        {arch.heroStyle === "pichwai-shrine" ? (
          <div className="mt-1 flex items-center justify-center gap-3">
            <PeacockFeatherMotif className="h-10 w-6 -scale-x-100" />
            <GaneshMotif className="h-14 w-14" />
            <PeacockFeatherMotif className="h-10 w-6" />
          </div>
        ) : (
          <GaneshMotif className="mt-1 h-14 w-14" />
        )}

        <p
          className={cn(
            "font-gu-serif mt-1.5 text-xs font-semibold tracking-wider",
            arch.isLightHero ? "text-[var(--theme-primary)]" : "text-[#F3DE8A]"
          )}
        >
          {UI_TEXT.hero.ganeshNamah}
        </p>

        <p
          className={cn(
            "font-gu-body mt-1 max-w-[34ch] text-[11px] leading-relaxed",
            arch.isLightHero ? "text-[var(--theme-text-muted)]" : "text-[#FFF8EC]/85"
          )}
        >
          {wedding.shlok}
        </p>

        <PatolaBorder className="my-3 opacity-85" />

        {guestName && (
          <div
            className={cn(
              "mb-3 w-full rounded-xl border px-3 py-1.5 text-xs font-semibold",
              arch.isLightHero
                ? "border-[var(--theme-primary)]/40 bg-[var(--theme-surface)] text-[var(--theme-primary-deep)]"
                : "border-[#F3DE8A]/55 bg-black/35 text-[#F6E39C]"
            )}
          >
            🙏 {UI_TEXT.guestWelcomePrefix} {guestName} {UI_TEXT.guestWelcomeSuffix}
          </div>
        )}

        {/* Couple Title Composition per Theme */}
        {arch.heroStyle === "sunlit-garden" ? (
          /* Sunlit Floral Wreath Ring around Couple Names */
          <div className="w-full rounded-[40px] border-2 border-dashed border-[#4F6B2C]/55 bg-[#FFFDF7]/85 px-4 py-5 shadow-md">
            <span className="inline-block rounded-full bg-[#4F6B2C] px-3 py-0.5 text-[10px] font-bold text-[#FFF9E6]">
              {wedding.themeLabel} ઉત્સવ
            </span>
            <h1 className="font-gu-display text-gold-gradient mt-2 text-4xl">
              {wedding.groom.firstName}
              <span className="mx-2 text-2xl text-[#E8741E]">❀</span>
              {wedding.bride.firstName}
            </h1>
            <p className="font-gu-serif text-xs font-semibold text-[#253812]">
              {wedding.groom.fullName} અને {wedding.bride.fullName}
            </p>
          </div>
        ) : arch.heroStyle === "editorial-split" ? (
          /* Patola Diamond-Tagged Vertical Couple Stack */
          <div className="w-full rounded-xl border-2 border-[#45B7B8]/70 bg-black/35 px-4 py-5 backdrop-blur-sm">
            <p className="text-[11px] font-bold tracking-widest text-[#45B7B8]">
              ✦ {wedding.themeLabel} • શુભ લગ્ન ✦
            </p>
            <h1 className="font-gu-display text-gold-gradient-light mt-1 text-4xl leading-tight">
              {wedding.groom.firstName}
            </h1>
            <p className="font-gu-serif text-sm text-[#F4B41A]">અને</p>
            <h2 className="font-gu-display text-gold-gradient-light text-4xl leading-tight">
              {wedding.bride.firstName}
            </h2>
          </div>
        ) : arch.heroStyle === "minimal-luxury" ? (
          /* Minimalist Calm Editorial Luxury */
          <div className="w-full py-2">
            <span className="text-[11px] font-semibold tracking-widest text-[#8B5E34]">
              — {wedding.themeLabel} —
            </span>
            <h1 className="font-gu-display mt-2 text-4xl text-[#422518]">
              {wedding.groom.firstName} <span className="text-2xl text-[#B5495B]">અને</span>{" "}
              {wedding.bride.firstName}
            </h1>
            <p className="font-gu-serif mt-1 text-sm text-[#684A3B]">
              {wedding.groom.fullName} • {wedding.bride.fullName}
            </p>
          </div>
        ) : (
          /* Palace Medallion / Pichwai Shrine / Kutch Sunburst / Darbar */
          <>
            <span className="mb-1 inline-block rounded-full border border-[#F3DE8A]/40 bg-black/25 px-3 py-0.5 text-[11px] font-semibold text-[#F3DE8A]">
              {wedding.themeLabel} • શુભ વિવાહ કંકોત્રી
            </span>
            <h1 className="font-gu-display text-gold-gradient-light animate-gold-shimmer text-4xl leading-[1.58] tracking-wide">
              {wedding.groom.firstName}
              <span className="mx-2 text-2xl text-[#F4B41A]">♥</span>
              {wedding.bride.firstName}
            </h1>
            <p className="font-gu-serif -mt-1 text-sm text-[#FFF8EC]/90">
              {wedding.groom.fullName} અને {wedding.bride.fullName}
            </p>
          </>
        )}

        {/* Date & Venue Banner */}
        <div
          className={cn(
            "mt-4 w-full px-4 py-3.5",
            arch.isLightHero
              ? "rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]/90 shadow-sm"
              : "rounded-2xl border border-[#C9A227]/55 bg-black/30 backdrop-blur-sm"
          )}
        >
          <p
            className={cn(
              "font-gu-serif text-sm font-bold",
              arch.isLightHero ? "text-[var(--theme-primary-deep)]" : "text-[#F3DE8A]"
            )}
          >
            {wedding.weddingDateDisplay}
          </p>
          <p
            className={cn(
              "font-gu-body mt-1 text-xs",
              arch.isLightHero ? "text-[var(--theme-text)]" : "text-[#FFF8EC]/90"
            )}
          >
            {wedding.muhuratLabel}
          </p>
          <p
            className={cn(
              "mt-1.5 inline-flex items-center justify-center gap-1 text-xs",
              arch.isLightHero ? "text-[var(--theme-primary)]" : "text-[#F3DE8A]/85"
            )}
          >
            <MapPin className="h-3.5 w-3.5" />
            <span>{wedding.weddingCityDisplay}</span>
          </p>
        </div>

        <motion.button
          type="button"
          onClick={handleSaveTheDate}
          whileTap={{ scale: 0.96 }}
          className={cn(
            "mt-5 inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full px-6 py-2.5 text-xs font-bold shadow-lg transition",
            arch.isLightHero
              ? "bg-[var(--theme-primary)] text-[#FFF8EC]"
              : "border border-[#F5E29C]/70 bg-gradient-to-r from-[#B8860B] via-[#E5BE4B] to-[#C9A227] text-[#2A0810]"
          )}
        >
          {savedDate ? (
            <>
              <Check className="h-4 w-4" />
              <span>{UI_TEXT.hero.savedDateSuccess}</span>
            </>
          ) : (
            <>
              <CalendarPlus className="h-4 w-4" />
              <span>{UI_TEXT.hero.saveTheDate}</span>
            </>
          )}
        </motion.button>
      </motion.div>

      <div className="relative z-10 flex justify-center pb-2">
        <button
          type="button"
          onClick={() => scrollToSection("blessings")}
          className={cn(
            "inline-flex min-h-[44px] items-center gap-1.5 rounded-full px-4 text-xs transition active:scale-95",
            arch.isLightHero
              ? "font-semibold text-[var(--theme-primary-deep)]"
              : "text-[#F3DE8A]/85"
          )}
        >
          <span>{UI_TEXT.hero.scrollDown}</span>
          <ChevronDown className="h-4 w-4 animate-bounce text-[var(--theme-accent)]" />
        </button>
      </div>
    </section>
  );
}
