import React from "react";
import type { EventIconKey } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * Royal minimal line-art Lord Ganesha emblem for top of the invitation.
 */
export function GaneshMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("h-20 w-20", className)} aria-hidden="true">
      <defs>
        <linearGradient id="ganesh-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A67C1B" />
          <stop offset="50%" stopColor="#F6E39C" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      {/* Halo Aura */}
      <circle
        cx="60"
        cy="58"
        r="46"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        opacity="0.7"
      />
      <circle
        cx="60"
        cy="58"
        r="52"
        fill="none"
        stroke="#C9A227"
        strokeWidth="0.7"
        opacity="0.35"
      />

      {/* Mukut (Crown) */}
      <path d="M47 32 L60 15 L73 32 Z" fill="url(#ganesh-gold)" />
      <path d="M43 34 H77" stroke="url(#ganesh-gold)" strokeWidth="2.5" strokeLinecap="round" />
      <circle cx="60" cy="24" r="2.2" fill="#B3122B" />

      {/* Graceful Ears */}
      <path
        d="M42 42 C25 36 22 58 34 65 C40 68 43 60 44 54"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M78 42 C95 36 98 58 86 65 C80 68 77 60 76 54"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />

      {/* Forehead Tilak */}
      <path
        d="M56 39 V47 M64 39 V47 M54 47 Q60 51 66 47"
        fill="none"
        stroke="#B3122B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      <circle cx="60" cy="43" r="1.8" fill="#E8741E" />

      {/* Eyes */}
      <path
        d="M48 51 Q52 48.5 55 51"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path
        d="M65 51 Q68 48.5 72 51"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="2"
        strokeLinecap="round"
      />

      {/* Trunk curving gracefully left */}
      <path
        d="M57 54 C57 67 54 75 44 77 C37 78 35 72 39 69 C42 67 45 70 43 73"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="3.2"
        strokeLinecap="round"
      />

      {/* Tusks (Ekadanta) */}
      <path d="M51 62 L46 66" stroke="#FFFDF7" strokeWidth="2" strokeLinecap="round" />
      <path d="M69 62 L73 65" stroke="#FFFDF7" strokeWidth="1.6" strokeLinecap="round" />

      {/* Lotus Base */}
      <path
        d="M35 88 Q60 79 85 88 Q74 97 60 97 Q46 97 35 88 Z"
        fill="none"
        stroke="url(#ganesh-gold)"
        strokeWidth="2"
      />
      <path
        d="M46 95 Q60 103 74 95"
        fill="none"
        stroke="#B3122B"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Sacred Mangal Kalash with coconut & mango leaves.
 */
export function KalashMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 72" className={cn("h-12 w-11", className)} aria-hidden="true">
      {/* Mango Leaves */}
      <path d="M22 24 C12 14 7 18 11 25 C15 28 20 27 22 24 Z" fill="#4F6B2C" />
      <path d="M42 24 C52 14 57 18 53 25 C49 28 44 27 42 24 Z" fill="#4F6B2C" />
      <path d="M26 21 C20 9 14 10 17 19 C19 23 23 23 26 21 Z" fill="#5E7E36" />
      <path d="M38 21 C44 9 50 10 47 19 C45 23 41 23 38 21 Z" fill="#5E7E36" />
      {/* Coconut */}
      <path
        d="M32 6 C25 13 24 21 32 25 C40 21 39 13 32 6 Z"
        fill="#B55B27"
        stroke="#F3DE8A"
        strokeWidth="1"
      />
      {/* Brass Pot */}
      <path
        d="M21 26 H43 L40 32 C49 38 49 54 39 60 H25 C15 54 15 38 24 32 Z"
        fill="#C9A227"
        stroke="#8A6310"
        strokeWidth="1.4"
      />
      {/* Swastik on Pot */}
      <path
        d="M32 40 V52 M26 46 H38 M32 40 H37 M38 46 V51 M32 52 H27 M26 46 V41"
        stroke="#5A0F1E"
        strokeWidth="1.6"
        strokeLinecap="round"
        fill="none"
      />
      {/* Base */}
      <rect x="23" y="60" width="18" height="4" rx="2" fill="#8A6310" />
    </svg>
  );
}

