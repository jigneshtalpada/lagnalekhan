import React from "react";
import type { ThemeVariant } from "@/lib/types";
import { cn } from "@/lib/utils";

/**
 * 7 completely distinct vector backdrop patterns — one bespoke craft pattern per Gujarati theme.
 */
export function ThemeBackdropPattern({
  theme,
  className,
}: {
  theme: ThemeVariant;
  className?: string;
}) {
  return (
    <div
      className={cn("pointer-events-none absolute inset-0 overflow-hidden", className)}
      aria-hidden="true"
    >
      {theme === "kumkum-royal" && (
        /* Theme 1: Bandhani Dots & Royal Keri (Paisley) */
        <svg className="h-full w-full opacity-[0.16]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-kumkum" width="110" height="110" patternUnits="userSpaceOnUse">
              <g fill="#F3DE8A">
                <circle cx="22" cy="22" r="2" />
                <circle cx="30" cy="15" r="1.2" />
                <circle cx="30" cy="29" r="1.2" />
                <circle cx="14" cy="15" r="1.2" />
                <circle cx="14" cy="29" r="1.2" />
              </g>
              <path
                d="M78 18 C90 18 98 28 94 40 C90 50 76 54 68 47 C62 41 64 30 72 27 C78 25 82 30 79 35"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M26 70 C38 70 46 80 42 92 C38 102 24 106 16 99 C10 93 12 82 20 79 C26 77 30 82 27 87"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
              <path
                d="M55 50 L60 55 L55 60 L50 55 Z"
                fill="none"
                stroke="#F4B41A"
                strokeWidth="1"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-kumkum)" />
        </svg>
      )}

      {theme === "haldi-mehndi" && (
        /* Theme 2: Flowing Botanical Mehndi Vines & Marigold Blooms */
        <svg className="h-full w-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-haldi" width="100" height="100" patternUnits="userSpaceOnUse">
              <path d="M0 50 Q25 22 50 50 T100 50" fill="none" stroke="#F4B41A" strokeWidth="1.2" />
              <path d="M50 0 Q78 25 50 50 T50 100" fill="none" stroke="#9AC162" strokeWidth="1.1" />
              <circle cx="50" cy="50" r="6" fill="none" stroke="#FFD147" strokeWidth="1.4" />
              <circle cx="50" cy="50" r="2.2" fill="#E8741E" />
              <path d="M25 36 C20 26 28 22 31 32 Z" fill="#9AC162" fillOpacity="0.6" />
              <path d="M75 64 C80 74 72 78 69 68 Z" fill="#9AC162" fillOpacity="0.6" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-haldi)" />
        </svg>
      )}

      {theme === "patola-magenta" && (
        /* Theme 3: Patan Double-Ikat Woven Geometric Diamonds & Cross-Motifs */
        <svg className="h-full w-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-patola" width="64" height="64" patternUnits="userSpaceOnUse">
              <path
                d="M32 4 L60 32 L32 60 L4 32 Z"
                fill="none"
                stroke="#F4B41A"
                strokeWidth="1.3"
              />
              <path
                d="M32 14 L50 32 L32 50 L14 32 Z"
                fill="none"
                stroke="#45B7B8"
                strokeWidth="1.1"
              />
              <path d="M32 23 L41 32 L32 41 L23 32 Z" fill="#F3DE8A" fillOpacity="0.35" />
              <circle cx="0" cy="0" r="3" fill="#45B7B8" />
              <circle cx="64" cy="0" r="3" fill="#45B7B8" />
              <circle cx="0" cy="64" r="3" fill="#45B7B8" />
              <circle cx="64" cy="64" r="3" fill="#45B7B8" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-patola)" />
        </svg>
      )}

      {theme === "peacock-morpankh" && (
        /* Theme 4: Pichwai Peacock Feather Eyes & Sacred Lotus Scallops */
        <svg className="h-full w-full opacity-[0.17]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-morpankh" width="88" height="96" patternUnits="userSpaceOnUse">
              <path
                d="M44 10 C58 24 62 46 44 62 C26 46 30 24 44 10 Z"
                fill="none"
                stroke="#D8A82E"
                strokeWidth="1.2"
              />
              <ellipse
                cx="44"
                cy="36"
                rx="8"
                ry="12"
                fill="none"
                stroke="#7AE0D3"
                strokeWidth="1.1"
              />
              <circle cx="44" cy="38" r="3.5" fill="#F5CD58" />
              <path
                d="M0 80 Q22 66 44 80 Q66 66 88 80"
                fill="none"
                stroke="#D8A82E"
                strokeWidth="1"
              />
              <circle cx="22" cy="70" r="1.4" fill="#F5CD58" />
              <circle cx="66" cy="70" r="1.4" fill="#F5CD58" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-morpankh)" />
        </svg>
      )}

      {theme === "bandhani-saffron" && (
        /* Theme 5: Kutch Lippan Mud-Mirror (Aabhla) Triangles & Sunbursts */
        <svg className="h-full w-full opacity-[0.18]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-kutch" width="84" height="84" patternUnits="userSpaceOnUse">
              <polygon
                points="42,6 78,42 42,78 6,42"
                fill="none"
                stroke="#F4B41A"
                strokeWidth="1.2"
              />
              <circle cx="42" cy="42" r="12" fill="none" stroke="#FFF4D1" strokeWidth="1.4" />
              <circle cx="42" cy="42" r="4.5" fill="#FFF8EC" fillOpacity="0.6" />
              <polygon points="42,16 46,24 38,24" fill="#F4B41A" />
              <polygon points="42,68 46,60 38,60" fill="#F4B41A" />
              <polygon points="16,42 24,46 24,38" fill="#F4B41A" />
              <polygon points="68,42 60,46 60,38" fill="#F4B41A" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-kutch)" />
        </svg>
      )}

      {theme === "mogra-chandan" && (
        /* Theme 6: Carved Sandalwood Architectural Jali & Mogra Blossoms */
        <svg className="h-full w-full opacity-[0.16]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-chandan" width="76" height="76" patternUnits="userSpaceOnUse">
              <rect
                x="14"
                y="14"
                width="48"
                height="48"
                rx="12"
                fill="none"
                stroke="#E6C79C"
                strokeWidth="1.1"
              />
              <circle
                cx="38"
                cy="38"
                r="14"
                fill="none"
                stroke="#C9A227"
                strokeWidth="1"
                strokeDasharray="3 4"
              />
              <circle cx="38" cy="38" r="3" fill="#FFFDF7" />
              <circle cx="38" cy="28" r="2" fill="#FFFDF7" fillOpacity="0.7" />
              <circle cx="38" cy="48" r="2" fill="#FFFDF7" fillOpacity="0.7" />
              <circle cx="28" cy="38" r="2" fill="#FFFDF7" fillOpacity="0.7" />
              <circle cx="48" cy="38" r="2" fill="#FFFDF7" fillOpacity="0.7" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-chandan)" />
        </svg>
      )}

      {theme === "navratri-neela" && (
        /* Theme 7: Rajwadi Twilight 8-Point Star Constellation & Palace Lanterns */
        <svg className="h-full w-full opacity-[0.20]" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="pat-neelam" width="96" height="96" patternUnits="userSpaceOnUse">
              <path
                d="M48 16 L53 43 L80 48 L53 53 L48 80 L43 53 L16 48 L43 43 Z"
                fill="none"
                stroke="#F6E39C"
                strokeWidth="1.1"
              />
              <circle cx="48" cy="48" r="3.5" fill="#F6E39C" fillOpacity="0.75" />
              <circle cx="16" cy="16" r="1.6" fill="#D9AC32" />
              <circle cx="80" cy="16" r="1.4" fill="#FFF8EC" />
              <circle cx="16" cy="80" r="1.4" fill="#FFF8EC" />
              <circle cx="80" cy="80" r="1.6" fill="#D9AC32" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#pat-neelam)" />
        </svg>
      )}
    </div>
  );
}

