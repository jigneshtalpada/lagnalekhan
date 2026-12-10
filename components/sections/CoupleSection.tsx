"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Heart, MapPin } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { THEME_ARCHITECTURE } from "@/lib/theme-config";
import type { PersonProfile, WeddingConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { ArchPhoto } from "@/components/motifs/ArchPhoto";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { PatolaBorder } from "@/components/motifs/Patterns";

function StackedCard({
  person,
  tag,
  index,
  darkVelvet = false,
  tiltClass = "",
}: {
  person: PersonProfile;
  tag: string;
  index: number;
  darkVelvet?: boolean;
  tiltClass?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      initial={reduceMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.45, delay: index * 0.1 }}
      className={tiltClass}
    >
      <OrnateCard variant={darkVelvet ? "deep" : "ivory"} className="text-center">
        <span
          className={cn(
            "inline-block rounded-full border px-3 py-1 text-[11px] font-semibold",
            darkVelvet
              ? "border-[#F6E39C]/45 bg-white/10 text-[#F6E39C]"
              : "border-[var(--theme-accent)]/45 bg-[var(--theme-bg-alt)] text-[var(--theme-primary)]"
          )}
        >
          {tag}
        </span>

        <div className="mt-4">
          <ArchPhoto photo={person.photo} alt={person.photo.alt} />
        </div>

        <h3
          className={cn(
            "font-gu-display mt-4 text-2xl",
            darkVelvet ? "text-gold-gradient-light" : "text-gold-gradient"
          )}
        >
          {person.fullName}
        </h3>

        <p
          className={cn(
            "mt-0.5 inline-flex items-center gap-1 text-xs font-medium",
            darkVelvet ? "text-[#F6E39C]/85" : "text-[var(--theme-text-muted)]"
          )}
        >
          <MapPin className="h-3 w-3 text-[var(--theme-accent)]" />
          <span>{person.city}</span>
        </p>

        <div
          className={cn(
            "mt-3 space-y-1 rounded-xl px-3 py-2.5 text-xs",
            darkVelvet ? "bg-white/10" : "bg-[var(--theme-bg-alt)]/65"
          )}
        >
          <p
            className={cn(
              "font-gu-serif font-semibold",
              darkVelvet ? "text-[#F6E39C]" : "text-[var(--theme-primary-deep)]"
            )}
          >
            {person.relationTag}: {person.parents}
          </p>
          {person.grandparents && (
            <p
              className={cn(
                "font-gu-body text-[11px]",
                darkVelvet ? "text-[#FFF8EC]/80" : "text-[var(--theme-text-muted)]"
              )}
            >
              {person.grandparents}
            </p>
          )}
        </div>

        <p
          className={cn(
            "font-gu-body mt-3 text-xs",
            darkVelvet ? "text-[#FFF8EC]/90" : "text-[var(--theme-text)]"
          )}
        >
          {person.intro}
        </p>
      </OrnateCard>
    </motion.div>
  );
}

function HorizontalSplitCard({
  person,
  tag,
  reverse = false,
}: {
  person: PersonProfile;
  tag: string;
  reverse?: boolean;
}) {
  return (
    <OrnateCard className="p-4">
      <div className={cn("flex items-center gap-3.5", reverse ? "flex-row-reverse" : "flex-row")}>
        <div className="w-[126px] shrink-0">
          <ArchPhoto photo={person.photo} alt={person.photo.alt} className="max-w-[126px]" />
        </div>
        <div className={cn("min-w-0 flex-1", reverse ? "text-right" : "text-left")}>
          <span className="inline-block rounded-md bg-[var(--theme-primary)]/12 px-2 py-0.5 text-[10px] font-bold text-[var(--theme-primary)]">
            {tag}
          </span>
          <h3 className="font-gu-display text-gold-gradient mt-1 text-xl">{person.fullName}</h3>
          <p className="font-gu-body text-[11px] font-medium text-[var(--theme-text-muted)]">
            {person.city}
          </p>
          <p className="font-gu-serif mt-1.5 text-[11px] font-semibold text-[var(--theme-primary-deep)]">
            {person.relationTag}: {person.parents}
          </p>
          <p className="font-gu-body mt-1 text-[11px] text-[var(--theme-text)]">{person.intro}</p>
        </div>
      </div>
    </OrnateCard>
  );
}