/**
 * Traditional Swastik icon.
 */
export function SwastikIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 36 36" className={cn("h-5 w-5", className)} aria-hidden="true">
      <path
        d="M18 5 V31 M5 18 H31 M18 5 H29 M31 18 V29 M18 31 H7 M5 18 V7"
        fill="none"
        stroke="currentColor"
        strokeWidth="2.6"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <circle cx="12" cy="12" r="1.4" fill="currentColor" />
      <circle cx="24" cy="12" r="1.4" fill="currentColor" />
      <circle cx="12" cy="24" r="1.4" fill="currentColor" />
      <circle cx="24" cy="24" r="1.4" fill="currentColor" />
    </svg>
  );
}

/**
 * Sacred Om symbol in Gujarati/Devanagari calligraphic vector.
 */
export function OmIcon({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-8 w-8", className)} aria-hidden="true">
      <circle
        cx="24"
        cy="24"
        r="21"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeOpacity="0.45"
      />
      <text
        x="24"
        y="32"
        textAnchor="middle"
        fontSize="24"
        fontWeight="700"
        fill="currentColor"
        fontFamily="serif"
      >
        ॐ
      </text>
    </svg>
  );
}

/**
 * Traditional Brass Diya with warm animated flame flicker.
 */
export function DiyaMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={cn("h-9 w-9", className)} aria-hidden="true">
      {/* Glow Halo */}
      <circle cx="24" cy="18" r="11" fill="#F4B41A" opacity="0.24" />
      {/* Flickering Flame */}
      <g className="animate-diya-flame">
        <path d="M24 7 C29 14 29 22 24 25 C19 22 19 14 24 7 Z" fill="#F4B41A" />
        <path d="M24 12 C26.5 16.5 26.5 21 24 23.5 C21.5 21 21.5 16.5 24 12 Z" fill="#FFF8EC" />
      </g>
      {/* Brass Bowl */}
      <path
        d="M9 28 Q24 41 39 28 Q31 31 24 31 Q17 31 9 28 Z"
        fill="#C9A227"
        stroke="#8A6310"
        strokeWidth="1.2"
      />
      <path d="M18 37 H30 L32 41 H16 Z" fill="#8A6310" />
    </svg>
  );
}

/**
 * Ornate Lotus Divider between sections.
 */
export function LotusDivider({ className }: { className?: string }) {
  return (
    <div
      className={cn("my-3 flex items-center justify-center gap-3", className)}
      aria-hidden="true"
    >
      <span className="h-[1px] w-14 bg-gradient-to-r from-transparent via-[var(--theme-accent)] to-[var(--theme-accent)]" />
      <svg viewBox="0 0 48 28" className="h-6 w-10 text-[var(--theme-primary)]">
        <path d="M24 3 C28 10 28 19 24 23 C20 19 20 10 24 3 Z" fill="currentColor" />
        <path
          d="M24 23 C17 19 13 13 15 7 C19 10 22 16 24 23 Z"
          fill="var(--theme-accent)"
          opacity="0.9"
        />
        <path
          d="M24 23 C31 19 35 13 33 7 C29 10 26 16 24 23 Z"
          fill="var(--theme-accent)"
          opacity="0.9"
        />
        <path d="M24 24 C14 23 8 18 8 13 C14 14 19 18 24 24 Z" fill="currentColor" opacity="0.7" />
        <path
          d="M24 24 C34 23 40 18 40 13 C34 14 29 18 24 24 Z"
          fill="currentColor"
          opacity="0.7"
        />
      </svg>
      <span className="h-[1px] w-14 bg-gradient-to-l from-transparent via-[var(--theme-accent)] to-[var(--theme-accent)]" />
    </div>
  );
}

/**
 * Peacock Feather accent motif.
 */
