import React from "react";
import { cn } from "@/lib/utils";

/**
 * Traditional Gujarati Aso Palav (Mango Leaf) & Galgota (Marigold) Toran garland.
 */
export function Toran({
  className,
  variant = "full",
}: {
  className?: string;
  variant?: "full" | "compact";
}) {
  const leafCount = variant === "full" ? 11 : 7;
  const width = 430;
  const step = width / (leafCount + 1);

  return (
    <div
      className={cn("pointer-events-none w-full select-none overflow-hidden", className)}
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 430 62"
        className="h-auto w-full drop-shadow-[0_2px_4px_rgba(45,10,17,0.18)]"
        preserveAspectRatio="xMidYMin meet"
      >
        <defs>
          <linearGradient id="toran-cord" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#8A6310" />
            <stop offset="50%" stopColor="#F6E39C" />
            <stop offset="100%" stopColor="#8A6310" />
          </linearGradient>
          <linearGradient id="mango-leaf" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#5E7E36" />
            <stop offset="100%" stopColor="#354C1B" />
          </linearGradient>
        </defs>

        {/* Braided Gold & Red Top Cord */}
        <path
          d="M 0 6 Q 107 14 215 8 Q 323 14 430 6"
          fill="none"
          stroke="url(#toran-cord)"
          strokeWidth="3.5"
        />
        <path
          d="M 0 6 Q 107 14 215 8 Q 323 14 430 6"
          fill="none"
          stroke="#B3122B"
          strokeWidth="1.4"
          strokeDasharray="5 5"
        />

        {/* Mango Leaves & Marigold Blossoms */}
        {Array.from({ length: leafCount }, (_, idx) => {
          const x = (idx + 1) * step;
          const isCenter = idx === Math.floor(leafCount / 2);
          const leafScale = isCenter ? 1.15 : 0.96;
          const yOffset = Math.sin(((idx + 1) / (leafCount + 1)) * Math.PI) * 3;
          const marigoldColor = idx % 2 === 0 ? "#F4B41A" : "#E8741E";

          return (
            <g key={idx} transform={`translate(${x}, ${7 + yOffset})`}>
              {/* Mango Leaf */}
              <path
                d={`M 0 3 C ${-7 * leafScale} 16 ${-6 * leafScale} 32 0 ${41 * leafScale} C ${6 * leafScale} 32 ${7 * leafScale} 16 0 3 Z`}
                fill="url(#mango-leaf)"
                stroke="#253812"
                strokeWidth="0.7"
              />
              {/* Leaf Midrib */}
              <line
                x1="0"
                y1="7"
                x2="0"
                y2={35 * leafScale}
                stroke="#92B263"
                strokeWidth="0.8"
                opacity="0.75"
              />
              {/* Marigold Flower at Top Joint */}
              <circle
                cx="0"
                cy="4"
                r="6.8"
                fill={marigoldColor}
                stroke="#FFF2C2"
                strokeWidth="0.8"
              />
              <circle cx="0" cy="4" r="2.7" fill="#B3122B" />
              {/* Tiny White Mogra Tip Drop */}
              <circle
                cx="0"
                cy={43 * leafScale}
                r="2.1"
                fill="#FFFDF7"
                stroke="#C9A227"
                strokeWidth="0.7"
              />
              {idx % 3 === 1 && (
                <>
                  <line
                    x1="0"
                    y1={45 * leafScale}
                    x2="0"
                    y2={50 * leafScale}
                    stroke="#C9A227"
                    strokeWidth="1"
                  />
                  <circle cx="0" cy={52 * leafScale} r="2.6" fill="#C9A227" />
                </>
              )}
            </g>
          );
        })}
      </svg>
    </div>
  );
}