export function CoupleSection({ wedding }: { wedding: WeddingConfig }) {
  const arch = THEME_ARCHITECTURE[wedding.theme];

  return (
    <section
      id="couple"
      className={cn(
        "relative px-4 py-10",
        arch.coupleStyle === "dark-velvet"
          ? "bg-gradient-to-b from-[#0A162D] to-[#12264D] text-[#FFF8EC]"
          : "bg-[var(--theme-bg-alt)]/55"
      )}
    >
      <GoldHeading
        darkBg={arch.coupleStyle === "dark-velvet"}
        title={UI_TEXT.couple.sectionTitle}
        subtitle={UI_TEXT.couple.sectionSubtitle}
      />

      {/* Layout 2: Side-by-Side Garden Duo (Haldi-Mehndi) */}
      {arch.coupleStyle === "side-by-side" && (
        <OrnateCard className="mt-5 p-4">
          <div className="grid grid-cols-2 gap-3">
            {[
              { person: wedding.groom, tag: UI_TEXT.couple.groomTag },
              { person: wedding.bride, tag: UI_TEXT.couple.brideTag },
            ].map(({ person, tag }) => (
              <div key={person.fullName} className="text-center">
                <span className="inline-block rounded-full bg-[#4F6B2C]/12 px-2.5 py-0.5 text-[10px] font-bold text-[#4F6B2C]">
                  {tag}
                </span>
                <div className="mt-2.5">
                  <ArchPhoto
                    photo={person.photo}
                    alt={person.photo.alt}
                    className="max-w-[140px]"
                  />
                </div>
                <h3 className="font-gu-display text-gold-gradient mt-2.5 text-lg">
                  {person.fullName}
                </h3>
                <p className="font-gu-body text-[11px] text-[var(--theme-text-muted)]">
                  {person.city}
                </p>
              </div>
            ))}
          </div>
          <PatolaBorder className="my-3.5" />
          <div className="space-y-2 text-center text-xs">
            <p className="font-gu-serif font-semibold text-[#253812]">
              {wedding.groom.firstName}: {wedding.groom.parents}
            </p>
            <p className="font-gu-serif font-semibold text-[#253812]">
              {wedding.bride.firstName}: {wedding.bride.parents}
            </p>
          </div>
        </OrnateCard>
      )}

      {/* Layout 3: Alternating Horizontal Patola Editorial Cards */}
      {arch.coupleStyle === "horizontal-split" && (
        <div className="mt-5 space-y-4">
          <HorizontalSplitCard person={wedding.groom} tag={UI_TEXT.couple.groomTag} />
          <HorizontalSplitCard person={wedding.bride} tag={UI_TEXT.couple.brideTag} reverse />
        </div>
      )}

      {/* Layout 4: Twin Pichwai Sanctuary Niches (Morpankh) */}
      {arch.coupleStyle === "paired-shrine" && (
        <OrnateCard variant="deep" className="mt-5 p-4 text-center">
          <div className="grid grid-cols-2 gap-3">
            {[
              { person: wedding.groom, tag: UI_TEXT.couple.groomTag },
              { person: wedding.bride, tag: UI_TEXT.couple.brideTag },
            ].map(({ person, tag }) => (
              <div key={person.fullName} className="space-y-2">
                <ArchPhoto photo={person.photo} alt={person.photo.alt} className="max-w-[138px]" />
                <span className="inline-block rounded-full border border-[#D8A82E]/50 px-2 py-0.5 text-[10px] text-[#F5CD58]">
                  {tag}
                </span>
                <h3 className="font-gu-display text-gold-gradient-light text-lg">
                  {person.fullName}
                </h3>
                <p className="font-gu-body text-[11px] text-[#FFF8EC]/80">{person.parents}</p>
              </div>
            ))}
          </div>
        </OrnateCard>
      )}

      {/* Layout 6: Minimal Editorial Sheet (Mogra-Chandan) */}
      {arch.coupleStyle === "minimal-editorial" && (
        <div className="mt-5 divide-y divide-[#C9A227]/35 rounded-2xl border border-[#C9A227]/40 bg-[#FFFDF9] px-5 py-2">
          {[
            { person: wedding.groom, tag: UI_TEXT.couple.groomTag },
            { person: wedding.bride, tag: UI_TEXT.couple.brideTag },
          ].map(({ person, tag }) => (
            <div key={person.fullName} className="flex items-center gap-4 py-5">
              <div className="w-[108px] shrink-0">
                <ArchPhoto photo={person.photo} alt={person.photo.alt} className="max-w-[108px]" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-semibold tracking-widest text-[#8B5E34]">{tag}</p>
                <h3 className="font-gu-display mt-0.5 text-xl text-[#422518]">{person.fullName}</h3>
                <p className="font-gu-body mt-1 text-xs text-[#684A3B]">{person.parents}</p>
                <p className="font-gu-body mt-1 text-[11px] text-[#8B5E34]">{person.city}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Layout 1, 5, 7: Stacked Arch / Tilted Folk / Dark Velvet */}
      {(arch.coupleStyle === "stacked-arch" ||
        arch.coupleStyle === "polaroid-folk" ||
        arch.coupleStyle === "dark-velvet") && (
        <div className="mt-5 space-y-4">
          <StackedCard
            person={wedding.groom}
            tag={UI_TEXT.couple.groomTag}
            index={0}
            darkVelvet={arch.coupleStyle === "dark-velvet"}
            tiltClass={arch.coupleStyle === "polaroid-folk" ? "-rotate-[0.75deg]" : ""}
          />

          <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
            <span className="h-[1px] w-12 bg-[var(--theme-accent)]/50" />
            <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#C9A227] bg-[var(--theme-primary)] text-[#FFF8EC] shadow-md">
              <Heart className="h-4 w-4 fill-current" />
            </div>
            <span className="h-[1px] w-12 bg-[var(--theme-accent)]/50" />
          </div>

          <StackedCard
            person={wedding.bride}
            tag={UI_TEXT.couple.brideTag}
            index={1}
            darkVelvet={arch.coupleStyle === "dark-velvet"}
            tiltClass={arch.coupleStyle === "polaroid-folk" ? "rotate-[0.75deg]" : ""}
          />
        </div>
      )}
    </section>
  );
}