export function PeacockFeatherMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 60" className={cn("h-10 w-7", className)} aria-hidden="true">
      <path d="M20 56 Q21 34 20 10" stroke="#C9A227" strokeWidth="1.6" fill="none" />
      <ellipse cx="20" cy="20" rx="11" ry="15" fill="#4F6B2C" opacity="0.85" />
      <ellipse cx="20" cy="19" rx="7.5" ry="10" fill="#1E5F74" />
      <ellipse cx="20" cy="20" rx="4.5" ry="6" fill="#C9A227" />
      <circle cx="20" cy="21" r="2.3" fill="#2A0810" />
    </svg>
  );
}

/**
 * Traditional Mandap / Chori outline emblem.
 */
export function MandapOutline({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 80 64" className={cn("h-12 w-14", className)} aria-hidden="true">
      <path d="M8 22 Q40 4 72 22 Z" fill="none" stroke="currentColor" strokeWidth="2" />
      <path
        d="M14 22 V56 M66 22 V56 M26 22 V56 M54 22 V56"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <path d="M26 26 Q40 34 54 26" fill="none" stroke="#B3122B" strokeWidth="1.8" />
      <line
        x1="6"
        y1="56"
        x2="74"
        y2="56"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
    </svg>
  );
}

/**
 * Ceremony-specific SVG icon for each Gujarati wedding ritual.
 */
export function EventMotifIcon({ icon, className }: { icon: EventIconKey; className?: string }) {
  const cls = cn("h-6 w-6", className);

  switch (icon) {
    case "ganesh":
      return <GaneshMotif className={cls} />;
    case "mandap":
      return <MandapOutline className={cls} />;
    case "mehndi":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M16 4 C22 10 24 18 16 27 C8 18 10 10 16 4 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <path
            d="M16 10 C19 14 19 19 16 23 C13 19 13 14 16 10 Z"
            fill="currentColor"
            opacity="0.25"
          />
          <circle cx="16" cy="17" r="2" fill="currentColor" />
        </svg>
      );
    case "haldi":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path d="M6 16 Q16 27 26 16 Z" fill="currentColor" opacity="0.85" />
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="3.2"
            fill="#F4B41A"
            stroke="currentColor"
            strokeWidth="1.3"
          />
          <circle cx="13" cy="11" r="2" fill="#E8741E" />
          <circle cx="19" cy="10" r="1.6" fill="#F4B41A" />
        </svg>
      );
    case "garba":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          {/* Crossed Dandiya Sticks & Dhol accent */}
          <line
            x1="7"
            y1="25"
            x2="25"
            y2="7"
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <line
            x1="25"
            y1="25"
            x2="7"
            y2="7"
            stroke="#E8741E"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
          <circle cx="16" cy="16" r="2.2" fill="#F4B41A" />
        </svg>
      );
    case "baraat":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          {/* Dhol drum */}
          <ellipse
            cx="16"
            cy="16"
            rx="10"
            ry="7"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <line x1="9" y1="11" x2="14" y2="21" stroke="currentColor" strokeWidth="1.3" />
          <line x1="14" y1="11" x2="19" y2="21" stroke="currentColor" strokeWidth="1.3" />
          <line x1="19" y1="11" x2="24" y2="21" stroke="currentColor" strokeWidth="1.3" />
        </svg>
      );
    case "jaimala":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle
            cx="13"
            cy="15"
            r="7"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
          <circle
            cx="20"
            cy="17"
            r="7"
            fill="none"
            stroke="#E8741E"
            strokeWidth="2"
            strokeDasharray="3 2"
          />
        </svg>
      );
    case "hastmelap":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <path
            d="M7 18 C10 13 15 13 17 17 C19 13 23 13 25 18 C22 23 18 24 16 24 C14 24 10 23 7 18 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="10" r="2.2" fill="#B3122B" />
        </svg>
      );
    case "pheras":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          {/* Sacred Agni Kund Flame */}
          <path d="M16 6 C21 12 21 18 16 21 C11 18 11 12 16 6 Z" fill="#E8741E" />
          <path d="M16 11 C18 14 18 18 16 20 C14 18 14 14 16 11 Z" fill="#F4B41A" />
          <path d="M7 22 H25 L22 27 H10 Z" fill="currentColor" />
        </svg>
      );
    case "bhojan":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          <circle cx="16" cy="16" r="10" fill="none" stroke="currentColor" strokeWidth="1.8" />
          <circle
            cx="16"
            cy="16"
            r="6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            strokeDasharray="2 2"
          />
          <circle cx="13" cy="14" r="1.5" fill="currentColor" />
          <circle cx="19" cy="14" r="1.5" fill="currentColor" />
          <circle cx="16" cy="19" r="1.5" fill="currentColor" />
        </svg>
      );
    case "vidai":
      return (
        <svg viewBox="0 0 32 32" className={cls} aria-hidden="true">
          {/* Traditional Doli silhouette */}
          <line
            x1="4"
            y1="14"
            x2="28"
            y2="14"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
          />
          <path
            d="M9 14 Q16 6 23 14 L22 24 H10 Z"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
          />
          <circle cx="16" cy="19" r="1.8" fill="#B3122B" />
        </svg>
      );
  }
}

