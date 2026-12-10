"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { GoldHeading } from "@/components/motifs/GoldHeading";

export function StorySection({ wedding }: { wedding: WeddingConfig }) {
  const reduceMotion = useReducedMotion();

  if (!wedding.story || wedding.story.length === 0) {
    return null;
  }

  return (
    <section id="story" className="relative bg-[var(--theme-bg-alt)]/55 px-4 py-10">
      <GoldHeading title={UI_TEXT.story.sectionTitle} subtitle={UI_TEXT.story.sectionSubtitle} />

      <div className="relative mt-6 space-y-4 pl-6 before:absolute before:bottom-3 before:left-2.5 before:top-3 before:w-[2px] before:bg-gradient-to-b before:from-[#C9A227] before:via-[var(--theme-primary)] before:to-[#C9A227]">
        {wedding.story.map((item, idx) => (
          <motion.div
            key={item.id}
            initial={reduceMotion ? false : { opacity: 0, x: 14 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.45, delay: idx * 0.1 }}
            className="relative rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 shadow-sm"
          >
            <span
              className="absolute -left-[25px] top-4 flex h-5 w-5 items-center justify-center rounded-full border-2 border-[#FFF8EC] bg-[var(--theme-primary)] text-[#F3DE8A] shadow-sm"
              aria-hidden="true"
            >
              <Sparkles className="h-2.5 w-2.5" />
            </span>

            <p className="text-[11px] font-bold tracking-wide text-[var(--theme-primary)]">
              {item.dateLabel}
            </p>
            <h3 className="font-gu-serif mt-0.5 text-sm font-bold text-[var(--theme-primary-deep)]">
              {item.title}
            </h3>
            <p className="font-gu-body mt-1 text-xs text-[var(--theme-text-muted)]">
              {item.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
