"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Sparkles, Volume2, VolumeX } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { playSacredTempleChime } from "@/lib/chime";
import { THEME_ARCHITECTURE } from "@/lib/theme-config";
import type { WeddingConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { useInvitation } from "@/components/frame/ScrollContext";
import { PatolaBorder } from "@/components/motifs/Patterns";
import {
  CharanPadukaMotif,
  DiyaMotif,
  GaneshMotif,
  KalashMotif,
  KrishnaFluteMotif,
  MandapOutline,
  PeacockFeatherMotif,
  SwastikIcon,
} from "@/components/motifs/SacredSymbols";
import { ThemeBackdropPattern, ThemeHeroCrown } from "@/components/motifs/ThemeDecor";
import { Toran } from "@/components/motifs/Toran";

type GatePhase = "idle" | "roshni" | "doors";

const SHOWER_PETALS = [
  { x: -75, y: -130, color: "#F4B41A", delay: 0.02 },
  { x: 78, y: -120, color: "#E8741E", delay: 0.05 },
  { x: -110, y: -40, color: "#B3122B", delay: 0.08 },
  { x: 112, y: -48, color: "#FFF8EC", delay: 0.1 },
  { x: -50, y: 115, color: "#F4B41A", delay: 0.12 },
  { x: 54, y: 110, color: "#E8741E", delay: 0.06 },
  { x: -120, y: 60, color: "#F6E39C", delay: 0.14 },
  { x: 118, y: 55, color: "#B3122B", delay: 0.09 },
];

export function OpeningGate({ wedding }: { wedding: WeddingConfig }) {
  const { gateOpen, openGate, startMusic, guestName } = useInvitation();
  const [phase, setPhase] = useState<GatePhase>("idle");
  const reduceMotion = useReducedMotion();
  const timersRef = useRef<number[]>([]);

  const arch = THEME_ARCHITECTURE[wedding.theme];
  const isLightGate = arch.gateStyle === "curtain-bloom" || arch.gateStyle === "scroll-unroll";

  useEffect(() => {
    return () => {
      for (const id of timersRef.current) {
        window.clearTimeout(id);
      }
      timersRef.current = [];
    };
  }, []);

  const handleCharanSparsh = (withMusic: boolean) => {
    if (phase !== "idle") return;
    if (withMusic) {
      playSacredTempleChime();
      startMusic();
    }
    if (reduceMotion) {
      openGate(false);
      return;
    }
    setPhase("roshni");
    const t1 = window.setTimeout(() => setPhase("doors"), 950);
    const t2 = window.setTimeout(() => {
      openGate(false);
      setPhase("idle");
    }, 1780);
    timersRef.current = [t1, t2];
  };

  const doorsParting = phase === "doors";
  const roshniActive = phase === "roshni" || phase === "doors";

  const renderDoorSurface = () => {
    // Gate 2: Haldi-Mehndi — Sunlit Morning Floral Canopy lifting upward
    if (arch.gateStyle === "curtain-bloom") {
      return (
        <motion.div
          animate={doorsParting ? { y: "-105%" } : { y: "0%" }}
          transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-full bg-gradient-to-b from-[#FFF7CF] via-[#FDE68A] to-[#F7D154]"
        >
          <ThemeBackdropPattern theme={wedding.theme} className="opacity-35" />
          <div className="pointer-events-none absolute inset-4 rounded-3xl border-2 border-dashed border-[#4F6B2C]/45" />
          <div className="pointer-events-none absolute inset-x-0 bottom-4 flex justify-center gap-4">
            <MandapOutline className="h-14 w-16 text-[#4F6B2C]/65" />
          </div>
        </motion.div>
      );
    }

    // Gate 5: Bandhani Saffron — Kutch Envelope Fold (Top Flap + Bottom Pocket)
    if (arch.gateStyle === "envelope-seal") {
      return (
        <div className="relative h-full w-full overflow-hidden">
          <motion.div
            animate={doorsParting ? { y: "104%" } : { y: "0%" }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-0 bg-gradient-to-b from-[#9E350B] via-[#C84B12] to-[#5E1D09]"
          >
            <ThemeBackdropPattern theme={wedding.theme} className="opacity-35" />
            <div className="absolute inset-4 rounded-2xl border-2 border-dotted border-[#F4B41A]/65" />
          </motion.div>
          <motion.div
            animate={doorsParting ? { y: "-104%" } : { y: "0%" }}
            transition={{ duration: 0.82, ease: [0.22, 1, 0.36, 1] }}
            className="absolute inset-x-0 top-0 h-[58%] bg-gradient-to-b from-[#5E1D09] to-[#B53D0E] shadow-[0_14px_30px_rgba(0,0,0,0.45)]"
            style={{ clipPath: "polygon(0 0, 100% 0, 50% 100%)" }}
          >
            <ThemeBackdropPattern theme={wedding.theme} className="opacity-35" />
          </motion.div>
        </div>
      );
    }

    // Gate 6: Mogra-Chandan — Sacred Parchment Scroll Unrolling Up & Down
    if (arch.gateStyle === "scroll-unroll") {
      return (
        <div className="relative flex h-full w-full flex-col overflow-hidden">
          <motion.div
            animate={doorsParting ? { y: "-104%" } : { y: "0%" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-1/2 w-full border-b-4 border-[#8B5E34] bg-gradient-to-b from-[#F3E9D8] to-[#FCF9F2]"
          >
            <ThemeBackdropPattern theme={wedding.theme} className="opacity-25" />
            <div className="absolute inset-x-4 bottom-2 h-2 rounded-full bg-gradient-to-r from-[#8B5E34] via-[#C9A227] to-[#8B5E34]" />
          </motion.div>
          <motion.div
            animate={doorsParting ? { y: "104%" } : { y: "0%" }}
            transition={{ duration: 0.85, ease: [0.22, 1, 0.36, 1] }}
            className="relative h-1/2 w-full border-t-4 border-[#8B5E34] bg-gradient-to-t from-[#F3E9D8] to-[#FCF9F2]"
          >
            <ThemeBackdropPattern theme={wedding.theme} className="opacity-25" />
            <div className="absolute inset-x-4 top-2 h-2 rounded-full bg-gradient-to-r from-[#8B5E34] via-[#C9A227] to-[#8B5E34]" />
          </motion.div>
        </div>
      );
    }

    // Double Doors / Silk Curtains / Temple Arch / Starlight Curtains (Left & Right split with unique art)
    const isCurtain = arch.gateStyle === "silk-curtains" || arch.gateStyle === "starlight-curtain";
    const renderEmblem = () => {
      if (arch.gateStyle === "temple-arch") return <PeacockFeatherMotif className="h-14 w-10" />;
      if (arch.gateStyle === "starlight-curtain")
        return <span className="text-3xl text-[#F6E39C]">✦</span>;
      return <KalashMotif className="h-14 w-12 opacity-90" />;
    };

    const borderStyle =
      arch.gateStyle === "silk-curtains"
        ? "border-2 border-[#45B7B8]/55"
        : arch.gateStyle === "temple-arch"
          ? "rounded-t-full border border-[#D8A82E]/55"
          : "border border-[#C9A227]/45";

    return (
      <div className="relative flex h-full w-full">
        <motion.div
          animate={
            doorsParting ? { x: "-104%", rotate: isCurtain ? -5 : 0 } : { x: "0%", rotate: 0 }
          }
          transition={{ duration: 0.84, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-1/2 origin-top-left border-r border-[#C9A227]/65 bg-gradient-to-br from-[var(--theme-primary-deep)] via-[var(--theme-hero-mid)] to-[var(--theme-footer-end)] shadow-[inset_-12px_0_30px_rgba(0,0,0,0.45)]"
        >
          <ThemeBackdropPattern theme={wedding.theme} className="opacity-35" />
          <div className={cn("absolute inset-y-4 left-3 right-1.5 rounded-l-2xl", borderStyle)} />
          <div className="relative z-10 flex h-full flex-col items-center justify-between py-24 pl-4 pr-2">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-[#F3DE8A]/45 bg-black/25 px-3 py-1.5 text-[#F3DE8A]">
              <SwastikIcon className="h-4 w-4 text-[#F4B41A]" />
              <span className="font-gu-serif text-xs font-bold">{UI_TEXT.gate.shubh}</span>
            </div>
            {renderEmblem()}
            <div className="h-8 w-8 rounded-full border-2 border-[#C9A227]/70 bg-[#C9A227]/20" />
          </div>
        </motion.div>

        <motion.div
          animate={doorsParting ? { x: "104%", rotate: isCurtain ? 5 : 0 } : { x: "0%", rotate: 0 }}
          transition={{ duration: 0.84, ease: [0.22, 1, 0.36, 1] }}
          className="relative h-full w-1/2 origin-top-right border-l border-[#C9A227]/65 bg-gradient-to-bl from-[var(--theme-primary-deep)] via-[var(--theme-hero-mid)] to-[var(--theme-footer-end)] shadow-[inset_12px_0_30px_rgba(0,0,0,0.45)]"
        >
          <ThemeBackdropPattern theme={wedding.theme} className="opacity-35" />
          <div className={cn("absolute inset-y-4 left-1.5 right-3 rounded-r-2xl", borderStyle)} />
          <div className="relative z-10 flex h-full flex-col items-center justify-between py-24 pl-2 pr-4">
            <div className="flex flex-col items-center gap-1 rounded-xl border border-[#F3DE8A]/45 bg-black/25 px-3 py-1.5 text-[#F3DE8A]">
              <SwastikIcon className="h-4 w-4 text-[#F4B41A]" />
              <span className="font-gu-serif text-xs font-bold">{UI_TEXT.gate.labh}</span>
            </div>
            {renderEmblem()}
            <div className="h-8 w-8 rounded-full border-2 border-[#C9A227]/70 bg-[#C9A227]/20" />
          </div>
        </motion.div>
      </div>
    );
  };

  return (
    <AnimatePresence>
      {!gateOpen && (
        <motion.div
          key="mandap-gate"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.45 }}
          className="pointer-events-auto absolute inset-0 z-40 flex flex-col overflow-hidden bg-transparent"
          role="dialog"
          aria-modal="true"
          aria-label={UI_TEXT.gate.skipAria}
        >
          <div className="relative h-full w-full">
            {renderDoorSurface()}

            {/* Top Toran */}
            <motion.div
              animate={doorsParting ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
              transition={{ duration: 0.4 }}
              className="pointer-events-none absolute inset-x-0 top-10 z-20"
            >
              <Toran variant="compact" />
            </motion.div>

            {/* Divine Roshni Pragat Burst Layer */}
            <AnimatePresence>
              {roshniActive && (
                <motion.div
                  key="divine-roshni"
                  initial={{ opacity: 0, scale: 0.25 }}
                  animate={doorsParting ? { opacity: 0, scale: 3.4 } : { opacity: 1, scale: 2.3 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: doorsParting ? 0.78 : 0.85, ease: "easeOut" }}
                  className="pointer-events-none absolute inset-0 z-30 flex items-center justify-center"
                >
                  <div className="h-72 w-72 rounded-full" style={{ background: arch.roshniGlow }} />
                </motion.div>
              )}
            </AnimatePresence>

            {/* Sacred Blessing & Pushpavarsha During Roshni */}
            <AnimatePresence>
              {phase === "roshni" && (
                <motion.div
                  key="roshni-blessing"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.08 }}
                  transition={{ duration: 0.4 }}
                  className="pointer-events-none absolute inset-0 z-40 flex flex-col items-center justify-center px-6 text-center"
                >
                  <motion.span
                    initial={{ scale: 0.4, opacity: 0.95 }}
                    animate={{ scale: 2.6, opacity: 0 }}
                    transition={{ duration: 0.9, ease: "easeOut" }}
                    className="absolute h-28 w-28 rounded-full border-2 border-[#FFF8D6]"
                  />
                  {SHOWER_PETALS.map((p, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ x: 0, y: 0, scale: 0.5, opacity: 0 }}
                      animate={{ x: p.x, y: p.y, scale: 1.15, opacity: [0, 1, 0] }}
                      transition={{ duration: 0.88, delay: p.delay, ease: "easeOut" }}
                      className="absolute h-3 w-2 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                  ))}

                  <CharanPadukaMotif
                    glowing
                    className="h-28 w-40 drop-shadow-[0_0_24px_rgba(255,244,180,0.9)]"
                  />
                  <p className="font-gu-serif mt-3 rounded-full border border-[#FFF2C2]/70 bg-black/55 px-4 py-1.5 text-xs font-bold text-[#FFF8D6] shadow-lg backdrop-blur-md">
                    {UI_TEXT.gate.roshniBlessing}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Idle Sacred Altar Card (Adapts Light/Dark Styling to Gate Theme) */}
            <motion.div
              animate={
                phase === "idle"
                  ? { opacity: 1, scale: 1 }
                  : { opacity: 0, scale: 0.94, pointerEvents: "none" as const }
              }
              transition={{ duration: 0.32 }}
              className="absolute inset-0 z-30 flex flex-col items-center justify-center px-5 text-center"
            >
              <div
                className={cn(
                  "w-full max-w-[330px] rounded-3xl border px-4 py-5 shadow-[0_20px_50px_rgba(0,0,0,0.45)] backdrop-blur-md",
                  isLightGate
                    ? "border-[var(--theme-accent)] bg-[var(--theme-surface)]/95 text-[var(--theme-text)]"
                    : "border-[#F3DE8A]/55 bg-black/70 text-[#FFF8EC]"
                )}
              >
                <ThemeHeroCrown theme={wedding.theme} />

                <div className="mt-1 flex items-center justify-center gap-3">
                  <GaneshMotif className="h-12 w-12" />
                  <span className="h-8 w-[1px] bg-[#C9A227]/45" aria-hidden="true" />
                  <KrishnaFluteMotif className="h-12 w-12" />
                </div>

                <p
                  className={cn(
                    "font-gu-serif mt-1 text-[11px] font-semibold tracking-wide",
                    isLightGate ? "text-[var(--theme-primary)]" : "text-[#F3DE8A]"
                  )}
                >
                  {UI_TEXT.gate.ganeshPrefix}
                </p>

                <PatolaBorder className="my-2 opacity-80" />

                <span
                  className={cn(
                    "inline-block rounded-full border px-2.5 py-0.5 text-[10px] font-semibold",
                    isLightGate
                      ? "border-[var(--theme-border)] bg-[var(--theme-bg-alt)] text-[var(--theme-primary-deep)]"
                      : "border-[#F3DE8A]/35 bg-white/10 text-[#F3DE8A]"
                  )}
                >
                  {wedding.themeLabel} થીમ
                </span>

                <h1
                  className={cn(
                    "font-gu-display animate-gold-shimmer mt-1 text-2xl sm:text-[1.75rem]",
                    isLightGate ? "text-gold-gradient" : "text-gold-gradient-light"
                  )}
                >
                  {wedding.coupleDisplayTitle}
                </h1>
                <p
                  className={cn(
                    "font-gu-body text-xs",
                    isLightGate ? "text-[var(--theme-text-muted)]" : "text-[#FFF8EC]/85"
                  )}
                >
                  {wedding.weddingDateDisplay}
                </p>

                {guestName && (
                  <p className="font-gu-serif mt-2 rounded-xl border border-[#F4B41A]/55 bg-[#C9A227]/15 px-3 py-1.5 text-[11px] font-bold text-[#F3DE8A]">
                    🙏 {UI_TEXT.guestWelcomePrefix} {guestName} {UI_TEXT.guestWelcomeSuffix}
                  </p>
                )}

                {/* Interactive Sacred Charan Kamal */}
                <motion.button
                  type="button"
                  onClick={() => handleCharanSparsh(true)}
                  whileTap={{ scale: 0.95 }}
                  aria-label={UI_TEXT.gate.charanLabel}
                  className={cn(
                    "group relative mx-auto mt-3 flex w-full flex-col items-center rounded-2xl border px-3 py-2.5 transition",
                    isLightGate
                      ? "border-[var(--theme-accent)]/60 bg-[var(--theme-bg-alt)]/75"
                      : "border-[#F3DE8A]/40 bg-gradient-to-b from-white/5 to-[#C9A227]/12"
                  )}
                >
                  <div className="flex w-full items-center justify-center gap-1">
                    <DiyaMotif className="h-8 w-8 shrink-0" />
                    <div className="relative flex items-center justify-center">
                      <span
                        className="absolute h-20 w-24 animate-ping rounded-full bg-[#F4B41A]/18"
                        aria-hidden="true"
                      />
                      <CharanPadukaMotif className="relative h-20 w-28" />
                    </div>
                    <DiyaMotif className="h-8 w-8 shrink-0" />
                  </div>
                  <span
                    className={cn(
                      "font-gu-serif mt-0.5 text-[11px] font-semibold",
                      isLightGate ? "text-[var(--theme-primary-deep)]" : "text-[#F3DE8A]"
                    )}
                  >
                    🙏 {UI_TEXT.gate.charanLabel}
                  </span>
                </motion.button>

                <motion.button
                  type="button"
                  onClick={() => handleCharanSparsh(true)}
                  whileTap={{ scale: 0.96 }}
                  className="mt-3.5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#FFF2C2]/70 bg-gradient-to-r from-[#B8860B] via-[#E5BE4B] to-[#C9A227] px-4 py-2.5 text-xs font-bold text-[#2A0810] shadow-[0_8px_24px_rgba(244,180,26,0.38)] transition"
                >
                  <Sparkles className="h-4 w-4 shrink-0" />
                  <span>{UI_TEXT.gate.tapToOpen}</span>
                </motion.button>

                <div
                  className={cn(
                    "mt-2 flex items-center justify-between gap-2 text-[11px]",
                    isLightGate ? "text-[var(--theme-text-muted)]" : "text-[#F3DE8A]/85"
                  )}
                >
                  <span className="inline-flex items-center gap-1">
                    <Volume2 className="h-3.5 w-3.5 text-[#C9A227]" />
                    {UI_TEXT.gate.withMusicHint}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCharanSparsh(false)}
                    className="inline-flex min-h-[44px] items-center gap-1 rounded-full px-2 underline decoration-[#C9A227]/50 underline-offset-4 transition"
                  >
                    <VolumeX className="h-3 w-3" />
                    <span>{UI_TEXT.gate.openWithoutMusic}</span>
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