/**
 * Sacred Shri Krishna emblem featuring golden Bansuri flute & Morpankh (peacock feather) crown.
 */
export function KrishnaFluteMotif({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" className={cn("h-20 w-20", className)} aria-hidden="true">
      <defs>
        <linearGradient id="krishna-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A67C1B" />
          <stop offset="50%" stopColor="#F6E39C" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>
      {/* Halo Aura */}
      <circle
        cx="60"
        cy="60"
        r="46"
        fill="none"
        stroke="url(#krishna-gold)"
        strokeWidth="1.2"
        strokeDasharray="3 4"
        opacity="0.7"
      />
      <circle
        cx="60"
        cy="60"
        r="52"
        fill="none"
        stroke="#C9A227"
        strokeWidth="0.7"
        opacity="0.35"
      />

      {/* Morpankh Crown */}
      <g transform="translate(60, 42) rotate(-14)">
        <ellipse cx="0" cy="-8" rx="13" ry="18" fill="#3E6B3C" opacity="0.9" />
        <ellipse cx="0" cy="-9" rx="9" ry="12.5" fill="#0E5E6F" />
        <ellipse cx="0" cy="-8" rx="5.2" ry="7.2" fill="#D8A82E" />
        <circle cx="0" cy="-7" r="2.6" fill="#18080D" />
      </g>

      {/* Tilak & Mukut Band */}
      <path
        d="M56 54 V62 M64 54 V62 M54 62 Q60 66 66 62"
        fill="none"
        stroke="#F4B41A"
        strokeWidth="1.6"
        strokeLinecap="round"
      />

      {/* Golden Bansuri Flute */}
      <g transform="rotate(-24 60 72)">
        <rect
          x="18"
          y="67"
          width="84"
          height="9"
          rx="4.5"
          fill="url(#krishna-gold)"
          stroke="#8A6310"
          strokeWidth="1"
        />
        <circle cx="38" cy="71.5" r="1.5" fill="#4A0D19" />
        <circle cx="48" cy="71.5" r="1.5" fill="#4A0D19" />
        <circle cx="58" cy="71.5" r="1.5" fill="#4A0D19" />
        <circle cx="68" cy="71.5" r="1.5" fill="#4A0D19" />
        <circle cx="78" cy="71.5" r="1.5" fill="#4A0D19" />
        <circle cx="88" cy="71.5" r="1.5" fill="#4A0D19" />
        {/* Silk Flute Tassels */}
        <path
          d="M97 76 Q104 88 99 95"
          fill="none"
          stroke="#B3122B"
          strokeWidth="2.2"
          strokeLinecap="round"
        />
        <path
          d="M94 76 Q98 87 93 93"
          fill="none"
          stroke="#F4B41A"
          strokeWidth="1.8"
          strokeLinecap="round"
        />
      </g>

      {/* Sacred Lotus Base */}
      <path
        d="M34 92 Q60 83 86 92 Q74 101 60 101 Q46 101 34 92 Z"
        fill="none"
        stroke="url(#krishna-gold)"
        strokeWidth="1.8"
      />
    </svg>
  );
}

