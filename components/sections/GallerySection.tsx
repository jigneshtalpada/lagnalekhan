"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { ChevronLeft, ChevronRight, Expand, Film, Pause, Play, X } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { cn, toGujaratiDigits } from "@/lib/utils";
import { GoldHeading } from "@/components/motifs/GoldHeading";

export function GallerySection({ wedding }: { wedding: WeddingConfig }) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [reelPlaying, setReelPlaying] = useState(false);
  const [reelFrame, setReelFrame] = useState(0);
  const reduceMotion = useReducedMotion();

  const items = wedding.gallery;

  // Interactive Motion Save-the-Date Reel loop
  useEffect(() => {
    if (!reelPlaying || items.length === 0) return;
    const timer = window.setInterval(() => {
      setReelFrame((prev) => (prev + 1) % items.length);
    }, 2600);
    return () => window.clearInterval(timer);
  }, [reelPlaying, items.length]);

  const scrollToSlide = (idx: number) => {
    const clamped = (idx + items.length) % items.length;
    setActiveIndex(clamped);
    const track = trackRef.current;
    if (!track) return;
    const child = track.children[clamped] as HTMLElement | undefined;
    child?.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  };

  const handleTrackScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const slideWidth = track.clientWidth * 0.86;
    if (slideWidth <= 0) return;
    const approx = Math.round(track.scrollLeft / slideWidth);
    const bounded = Math.max(0, Math.min(items.length - 1, approx));
    setActiveIndex(bounded);
  };

  const activeLightbox = lightboxIndex !== null ? items[lightboxIndex] : null;
  const currentReelSlide = items[reelFrame] ?? items[0];

  return (
    <section id="gallery" className="relative bg-[var(--theme-bg)] px-4 py-10">
      <GoldHeading
        title={UI_TEXT.gallery.sectionTitle}
        subtitle={UI_TEXT.gallery.sectionSubtitle}
      />

      {/* Interactive Instagram-Story Style Ken-Burns Motion Reel */}
      {wedding.videoReel && currentReelSlide && (
        <div className="mt-4 overflow-hidden rounded-2xl border border-[#C9A227]/70 bg-[#1B070C] text-[#FFF8EC] shadow-lg">
          <div className="relative aspect-[4/3] w-full overflow-hidden">
            <motion.div
              key={`${currentReelSlide.id}-${reelFrame}`}
              initial={reduceMotion ? false : { opacity: 0.72, scale: 1, x: 0 }}
              animate={
                reduceMotion
                  ? { opacity: 1 }
                  : {
                      opacity: 1,
                      scale: reelPlaying ? 1.11 : 1.03,
                      x: reelPlaying ? (reelFrame % 2 === 0 ? -8 : 8) : 0,
                    }
              }
              transition={{ duration: 2.7, ease: "easeOut" }}
              className="absolute inset-0"
            >
              <Image
                src={currentReelSlide.src}
                alt={currentReelSlide.alt}
                fill
                sizes="(max-width: 430px) 92vw, 390px"
                placeholder="blur"
                blurDataURL={currentReelSlide.blurDataURL}
                className="object-cover"
              />
            </motion.div>

            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-black/45" />

            {/* Tap Left / Right Story Navigation Zones */}
            {items.length > 1 && (
              <>
                <button
                  type="button"
                  aria-label="પાછલી સ્ટોરી જુઓ"
                  onClick={() => setReelFrame((p) => (p - 1 + items.length) % items.length)}
                  className="absolute inset-y-12 left-0 z-10 w-1/3 bg-transparent"
                />
                <button
                  type="button"
                  aria-label="આગલી સ્ટોરી જુઓ"
                  onClick={() => setReelFrame((p) => (p + 1) % items.length)}
                  className="absolute inset-y-12 right-0 z-10 w-1/3 bg-transparent"
                />
              </>
            )}

            {/* Segmented Story Progress Bars + Header */}
            <div className="pointer-events-none absolute inset-x-3 top-2.5 z-20 space-y-2">
              <div className="flex gap-1.5">
                {items.map((slide, idx) => {
                  const isDone = idx < reelFrame;
                  const isActive = idx === reelFrame;
                  return (
                    <div
                      key={slide.id}
                      className="h-1 flex-1 overflow-hidden rounded-full bg-white/25"
                    >
                      {isDone ? (
                        <div className="h-full w-full rounded-full bg-[#F4B41A]" />
                      ) : isActive ? (
                        <motion.div
                          key={`bar-${reelFrame}-${reelPlaying}`}
                          initial={{ width: reelPlaying ? "0%" : "45%" }}
                          animate={{ width: reelPlaying ? "100%" : "45%" }}
                          transition={{
                            duration: reelPlaying ? 2.6 : 0.25,
                            ease: "linear",
                          }}
                          className="h-full rounded-full bg-[#F6E39C]"
                        />
                      ) : null}
                    </div>
                  );
                })}
              </div>

              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1 rounded-full border border-[#F3DE8A]/45 bg-black/55 px-2.5 py-0.5 text-[10px] font-semibold text-[#F3DE8A] backdrop-blur-sm">
                  <Film className="h-3 w-3" />
                  <span>{currentReelSlide.tag || UI_TEXT.gallery.reelBadge}</span>
                </span>
                <span className="rounded-full bg-black/55 px-2.5 py-0.5 text-[10px] text-[#FFF8EC]">
                  {toGujaratiDigits(reelFrame + 1)}/{toGujaratiDigits(items.length)} •{" "}
                  {wedding.videoReel.durationLabel}
                </span>
              </div>
            </div>

            <div className="absolute inset-x-3 bottom-3 z-20 flex items-end justify-between gap-2">
              <div className="min-w-0">
                <p className="font-gu-serif text-sm font-bold text-[#F6E39C]">
                  {wedding.coupleDisplayTitle}
                </p>
                <p className="font-gu-body truncate text-[11px] text-[#FFF8EC]/90">
                  {reelPlaying ? currentReelSlide.caption : wedding.videoReel.subtitle}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setReelPlaying((p) => !p)}
                className="flex min-h-[44px] shrink-0 items-center gap-1.5 rounded-full border border-[#F5E29C]/75 bg-gradient-to-r from-[#B8860B] via-[#E5BE4B] to-[#C9A227] px-3.5 text-xs font-bold text-[#2A0810] shadow-md transition active:scale-95"
              >
                {reelPlaying ? (
                  <>
                    <Pause className="h-3.5 w-3.5" />
                    <span>{UI_TEXT.gallery.reelPause}</span>
                  </>
                ) : (
                  <>
                    <Play className="h-3.5 w-3.5 fill-current" />
                    <span>{UI_TEXT.gallery.reelPlay}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Photo Carousel */}
      <div className="relative mt-5">
        <div
          ref={trackRef}
          onScroll={handleTrackScroll}
          className="no-scrollbar flex snap-x snap-mandatory gap-3 overflow-x-auto pb-2"
        >
          {items.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group relative w-[86%] shrink-0 snap-center overflow-hidden rounded-2xl border border-[#C9A227]/60 bg-[#2A0810] text-left shadow-md transition active:scale-[0.98]"
            >
              <div className="relative aspect-[4/3] w-full overflow-hidden">
                <Image
                  src={item.src}
                  alt={item.alt}
                  fill
                  sizes="(max-width: 430px) 84vw, 350px"
                  placeholder="blur"
                  blurDataURL={item.blurDataURL}
                  loading="lazy"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-black/15" />

                <span className="absolute left-3 top-3 rounded-full border border-[#F3DE8A]/50 bg-black/45 px-2.5 py-1 text-[10px] font-semibold text-[#F3DE8A] backdrop-blur-sm">
                  {item.tag}
                </span>

                <span
                  className="absolute right-3 top-3 flex h-8 w-8 items-center justify-center rounded-full bg-black/45 text-[#FFF8EC] backdrop-blur-sm"
                  aria-hidden="true"
                >
                  <Expand className="h-3.5 w-3.5" />
                </span>

                <p className="font-gu-body absolute inset-x-3 bottom-2.5 text-xs text-[#FFF8EC]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>

        <div className="mt-3 flex items-center justify-between">
          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex - 1)}
            aria-label={UI_TEXT.gallery.prevPhoto}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-primary)] shadow-sm transition active:scale-95"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-1.5" role="tablist" aria-label="ફોટો સ્લાઇડ્સ">
            {items.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollToSlide(idx)}
                aria-label={`ફોટો ${toGujaratiDigits(idx + 1)}`}
                className="flex min-h-[44px] min-w-[28px] items-center justify-center"
              >
                <span
                  className={cn(
                    "h-2 rounded-full transition-all",
                    idx === activeIndex
                      ? "w-5 bg-[var(--theme-primary)]"
                      : "w-2 bg-[var(--theme-accent)]/45"
                  )}
                />
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => scrollToSlide(activeIndex + 1)}
            aria-label={UI_TEXT.gallery.nextPhoto}
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-primary)] shadow-sm transition active:scale-95"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </div>

        <p className="mt-1 text-center text-[11px] text-[var(--theme-text-muted)]">
          {UI_TEXT.gallery.tapToEnlarge}
        </p>
      </div>

      {activeLightbox && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activeLightbox.alt}
          onClick={() => setLightboxIndex(null)}
        >
          <div
            className="relative w-full max-w-[410px] overflow-hidden rounded-2xl border border-[#C9A227]/65 bg-[#1B050A] shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between border-b border-[#C9A227]/25 px-3 py-2">
              <span className="text-xs font-semibold text-[#F3DE8A]">{activeLightbox.tag}</span>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label={UI_TEXT.gallery.closeLightbox}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#FFF8EC] transition active:scale-90"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="relative aspect-[4/3] w-full bg-black">
              <Image
                src={activeLightbox.src}
                alt={activeLightbox.alt}
                fill
                sizes="410px"
                className="object-contain"
              />
            </div>

            <div className="flex items-center justify-between gap-2 px-3 py-3">
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex - 1 + items.length) % items.length)}
                aria-label={UI_TEXT.gallery.prevPhoto}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#C9A227]/40 text-[#F3DE8A]"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <p className="font-gu-body flex-1 text-center text-xs text-[#FFF8EC]">
                {activeLightbox.caption}
              </p>
              <button
                type="button"
                onClick={() => setLightboxIndex((lightboxIndex + 1) % items.length)}
                aria-label={UI_TEXT.gallery.nextPhoto}
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full border border-[#C9A227]/40 text-[#F3DE8A]"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