/**
 * Unique Hero Centerpiece Crest rendered behind/above Ganesha & Couple Names per theme.
 */
export function ThemeHeroCrown({ theme }: { theme: ThemeVariant }) {
  if (theme === "haldi-mehndi") {
    return (
      <svg viewBox="0 0 260 56" className="mx-auto h-11 w-56 opacity-95" aria-hidden="true">
        <path d="M10 18 Q130 42 250 18" fill="none" stroke="#9AC162" strokeWidth="2.5" />
        {[35, 70, 105, 130, 155, 190, 225].map((x, i) => (
          <g key={x}>
            <circle
              cx={x}
              cy={22 + (i % 2) * 8}
              r={i === 3 ? 9 : 6.5}
              fill={i % 2 === 0 ? "#F4B41A" : "#E8741E"}
            />
            <circle cx={x} cy={22 + (i % 2) * 8} r="2.5" fill="#FFF8EC" />
          </g>
        ))}
      </svg>
    );
  }

  if (theme === "patola-magenta") {
    return (
      <svg viewBox="0 0 260 52" className="mx-auto h-10 w-56" aria-hidden="true">
        <path d="M20 26 H240" stroke="#45B7B8" strokeWidth="1.5" strokeDasharray="4 4" />
        <path
          d="M130 6 L154 26 L130 46 L106 26 Z"
          fill="#9E1349"
          stroke="#F6E39C"
          strokeWidth="2"
        />
        <path
          d="M130 14 L144 26 L130 38 L116 26 Z"
          fill="#0E6E6E"
          stroke="#F4B41A"
          strokeWidth="1.2"
        />
        <circle cx="66" cy="26" r="5" fill="#F4B41A" />
        <circle cx="194" cy="26" r="5" fill="#F4B41A" />
      </svg>
    );
  }

  if (theme === "peacock-morpankh") {
    return (
      <svg viewBox="0 0 260 58" className="mx-auto h-11 w-56" aria-hidden="true">
        {/* Twin Peacock Feathers flanking center lotus */}
        <path d="M112 36 Q84 18 52 24" fill="none" stroke="#D8A82E" strokeWidth="2" />
        <ellipse cx="48" cy="24" rx="11" ry="7" fill="#3E6B3C" stroke="#F5CD58" strokeWidth="1.2" />
        <circle cx="46" cy="24" r="3.5" fill="#0B5D63" />
        <path d="M148 36 Q176 18 208 24" fill="none" stroke="#D8A82E" strokeWidth="2" />
        <ellipse
          cx="212"
          cy="24"
          rx="11"
          ry="7"
          fill="#3E6B3C"
          stroke="#F5CD58"
          strokeWidth="1.2"
        />
        <circle cx="214" cy="24" r="3.5" fill="#0B5D63" />
        <path d="M130 10 C138 22 138 34 130 42 C122 34 122 22 130 10 Z" fill="#F5CD58" />
        <path
          d="M130 42 C116 36 112 24 118 16 C124 22 127 32 130 42 Z"
          fill="#7AE0D3"
          opacity="0.85"
        />
        <path
          d="M130 42 C144 36 148 24 142 16 C136 22 133 32 130 42 Z"
          fill="#7AE0D3"
          opacity="0.85"
        />
      </svg>
    );
  }

  if (theme === "bandhani-saffron") {
    return (
      <svg viewBox="0 0 260 54" className="mx-auto h-11 w-56" aria-hidden="true">
        <path
          d="M16 28 L56 12 L96 28 L130 8 L164 28 L204 12 L244 28"
          fill="none"
          stroke="#F4B41A"
          strokeWidth="1.6"
        />
        {[56, 130, 204].map((x, idx) => (
          <g key={x}>
            <circle
              cx={x}
              cy={idx === 1 ? 26 : 22}
              r={idx === 1 ? 10 : 7}
              fill="#FFF8EC"
              fillOpacity="0.88"
              stroke="#F4B41A"
              strokeWidth="2.2"
            />
            <circle cx={x} cy={idx === 1 ? 26 : 22} r="3" fill="#C84B12" />
          </g>
        ))}
      </svg>
    );
  }

  if (theme === "mogra-chandan") {
    return (
      <svg viewBox="0 0 260 50" className="mx-auto h-10 w-56" aria-hidden="true">
        <path d="M30 25 H106 M154 25 H230" stroke="#E6C79C" strokeWidth="1.2" />
        <circle cx="130" cy="25" r="14" fill="none" stroke="#C9A227" strokeWidth="1.5" />
        {[0, 60, 120, 180, 240, 300].map((deg) => (
          <circle
            key={deg}
            cx={130 + 7 * Math.cos((deg * Math.PI) / 180)}
            cy={25 + 7 * Math.sin((deg * Math.PI) / 180)}
            r="3.2"
            fill="#FFFDF7"
          />
        ))}
        <circle cx="130" cy="25" r="3" fill="#C9A227" />
      </svg>
    );
  }

  if (theme === "navratri-neela") {
    return (
      <svg viewBox="0 0 260 56" className="mx-auto h-11 w-56" aria-hidden="true">
        {/* Hanging Jhoomar Chandeliers & Crescent Moon */}
        <path d="M24 12 Q130 24 236 12" fill="none" stroke="#D9AC32" strokeWidth="1.4" />
        {[64, 130, 196].map((x, idx) => (
          <g key={x}>
            <line
              x1={x}
              y1="14"
              x2={x}
              y2={idx === 1 ? 28 : 24}
              stroke="#F6E39C"
              strokeWidth="1.3"
            />
            <polygon
              points={`${x},${idx === 1 ? 28 : 24} ${x + 8},${idx === 1 ? 38 : 33} ${x},${idx === 1 ? 48 : 41} ${x - 8},${idx === 1 ? 38 : 33}`}
              fill="#F6E39C"
              fillOpacity="0.9"
            />
          </g>
        ))}
      </svg>
    );
  }

  /* kumkum-royal default */
  return (
    <svg viewBox="0 0 260 52" className="mx-auto h-10 w-56" aria-hidden="true">
      <path
        d="M24 26 Q75 10 130 26 Q185 10 236 26"
        fill="none"
        stroke="#C9A227"
        strokeWidth="1.5"
      />
      <circle
        cx="130"
        cy="26"
        r="14"
        fill="none"
        stroke="#F3DE8A"
        strokeWidth="1.4"
        strokeDasharray="3 3"
      />
      <circle cx="130" cy="26" r="5" fill="#B3122B" stroke="#F3DE8A" strokeWidth="1.5" />
    </svg>
  );
}