/**
 * Sacred Charan Paduka (Pavan Charan Kamal) resting on a blooming lotus for Charan Sparsh.
 */
export function CharanPadukaMotif({
  glowing = false,
  className,
}: {
  glowing?: boolean;
  className?: string;
}) {
  return (
    <svg viewBox="0 0 180 120" className={cn("h-24 w-36", className)} aria-hidden="true">
      <defs>
        <radialGradient id="charan-aura" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFF8D6" stopOpacity={glowing ? "0.95" : "0.45"} />
          <stop offset="55%" stopColor="#F4B41A" stopOpacity={glowing ? "0.55" : "0.18"} />
          <stop offset="100%" stopColor="#F4B41A" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="paduka-gold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#A87E16" />
          <stop offset="50%" stopColor="#FFF0B3" />
          <stop offset="100%" stopColor="#C9A227" />
        </linearGradient>
      </defs>

      {/* Radiant Aura Behind Lotus Feet */}
      <circle cx="90" cy="58" r="56" fill="url(#charan-aura)" />

      {/* Blooming Lotus Petals Cushion */}
      <path
        d="M30 82 Q60 66 90 80 Q120 66 150 82 Q125 98 90 100 Q55 98 30 82 Z"
        fill="#B3122B"
        fillOpacity="0.45"
        stroke="url(#paduka-gold)"
        strokeWidth="1.4"
      />
      <path
        d="M44 76 Q68 58 90 73 Q112 58 136 76 Q116 92 90 94 Q64 92 44 76 Z"
        fill="#E8741E"
        fillOpacity="0.35"
        stroke="#F6E39C"
        strokeWidth="1.2"
      />

      {/* Left Sacred Charan (Footprint) */}
      <g transform="translate(56, 22) rotate(-6)">
        <path
          d="M14 14 C21 14 25 22 24 33 C23 41 20 47 21 53 C22 60 18 65 13 65 C8 65 5 59 6 52 C7 45 4 38 4 29 C4 19 8 14 14 14 Z"
          fill="url(#paduka-gold)"
          stroke="#FFF8EC"
          strokeWidth="1.2"
        />
        {/* Five Sacred Toes */}
        <circle cx="19" cy="9" r="3.4" fill="#FFF0B3" />
        <circle cx="13.5" cy="9.5" r="2.4" fill="#FFF0B3" />
        <circle cx="9" cy="11.5" r="2" fill="#FFF0B3" />
        <circle cx="5.2" cy="14" r="1.7" fill="#FFF0B3" />
        <circle cx="2.5" cy="17" r="1.4" fill="#FFF0B3" />
        {/* Kumkum Swastik & Padma mark on sole */}
        <circle cx="14" cy="34" r="3" fill="#B3122B" />
        <circle cx="14" cy="54" r="2" fill="#B3122B" />
      </g>

      {/* Right Sacred Charan (Footprint) */}
      <g transform="translate(96, 20) rotate(6)">
        <path
          d="M14 14 C20 14 24 19 24 29 C24 38 21 45 22 52 C23 59 20 65 15 65 C10 65 6 60 7 53 C8 47 5 41 4 33 C3 22 7 14 14 14 Z"
          fill="url(#paduka-gold)"
          stroke="#FFF8EC"
          strokeWidth="1.2"
        />
        <circle cx="9" cy="9" r="3.4" fill="#FFF0B3" />
        <circle cx="14.5" cy="9.5" r="2.4" fill="#FFF0B3" />
        <circle cx="19" cy="11.5" r="2" fill="#FFF0B3" />
        <circle cx="22.8" cy="14" r="1.7" fill="#FFF0B3" />
        <circle cx="25.5" cy="17" r="1.4" fill="#FFF0B3" />
        <circle cx="14" cy="34" r="3" fill="#B3122B" />
        <circle cx="14" cy="54" r="2" fill="#B3122B" />
      </g>

      {/* Kumkum & Akshat Dots flanking Paduka */}
      <circle cx="34" cy="58" r="2.5" fill="#F4B41A" />
      <circle cx="146" cy="58" r="2.5" fill="#F4B41A" />
    </svg>
  );
}
