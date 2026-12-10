"use client";

import React from "react";
import Link from "next/link";
import { ClipboardList, Home, Music, Pause, Share2 } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useInvitation } from "./ScrollContext";

interface PersistentControlsProps {
  coupleTitle: string;
  slug?: string;
  musicLabel?: string;
  showMusic?: boolean;
  showNavDots?: boolean;
  showBackHome?: boolean;
  showAdminShortcut?: boolean;
}

const NAV_ITEMS = [
  { id: "hero", labelKey: "hero" },
  { id: "couple", labelKey: "couple" },
  { id: "events", labelKey: "events" },
  { id: "venue", labelKey: "venue" },
  { id: "gallery", labelKey: "gallery" },
  { id: "rsvp", labelKey: "rsvp" },
  { id: "family", labelKey: "family" },
] as const;

export function PersistentControls({
  coupleTitle,
  slug,
  musicLabel = "સંગીત",
  showMusic = true,
  showNavDots = true,
  showBackHome = true,
  showAdminShortcut = false,
}: PersistentControlsProps) {
  const {
    musicPlaying,
    toggleMusic,
    activeSection,
    scrollToSection,
    gateOpen,
    guestName,
    fontScale,
    toggleFontScale,
  } = useInvitation();

  const handleShareWhatsApp = () => {
    const baseUrl =
      typeof window !== "undefined"
        ? window.location.origin
        : (process.env.NEXT_PUBLIC_SITE_URL ?? "https://lagnalekhan.in");
    const inviteUrl = slug
      ? `${baseUrl}/${slug}${guestName ? `?guest=${encodeURIComponent(guestName)}` : ""}`
      : baseUrl;
    const msg = `${UI_TEXT.controls.whatsappInvitePrefix}\n\n✨ ${coupleTitle} ✨\n${inviteUrl}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <>
      {/* Top Floating Bar inside 430px MobileFrame */}
      <div className="pointer-events-none absolute inset-x-0 top-0 z-30 flex items-center justify-between gap-2 px-3 pt-[max(0.65rem,env(safe-area-inset-top))]">
        {showBackHome && slug && gateOpen ? (
          <Link
            href="/"
            aria-label="બધા ડેમો જોવા મુખ્ય પૃષ્ઠ પર જાઓ"
            className="pointer-events-auto flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F3DE8A]/55 bg-black/55 px-3 text-xs font-semibold text-[#F3DE8A] shadow-md backdrop-blur-md transition active:scale-95"
          >
            <Home className="h-3.5 w-3.5 text-[#F4B41A]" />
            <span>બધા ડેમો</span>
          </Link>
        ) : showAdminShortcut ? (
          <Link
            href="/admin"
            aria-label="યજમાન હાજરી ડેશબોર્ડ ખોલો"
            className="pointer-events-auto flex min-h-[44px] items-center gap-1.5 rounded-full border border-[#F3DE8A]/55 bg-black/55 px-3 text-xs font-semibold text-[#F3DE8A] shadow-md backdrop-blur-md transition active:scale-95"
          >
            <ClipboardList className="h-3.5 w-3.5 text-[#F4B41A]" />
            <span>યજમાન Admin</span>
          </Link>
        ) : (
          <div />
        )}

        <div className="pointer-events-auto flex items-center gap-1.5">
          {/* Elders Large-Text Accessibility Button (અ+) */}
          {gateOpen && (
            <button
              type="button"
              onClick={toggleFontScale}
              aria-pressed={fontScale === "large"}
              aria-label={
                fontScale === "large" ? UI_TEXT.controls.fontLargeOn : UI_TEXT.controls.fontLargeOff
              }
              title={
                fontScale === "large" ? UI_TEXT.controls.fontLargeOn : UI_TEXT.controls.fontLargeOff
              }
              className={cn(
                "flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border px-2.5 text-xs font-bold shadow-md backdrop-blur-md transition active:scale-95",
                fontScale === "large"
                  ? "border-[#F4B41A] bg-[#C9A227] text-[#2A0810]"
                  : "border-[#F3DE8A]/55 bg-black/55 text-[#F3DE8A]"
              )}
            >
              અ+
            </button>
          )}

          {showMusic && gateOpen && (
            <button
              type="button"
              data-music-control="true"
              onClick={toggleMusic}
              aria-label={musicPlaying ? UI_TEXT.controls.pauseMusic : UI_TEXT.controls.playMusic}
              className="flex min-h-[44px] min-w-[44px] items-center gap-2 rounded-full border border-[#F3DE8A]/60 bg-black/60 px-3 text-xs font-medium text-[#FFF8EC] shadow-md backdrop-blur-md transition active:scale-95"
            >
              {musicPlaying ? (
                <>
                  <Pause className="h-4 w-4 text-[#F4B41A]" />
                  <span className="flex items-end gap-[2px]" aria-hidden="true">
                    <span className="h-2.5 w-[2px] animate-pulse rounded-full bg-[#F4B41A]" />
                    <span className="h-3.5 w-[2px] animate-pulse rounded-full bg-[#F3DE8A]" />
                    <span className="h-2 w-[2px] animate-pulse rounded-full bg-[#F4B41A]" />
                  </span>
                </>
              ) : (
                <>
                  <Music className="h-4 w-4 shrink-0 text-[#F3DE8A]" />
                  <span className="max-w-[116px] truncate text-[11px] font-semibold text-[#F3DE8A]">
                    {musicLabel}
                  </span>
                </>
              )}
            </button>
          )}
        </div>
      </div>

      {/* Bottom Floating Navigation & WhatsApp Share */}
      {gateOpen && (
        <nav
          aria-label="આમંત્રણ ઝડપી નેવિગેશન"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-30 flex items-center justify-between gap-2 px-3 pb-[max(0.65rem,env(safe-area-inset-bottom))]"
        >
          {showNavDots ? (
            <div className="pointer-events-auto flex min-h-[44px] items-center gap-1 rounded-full border border-[#C9A227]/45 bg-black/75 px-2.5 shadow-lg backdrop-blur-md">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;
                const label = UI_TEXT.controls.navSections[item.labelKey];
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-label={label}
                    aria-current={isActive ? "true" : undefined}
                    className={cn(
                      "flex min-h-[44px] min-w-[26px] items-center justify-center rounded-full px-1 transition-all active:scale-90",
                      isActive
                        ? "bg-[#C9A227] px-2.5 text-[11px] font-semibold text-[#2A0810]"
                        : "text-[#F3DE8A]/75"
                    )}
                  >
                    {isActive ? (
                      <span className="whitespace-nowrap">{label}</span>
                    ) : (
                      <span className="h-2 w-2 rounded-full bg-[#F3DE8A]/55" />
                    )}
                  </button>
                );
              })}
            </div>
          ) : (
            <div />
          )}

          <button
            type="button"
            onClick={handleShareWhatsApp}
            aria-label={UI_TEXT.controls.shareWhatsapp}
            className="pointer-events-auto flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[#F3DE8A]/55 bg-[#1B6B3A] px-3.5 text-xs font-semibold text-white shadow-lg transition active:scale-95"
          >
            <Share2 className="h-3.5 w-3.5" />
            <span className="hidden min-[375px]:inline">{UI_TEXT.controls.shareShort}</span>
          </button>
        </nav>
      )}
    </>
  );
}
