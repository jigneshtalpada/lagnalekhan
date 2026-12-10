"use client";

import React, { useEffect } from "react";
import { Smartphone, Sparkles } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { ThemeVariant } from "@/lib/types";
import { ThemeBackdropPattern } from "@/components/motifs/ThemeDecor";
import { useInvitation } from "./ScrollContext";

interface MobileFrameProps {
  children: React.ReactNode;
  overlay?: React.ReactNode;
  coupleTitle: string;
  subtitle?: string;
  themeLabel?: string;
  theme?: ThemeVariant;
}

const SECTION_IDS = ["hero", "couple", "events", "venue", "gallery", "rsvp", "family"] as const;

export function MobileFrame({
  children,
  overlay,
  coupleTitle,
  subtitle,
  themeLabel,
  theme = "kumkum-royal",
}: MobileFrameProps) {
  const { scrollContainerRef, setActiveSection, fontScale } = useInvitation();

  // Zero-layout-thrash IntersectionObserver for active section tracking
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting && entry.target.id) {
            setActiveSection(entry.target.id);
          }
        }
      },
      {
        root: container,
        rootMargin: "-25% 0px -55% 0px",
        threshold: 0,
      }
    );

    for (const id of SECTION_IDS) {
      const el = container.querySelector<HTMLElement>(`#${id}`);
      if (el) observer.observe(el);
    }

    return () => observer.disconnect();
  }, [scrollContainerRef, setActiveSection]);

  // Buttery-smooth inertial wheel interpolation for desktop mouse-wheel scrolling
  useEffect(() => {
    const container = scrollContainerRef.current;
    if (!container) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let targetY = container.scrollTop;
    let currentY = container.scrollTop;
    let rafId: number | null = null;
    let isAnimating = false;

    const step = () => {
      const diff = targetY - currentY;
      if (Math.abs(diff) < 0.6) {
        container.scrollTop = targetY;
        isAnimating = false;
        rafId = null;
        return;
      }
      currentY += diff * 0.16;
      container.scrollTop = currentY;
      rafId = requestAnimationFrame(step);
    };

    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || e.metaKey) return;
      // Only handle vertical wheel events; preserve horizontal gallery track scrolling
      if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) return;

      const elTarget = e.target as HTMLElement | null;
      if (elTarget?.closest("textarea, select, iframe")) return;

      const deltaPx =
        e.deltaMode === 1
          ? e.deltaY * 34
          : e.deltaMode === 2
            ? e.deltaY * container.clientHeight
            : e.deltaY;

      e.preventDefault();

      if (!isAnimating) {
        currentY = container.scrollTop;
        targetY = currentY;
      }

      const maxScroll = container.scrollHeight - container.clientHeight;
      targetY = Math.max(0, Math.min(maxScroll, targetY + deltaPx * 1.05));

      if (!isAnimating) {
        isAnimating = true;
        rafId = requestAnimationFrame(step);
      }
    };

    const onTouchStart = () => {
      // Immediately hand control back to native 120Hz touch momentum
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      isAnimating = false;
      targetY = container.scrollTop;
      currentY = container.scrollTop;
    };

    container.addEventListener("wheel", onWheel, { passive: false });
    container.addEventListener("touchstart", onTouchStart, { passive: true });

    return () => {
      container.removeEventListener("wheel", onWheel);
      container.removeEventListener("touchstart", onTouchStart);
      if (rafId !== null) cancelAnimationFrame(rafId);
    };
  }, [scrollContainerRef]);

  return (
    <div
      data-theme={theme}
      className="relative flex h-dvh w-screen items-center justify-center overflow-hidden bg-gradient-to-br from-[var(--theme-backdrop-from)] via-[var(--theme-backdrop-via)] to-[var(--theme-backdrop-to)] transition-colors duration-500"
    >
      {/* Theme-Unique Desktop Backdrop Pattern */}
      <ThemeBackdropPattern theme={theme} className="hidden min-[480px]:block" />

      <div
        className="pointer-events-none hidden min-[480px]:block absolute -left-24 top-1/4 h-96 w-96 rounded-full bg-[var(--theme-accent)]/15 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none hidden min-[480px]:block absolute -right-24 bottom-1/4 h-96 w-96 rounded-full bg-[var(--theme-secondary)]/15 blur-3xl"
        aria-hidden="true"
      />

      {/* Left Decorative Desktop Panel */}
      <aside
        className="relative z-10 hidden flex-1 flex-col items-end justify-center pr-10 text-right lg:flex"
        aria-label="શુભ વિવાહ પરિચય"
      >
        <div className="max-w-xs space-y-3">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#F3DE8A]/35 bg-black/25 px-3.5 py-1.5 text-xs tracking-wider text-[#F3DE8A] backdrop-blur-sm">
            <Sparkles className="h-3.5 w-3.5 text-[#F4B41A]" />
            <span>{themeLabel ? `${themeLabel} થીમ` : UI_TEXT.brandTagline}</span>
          </div>
          <h2 className="font-gu-display text-gold-gradient-light animate-gold-shimmer text-3xl xl:text-4xl">
            {coupleTitle}
          </h2>
          {subtitle && <p className="font-gu-body text-sm text-[#FFF8EC]/85">{subtitle}</p>}
        </div>
      </aside>

      {/* Center 430px Mobile Screen Container */}
      <div
        data-font-scale={fontScale}
        className="relative z-20 flex h-dvh w-full max-w-[430px] flex-col overflow-hidden bg-[var(--theme-bg)] text-[var(--theme-text)] min-[480px]:rounded-[30px] min-[480px]:shadow-[var(--theme-shadow)] min-[480px]:ring-1 min-[480px]:ring-[#C9A227]/55"
        role="region"
        aria-label={coupleTitle}
      >
        {/* Smooth Native-Momentum + Wheel-Lerped Scroll Viewport (No jerky scroll-snap) */}
        <div
          ref={scrollContainerRef}
          className="mobile-scroll-container relative h-full w-full overflow-x-hidden overflow-y-auto overscroll-y-contain"
        >
          {children}
        </div>

        {overlay}
      </div>

      {/* Right Decorative Desktop Panel */}
      <aside
        className="relative z-10 hidden flex-1 flex-col items-start justify-center pl-10 text-left lg:flex"
        aria-label="મોબાઇલ વ્યૂ સૂચના"
      >
        <div className="max-w-xs space-y-3">
          <div className="inline-flex items-center gap-2.5 rounded-2xl border border-[#F3DE8A]/25 bg-black/25 px-4 py-2.5 text-[#FFF8EC] backdrop-blur-md">
            <Smartphone className="h-4 w-4 shrink-0 text-[#F4B41A]" />
            <div>
              <p className="font-gu-serif text-xs font-semibold tracking-wide text-[#F3DE8A]">
                {UI_TEXT.bestViewedOnMobile}
              </p>
              <p className="font-gu-body text-xs text-[#FFF8EC]/75">{UI_TEXT.bestViewedSubtitle}</p>
            </div>
          </div>
          <p className="font-gu-serif text-xs tracking-wider text-[#F3DE8A]/80">
            lagnalekhan.in • {UI_TEXT.brandName}
          </p>
        </div>
      </aside>

      {/* Medium Viewport Mobile Notice Pill */}
      <div className="pointer-events-none fixed bottom-3 right-3 z-30 hidden items-center gap-1.5 rounded-full border border-[#F3DE8A]/30 bg-black/45 px-3 py-1 text-[11px] text-[#F3DE8A] backdrop-blur-md min-[480px]:flex lg:hidden">
        <Smartphone className="h-3.5 w-3.5 text-[#F4B41A]" />
        <span>{UI_TEXT.bestViewedOnMobile}</span>
      </div>
    </div>
  );
}
