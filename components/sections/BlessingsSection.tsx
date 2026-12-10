"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { Flame, Sparkles } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { playSacredTempleChime } from "@/lib/chime";
import type { WeddingConfig } from "@/lib/types";
import { cn, toGujaratiDigits } from "@/lib/utils";
import { useInvitation } from "@/components/frame/ScrollContext";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { PatolaBorder } from "@/components/motifs/Patterns";
import { DiyaMotif } from "@/components/motifs/SacredSymbols";

const DIYA_BURST_PETALS = [
  { x: -64, y: -48, color: "#F4B41A" },
  { x: 64, y: -44, color: "#E8741E" },
  { x: -92, y: -10, color: "#B3122B" },
  { x: 92, y: -12, color: "#F6E39C" },
  { x: -48, y: -72, color: "#B3122B" },
  { x: 46, y: -74, color: "#F4B41A" },
  { x: -78, y: 24, color: "#E8741E" },
  { x: 78, y: 24, color: "#F4B41A" },
];

export function BlessingsSection({ wedding }: { wedding: WeddingConfig }) {
  const reduceMotion = useReducedMotion();
  const { guestName } = useInvitation();

  // Deterministic auspicious baseline per wedding (e.g. 108+) incremented locally when visitor lights the Diya
  const baseCount =
    108 + (wedding.slug.split("").reduce((acc, ch) => acc + ch.charCodeAt(0), 0) % 45);
  const [diyaLit, setDiyaLit] = useState(false);
  const [burstKey, setBurstKey] = useState(0);

  useEffect(() => {
    try {
      if (window.localStorage.getItem(`lagnalekhan_diya_${wedding.slug}`) === "1") {
        setDiyaLit(true);
      }
    } catch {
      // Ignore storage error
    }
  }, [wedding.slug]);

  const handleLightDiya = () => {
    playSacredTempleChime();
    setBurstKey((prev) => prev + 1);
    if (!diyaLit) {
      setDiyaLit(true);
      try {
        window.localStorage.setItem(`lagnalekhan_diya_${wedding.slug}`, "1");
      } catch {
        // Ignore storage error
      }
    }
  };

  const totalDiyas = baseCount + (diyaLit ? 1 : 0);

  return (
    <section id="blessings" className="relative bg-[var(--theme-bg)] px-4 py-10">
      <GoldHeading eyebrow={UI_TEXT.blessings.sectionTitle} title={wedding.blessingsHeading} />

      <motion.div
        initial={reduceMotion ? false : { opacity: 0, y: 18 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.25 }}
        transition={{ duration: 0.55 }}
        className="mt-4 space-y-4"
      >
        <OrnateCard withWatermark className="text-center">
          <div className="relative flex flex-col items-center">
            {diyaLit && (
              <div
                className="pointer-events-none absolute -top-2 h-16 w-16 rounded-full bg-[#F4B41A]/35 blur-md"
                aria-hidden="true"
              />
            )}
            <AnimatePresence>
              {burstKey > 0 && !reduceMotion && (
                <div key={burstKey} className="pointer-events-none absolute inset-0" aria-hidden="true">
                  {DIYA_BURST_PETALS.map((p, idx) => (
                    <motion.span
                      key={idx}
                      initial={{ opacity: 0.95, x: 0, y: 12, scale: 0.6 }}
                      animate={{ opacity: 0, x: p.x, y: p.y, scale: 1.15, rotate: 140 }}
                      transition={{ duration: 0.95, ease: "easeOut" }}
                      className="absolute left-1/2 top-4 h-2.5 w-2 rounded-full"
                      style={{ backgroundColor: p.color }}
                    />
                  ))}
                </div>
              )}
            </AnimatePresence>
            <DiyaMotif className="relative z-10 mx-auto mb-2 h-9 w-9" />
          </div>

          {guestName && (
            <p className="font-gu-serif mb-2.5 rounded-xl border border-[var(--theme-accent)]/45 bg-[var(--theme-bg-alt)] px-3 py-1.5 text-xs font-bold text-[var(--theme-primary-deep)]">
              🙏 {UI_TEXT.guestWelcomePrefix} {guestName} {UI_TEXT.guestWelcomeSuffix}
            </p>
          )}

          <p className="font-gu-serif text-sm font-semibold italic text-[var(--theme-primary)]">
            “{wedding.invitationQuote}”
          </p>

          <p className="font-gu-body mt-3 text-sm text-[var(--theme-text)]">
            {wedding.invitationBody}
          </p>

          <div className="my-4 rounded-xl border border-[var(--theme-accent)]/35 bg-[var(--theme-bg-alt)]/75 px-3.5 py-2.5">
            <p className="font-gu-serif text-xs font-semibold text-[var(--theme-primary-deep)]">
              {wedding.presenceLine}
            </p>
          </div>

          {/* Interactive Diya Blessing Ritual */}
          <div className="my-4 rounded-2xl border border-[var(--theme-accent)]/45 bg-[var(--theme-bg)]/80 p-3.5">
            <button
              type="button"
              onClick={handleLightDiya}
              className={cn(
                "flex min-h-[44px] w-full items-center justify-center gap-2 rounded-full border px-4 text-xs font-bold shadow-sm transition active:scale-95",
                diyaLit
                  ? "border-[#F4B41A] bg-gradient-to-r from-[#B8860B] via-[#E5BE4B] to-[#C9A227] text-[#2A0810]"
                  : "border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#FFF8EC]"
              )}
            >
              <Flame className={cn("h-4 w-4", diyaLit ? "text-[#B3122B]" : "text-[#F6E39C]")} />
              <span>
                {diyaLit ? UI_TEXT.blessings.diyaLitBadge : UI_TEXT.blessings.lightDiyaCta}
              </span>
            </button>
            <p className="font-gu-body mt-1.5 text-[11px] font-medium text-[var(--theme-text-muted)]">
              🪔 {toGujaratiDigits(totalDiyas)} {UI_TEXT.blessings.diyaCountSuffix}
            </p>
          </div>

          <PatolaBorder className="my-3" />

          <div className="space-y-3 text-center">
            <div>
              <p className="font-gu-serif text-xs font-bold text-[var(--theme-primary)]">
                {UI_TEXT.blessings.nimantrakHeading}
              </p>
              <p className="font-gu-body mt-0.5 text-xs text-[var(--theme-text)]">
                {wedding.nimantrakLine}
              </p>
            </div>

            <div>
              <p className="font-gu-serif text-xs font-bold text-[var(--theme-primary)]">
                {UI_TEXT.blessings.darshanabhilashiHeading}
              </p>
              <p className="font-gu-body mt-0.5 text-xs text-[var(--theme-text-muted)]">
                {wedding.darshanabhilashiLine}
              </p>
            </div>
          </div>
        </OrnateCard>

        {/* Blessings-Only / Shagun Note Card */}
        {wedding.shagunNote && (
          <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/75 px-4 py-3.5 text-center shadow-sm">
            <p className="font-gu-serif inline-flex items-center justify-center gap-1.5 text-xs font-bold text-[var(--theme-primary)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--theme-accent)]" />
              <span>{wedding.shagunNote.title}</span>
            </p>
            <p className="font-gu-body mt-1 text-xs font-medium text-[var(--theme-primary-deep)]">
              {wedding.shagunNote.message}
            </p>
            <p className="font-gu-body mt-0.5 text-[11px] text-[var(--theme-text-muted)]">
              {wedding.shagunNote.note}
            </p>
          </div>
        )}
      </motion.div>
    </section>
  );
}
