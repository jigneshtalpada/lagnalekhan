"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Users } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { PatolaBorder } from "@/components/motifs/Patterns";
import { PeacockFeatherMotif } from "@/components/motifs/SacredSymbols";

export function FamilySection({ wedding }: { wedding: WeddingConfig }) {
  const reduceMotion = useReducedMotion();

  return (
    <section id="family" className="relative bg-[var(--theme-bg)] px-4 py-10">
      <GoldHeading title={UI_TEXT.family.sectionTitle} subtitle={UI_TEXT.family.sectionSubtitle} />

      <div className="mt-4 space-y-4">
        <OrnateCard withWatermark>
          <div className="mb-3 flex items-center justify-center gap-2 text-[var(--theme-primary)]">
            <Users className="h-4 w-4" />
            <h3 className="font-gu-serif text-sm font-bold">{UI_TEXT.family.kutumbTitle}</h3>
          </div>

          <div className="space-y-4">
            {wedding.familyGroups.map((group, idx) => (
              <div key={idx} className="text-center">
                <p className="font-gu-serif text-xs font-bold text-[var(--theme-primary-deep)]">
                  ✦ {group.title} ✦
                </p>
                <ul className="mt-1.5 space-y-1">
                  {group.members.map((member, mIdx) => (
                    <li key={mIdx} className="font-gu-body text-xs text-[var(--theme-text)]">
                      {member}
                    </li>
                  ))}
                </ul>
                {idx < wedding.familyGroups.length - 1 && <PatolaBorder className="mt-3" />}
              </div>
            ))}
          </div>
        </OrnateCard>

        {wedding.dilniVaat.length > 0 && (
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45 }}
          >
            <OrnateCard variant="deep" className="text-center">
              <PeacockFeatherMotif className="mx-auto mb-1 h-9 w-7" />
              <h3 className="font-gu-serif text-sm font-bold text-[#F3DE8A]">
                {UI_TEXT.family.dilniVaatTitle}
              </h3>

              <div className="mt-3 space-y-3">
                {wedding.dilniVaat.map((note, idx) => (
                  <blockquote
                    key={idx}
                    className="rounded-xl border border-[#C9A227]/35 bg-black/25 p-3"
                  >
                    <p className="font-gu-body text-xs italic text-[#FFF8EC]">“{note.quote}”</p>
                    <footer className="font-gu-serif mt-1.5 text-[11px] font-semibold text-[#F3DE8A]">
                      {note.from}
                    </footer>
                  </blockquote>
                ))}
              </div>
            </OrnateCard>
          </motion.div>
        )}
      </div>
    </section>
  );
}
