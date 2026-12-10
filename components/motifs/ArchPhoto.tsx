"use client";

import React from "react";
import Image from "next/image";
import { useInvitation } from "@/components/frame/ScrollContext";
import type { PhotoAsset, ThemeVariant } from "@/lib/types";
import { cn } from "@/lib/utils";

interface ArchPhotoProps {
  photo: PhotoAsset;
  alt: string;
  className?: string;
  priority?: boolean;
}

const ARCH_STYLES: Record<
  ThemeVariant,
  { borderRadius: string; clipPath?: string; outerBorder: string; innerBorder: string }
> = {
  "kumkum-royal": {
    borderRadius: "50% 50% 14px 14px / 34% 34% 14px 14px",
    outerBorder: "2.5px solid #C9A227",
    innerBorder: "rgba(245, 226, 156, 0.55)",
  },
  "haldi-mehndi": {
    borderRadius: "48% 48% 36% 36% / 40% 40% 24% 24%",
    outerBorder: "2.5px solid #4F6B2C",
    innerBorder: "rgba(244, 180, 26, 0.7)",
  },
  "patola-magenta": {
    borderRadius: "18px",
    clipPath: "polygon(16% 0%, 84% 0%, 100% 16%, 100% 84%, 84% 100%, 16% 100%, 0% 84%, 0% 16%)",
    outerBorder: "3px solid #D4A024",
    innerBorder: "rgba(14, 110, 110, 0.75)",
  },
  "peacock-morpankh": {
    borderRadius: "50% 50% 18px 18px / 44% 44% 14px 14px",
    outerBorder: "2.5px solid #D8A82E",
    innerBorder: "rgba(122, 224, 211, 0.55)",
  },
  "bandhani-saffron": {
    borderRadius: "50% 50% 10px 10px / 50% 50% 10px 10px",
    outerBorder: "3px dashed #F4B41A",
    innerBorder: "rgba(255, 248, 236, 0.7)",
  },
  "mogra-chandan": {
    borderRadius: "999px 999px 10px 10px",
    outerBorder: "2px solid #8B5E34",
    innerBorder: "rgba(201, 162, 39, 0.65)",
  },
  "navratri-neela": {
    borderRadius: "42% 42% 16px 16px / 30% 30% 16px 16px",
    outerBorder: "2.5px solid #D9AC32",
    innerBorder: "rgba(246, 227, 156, 0.65)",
  },
};

/**
 * Theme-unique Mehrab / Jharokha / Octagon / Dome portrait frame.
 */
export function ArchPhoto({ photo, alt, className, priority = false }: ArchPhotoProps) {
  const { theme } = useInvitation();
  const style = ARCH_STYLES[theme];

  return (
    <div className={cn("relative mx-auto aspect-[3/4] w-full max-w-[168px]", className)}>
      <div
        className="relative h-full w-full overflow-hidden shadow-[0_10px_28px_rgba(35,10,15,0.22)]"
        style={{
          borderRadius: style.borderRadius,
          clipPath: style.clipPath,
          border: style.outerBorder,
          backgroundColor: "var(--theme-primary-deep)",
        }}
      >
        <Image
          src={photo.src}
          alt={alt}
          fill
          sizes="(max-width: 430px) 44vw, 180px"
          placeholder="blur"
          blurDataURL={photo.blurDataURL}
          priority={priority}
          className="object-cover"
        />
        <div
          className="pointer-events-none absolute inset-[4px]"
          style={{
            borderRadius: style.borderRadius,
            border: `1px solid ${style.innerBorder}`,
          }}
          aria-hidden="true"
        />
      </div>

      {/* Unique Apex Crest per Theme */}
      {theme === "peacock-morpankh" ? (
        <div
          className="pointer-events-none absolute -top-2.5 left-1/2 flex h-5 w-5 -translate-x-1/2 items-center justify-center rounded-full border border-[#F5CD58] bg-[#0B5D63] shadow-sm"
          aria-hidden="true"
        >
          <span className="h-2 w-2 rounded-full bg-[#F5CD58]" />
        </div>
      ) : theme === "haldi-mehndi" ? (
        <div
          className="pointer-events-none absolute -top-2 left-1/2 h-4 w-4 -translate-x-1/2 rounded-full border-2 border-[#FFF8EC] bg-[#F4B41A] shadow-sm"
          aria-hidden="true"
        />
      ) : theme === "navratri-neela" ? (
        <div
          className="pointer-events-none absolute -top-2.5 left-1/2 -translate-x-1/2 text-sm text-[#D9AC32]"
          aria-hidden="true"
        >
          ✦
        </div>
      ) : (
        <div
          className="pointer-events-none absolute -top-2 left-1/2 h-3.5 w-3.5 -translate-x-1/2 rotate-45 border border-[#FFF8EC] bg-[var(--theme-accent)] shadow-sm"
          aria-hidden="true"
        />
      )}
    </div>
  );
}
