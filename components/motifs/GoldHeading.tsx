"use client";

import React from "react";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import { LotusDivider } from "./SacredSymbols";

interface GoldHeadingProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  darkBg?: boolean;
  className?: string;
  showDivider?: boolean;
}

/**
 * Shimmering royal gold display heading with safe Gujarati matra vertical padding.
 */
export function GoldHeading({
  title,
  subtitle,
  eyebrow,
  darkBg = false,
  className,
  showDivider = true,
}: GoldHeadingProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.header
      initial={reduceMotion ? false : { opacity: 0, y: 16 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className={cn("text-center", className)}
    >
      {eyebrow && (
        <p
          className={cn(
            "font-gu-serif text-xs font-semibold tracking-wider uppercase",
            darkBg ? "text-[#F3DE8A]" : "text-[var(--theme-primary)]"
          )}
        >
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "font-gu-display animate-gold-shimmer mt-1 text-2xl sm:text-[1.7rem]",
          darkBg ? "text-gold-gradient-light" : "text-gold-gradient"
        )}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={cn(
            "font-gu-body mx-auto mt-1 max-w-[34ch] text-sm",
            darkBg ? "text-[#FFF8EC]/85" : "text-[var(--theme-text-muted)]"
          )}
        >
          {subtitle}
        </p>
      )}
      {showDivider && <LotusDivider />}
    </motion.header>
  );
}
