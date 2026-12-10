"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ClipboardList,
  Heart,
  MessageCircle,
  Music,
  Pause,
  Sparkles,
  Wand2,
} from "lucide-react";
import { GUJARATI_THEMES, UI_TEXT } from "@/data/i18n";
import { HOME_AUDIO_TRACK } from "@/lib/audio";
import type { ThemeVariant, WeddingConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { MobileFrame } from "@/components/frame/MobileFrame";
import { PersistentControls } from "@/components/frame/PersistentControls";
import { InvitationProvider, useInvitation } from "@/components/frame/ScrollContext";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { PatolaBorder } from "@/components/motifs/Patterns";
import { Petals } from "@/components/motifs/Petals";
import { GaneshMotif, KalashMotif, OmIcon } from "@/components/motifs/SacredSymbols";
import { ThemeBackdropPattern, ThemeHeroCrown } from "@/components/motifs/ThemeDecor";
import { Toran } from "@/components/motifs/Toran";

interface LandingViewProps {
  weddings: WeddingConfig[];
}

function LandingInner({
  weddings,
  previewTheme,
  setPreviewTheme,
}: {
  weddings: WeddingConfig[];
  previewTheme: ThemeVariant;
  setPreviewTheme: (t: ThemeVariant) => void;
}) {
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const { musicPlaying, toggleMusic, startMusic } = useInvitation();
  const whatsappContactNumber = weddings[0]?.whatsappNumber ?? DEFAULT_WHATSAPP_NUMBER;
  const orderHref = buildWhatsAppUrl(UI_TEXT.landing.whatsappOrderMessage, whatsappContactNumber);
  const activeThemeMeta = GUJARATI_THEMES.find((t) => t.id === previewTheme) ?? GUJARATI_THEMES[0];

  // Auto-start Home Page "Laganiya Levaya" song cleanly once on first non-link interaction
  useEffect(() => {
    let handled = false;
    const cleanup = () => {
      window.removeEventListener("pointerdown", onFirstGesture);
    };
    const onFirstGesture = (ev: Event) => {
      if (handled) return;
      const target = ev.target as HTMLElement | null;
      if (target?.closest("a")) return;
      handled = true;
      cleanup();
      if (target?.closest("[data-music-control]")) return;
      startMusic();
    };
    window.addEventListener("pointerdown", onFirstGesture, { passive: true });
    return cleanup;
  }, [startMusic]);

  return (
    <main className="relative">
      {/* Hero Banner */}
      <section className="relative flex min-h-[88dvh] flex-col justify-between overflow-hidden bg-gradient-to-b from-[var(--theme-primary-deep)] via-[var(--theme-hero-mid)] to-[var(--theme-primary-deep)] pb-12 text-[#FFF8EC] transition-colors duration-500">
        <ThemeBackdropPattern theme={previewTheme} className="opacity-30" />
        <Petals />

        <div className="relative z-10 pt-11">
          <Toran />
        </div>

        <div className="relative z-10 mx-auto flex w-full max-w-[360px] flex-1 flex-col items-center justify-center px-5 py-4 text-center">
          <ThemeHeroCrown theme={previewTheme} />
          <GaneshMotif className="mt-1 h-14 w-14" />
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#F3DE8A]/45 bg-black/25 px-3 py-1 text-[11px] font-semibold text-[#F3DE8A]">
            <Sparkles className="h-3 w-3 text-[#F4B41A]" />
            <span>{UI_TEXT.landing.badge}</span>
          </span>

          <h1 className="font-gu-display text-gold-gradient-light animate-gold-shimmer mt-3 text-3xl">
            {UI_TEXT.landing.heroTitle}
          </h1>

          <p className="font-gu-body mt-2 text-xs text-[#FFF8EC]/85">
            {UI_TEXT.landing.heroSubtitle}
          </p>

          <button
            type="button"
            data-music-control="true"
            onClick={toggleMusic}
            className="mt-2.5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[#F3DE8A]/50 bg-black/30 px-4 text-[11px] font-semibold text-[#F6E39C] backdrop-blur-sm transition active:scale-95"
          >
            {musicPlaying ? (
              <>
                <Pause className="h-3.5 w-3.5 text-[#F4B41A]" />
                <span>♪ {HOME_AUDIO_TRACK.title} ચાલુ છે</span>
              </>
            ) : (
              <>
                <Music className="h-3.5 w-3.5 text-[#F4B41A]" />
                <span>♪ {HOME_AUDIO_TRACK.title} વગાડો</span>
              </>
            )}
          </button>

          <PatolaBorder className="my-4 opacity-85" />

          {/* 7 Themes Swatches */}
          <p className="font-gu-serif text-xs font-semibold text-[#F3DE8A]">
            {UI_TEXT.landing.themeSelectorTitle}{" "}
            <span className="text-white">{activeThemeMeta.label}</span>
          </p>
          <p className="font-gu-body mb-2.5 text-[11px] text-[#FFF8EC]/80">
            {activeThemeMeta.tagline}
          </p>

          <div className="flex w-full flex-wrap items-center justify-center gap-2">
            {GUJARATI_THEMES.map((themeItem) => {
              const selected = previewTheme === themeItem.id;
              return (
                <button
                  key={themeItem.id}
                  type="button"
                  onClick={() => setPreviewTheme(themeItem.id)}
                  className={cn(
                    "flex min-h-[44px] items-center gap-1.5 rounded-full border px-3 py-1 text-[11px] font-semibold transition active:scale-95",
                    selected
                      ? "border-[#F3DE8A] bg-black/50 text-[#FFF8EC] ring-1 ring-[#F4B41A]"
                      : "border-white/25 bg-black/20 text-[#FFF8EC]/80"
                  )}
                >
                  <span
                    className="h-3.5 w-3.5 shrink-0 rounded-full border border-white/70"
                    style={{
                      background: `linear-gradient(135deg, ${themeItem.swatchPrimary} 55%, ${themeItem.swatchAccent} 55%)`,
                    }}
                    aria-hidden="true"
                  />
                  <span>{themeItem.label}</span>
                </button>
              );
            })}
          </div>

          <div className="mt-5 flex w-full flex-col gap-2.5">
            <a
              href={orderHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#F5E29C]/75 bg-gradient-to-r from-[#B8860B] via-[#E5BE4B] to-[#C9A227] px-5 text-xs font-bold text-[#2A0810] shadow-lg transition active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{UI_TEXT.landing.primaryCta}</span>
            </a>

            <div className="grid grid-cols-2 gap-2">
              <Link
                href="/create"
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#F3DE8A]/55 bg-black/35 px-3 text-xs font-semibold text-[#F6E39C] backdrop-blur-sm transition active:scale-95"
              >
                <Wand2 className="h-3.5 w-3.5 shrink-0 text-[#F4B41A]" />
                <span>લાઇવ બિલ્ડર</span>
              </Link>

              <Link
                href="/admin"
                className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-full border border-[#F3DE8A]/55 bg-black/35 px-3 text-xs font-semibold text-[#F6E39C] backdrop-blur-sm transition active:scale-95"
              >
                <ClipboardList className="h-3.5 w-3.5 shrink-0 text-[#F4B41A]" />
                <span>યજમાન Admin</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 7 Live Demo Invitations */}
      <section className="bg-[var(--theme-bg)] px-4 py-10">
        <GoldHeading
          title={UI_TEXT.landing.samplesHeading}
          subtitle={UI_TEXT.landing.samplesSubheading}
        />

        <div className="mt-5 space-y-4">
          {weddings.map((w) => {
            const themeMeta = GUJARATI_THEMES.find((t) => t.id === w.theme);
            return (
              <div key={w.slug} data-theme={w.theme}>
                <OrnateCard withWatermark themeOverride={w.theme}>
                  <div className="flex items-center justify-between gap-2">
                    <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--theme-accent)]/45 bg-[var(--theme-bg-alt)] px-2.5 py-1 text-[10px] font-bold text-[var(--theme-primary-deep)]">
                      {themeMeta && (
                        <span
                          className="h-2.5 w-2.5 rounded-full"
                          style={{ backgroundColor: themeMeta.swatchPrimary }}
                          aria-hidden="true"
                        />
                      )}
                      <span>{w.themeLabel} થીમ</span>
                    </span>
                    <span className="text-[11px] font-medium text-[var(--theme-text-muted)]">
                      {w.weddingCityDisplay}
                    </span>
                  </div>

                  <div className="mt-3 flex items-center gap-3">
                    <div className="relative h-20 w-16 shrink-0 overflow-hidden rounded-xl border border-[var(--theme-accent)]/70">
                      <Image
                        src={w.bride.photo.src}
                        alt={w.coupleDisplayTitle}
                        fill
                        sizes="64px"
                        placeholder="blur"
                        blurDataURL={w.bride.photo.blurDataURL}
                        className="object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <h3 className="font-gu-display text-gold-gradient text-xl">
                        {w.coupleDisplayTitle}
                      </h3>
                      <p className="font-gu-body text-xs text-[var(--theme-text-muted)]">
                        {w.weddingDateDisplay}
                      </p>
                      <p className="font-gu-body mt-0.5 text-[11px] text-[var(--theme-primary)]">
                        {w.themeDescription}
                      </p>
                      <p className="font-gu-body mt-1 inline-flex items-center gap-1 rounded-full bg-[var(--theme-bg-alt)] px-2 py-0.5 text-[10px] font-medium text-[var(--theme-primary-deep)]">
                        <Music className="h-3 w-3 shrink-0 text-[var(--theme-primary)]" />
                        <span>{w.musicTitle}</span>
                      </p>
                    </div>
                  </div>

                  <Link
                    href={`/${w.slug}`}
                    className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--theme-primary)] px-4 text-xs font-semibold text-[#FFF8EC] shadow-sm transition active:scale-[0.98]"
                  >
                    <span>{UI_TEXT.landing.openDemoCta}</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </OrnateCard>
              </div>
            );
          })}
        </div>
      </section>

      {/* Signature Features */}
      <section className="bg-[var(--theme-bg-alt)]/60 px-4 py-10">
        <GoldHeading title={UI_TEXT.landing.featuresHeading} />

        <div className="mt-4 space-y-3">
          {UI_TEXT.landing.features.map((feat, idx) => (
            <div
              key={idx}
              className="flex items-start gap-3 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 shadow-sm"
            >
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-[var(--theme-primary)]" />
              <div>
                <h3 className="font-gu-serif text-sm font-bold text-[var(--theme-primary-deep)]">
                  {feat.title}
                </h3>
                <p className="font-gu-body mt-0.5 text-xs text-[var(--theme-text-muted)]">
                  {feat.desc}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Packages / Pricing Section */}
      <section className="bg-[var(--theme-bg)] px-4 py-10">
        <GoldHeading
          title={UI_TEXT.landing.pricingHeading}
          subtitle={UI_TEXT.landing.pricingSubheading}
        />

        <div className="mt-5 space-y-4">
          {UI_TEXT.landing.packages.map((pkg) => {
            const pkgOrderHref = buildWhatsAppUrl(
              `નમસ્તે LagnaLekhan.in! અમને "${pkg.name} (${pkg.price})" પેકેજમાં ગુજરાતી ડિજિટલ કંકોત્રી બનાવવી છે.`,
              whatsappContactNumber
            );
            return (
              <OrnateCard
                key={pkg.name}
                variant={pkg.highlighted ? "deep" : "ivory"}
                className="p-5"
              >
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <span
                      className={cn(
                        "inline-block rounded-full px-2.5 py-0.5 text-[10px] font-bold",
                        pkg.highlighted
                          ? "bg-[#F4B41A] text-[#2A0810]"
                          : "bg-[var(--theme-bg-alt)] text-[var(--theme-primary)]"
                      )}
                    >
                      {pkg.badge}
                    </span>
                    <h3
                      className={cn(
                        "font-gu-serif mt-1.5 text-lg font-bold",
                        pkg.highlighted ? "text-[#F6E39C]" : "text-[var(--theme-primary-deep)]"
                      )}
                    >
                      {pkg.name}
                    </h3>
                  </div>
                  <p
                    className={cn(
                      "font-gu-display text-2xl",
                      pkg.highlighted ? "text-gold-gradient-light" : "text-gold-gradient"
                    )}
                  >
                    {pkg.price}
                  </p>
                </div>

                <ul className="mt-3 space-y-2 text-xs">
                  {pkg.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Check
                        className={cn(
                          "mt-0.5 h-3.5 w-3.5 shrink-0",
                          pkg.highlighted ? "text-[#F4B41A]" : "text-[#4F6B2C]"
                        )}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>

                <a
                  href={pkgOrderHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={cn(
                    "mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl px-4 text-xs font-bold transition active:scale-95",
                    pkg.highlighted
                      ? "bg-[#F4B41A] text-[#2A0810]"
                      : "bg-[var(--theme-primary)] text-[#FFF8EC]"
                  )}
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{pkg.name} પસંદ કરો</span>
                </a>
              </OrnateCard>
            );
          })}
        </div>
      </section>

      {/* 3-Step Ordering Process */}
      <section className="bg-[var(--theme-bg-alt)]/55 px-4 py-10">
        <GoldHeading title={UI_TEXT.landing.processHeading} />

        <div className="mt-4 space-y-3">
          {UI_TEXT.landing.steps.map((step, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4"
            >
              <h3 className="font-gu-serif text-sm font-bold text-[var(--theme-primary)]">
                {step.title}
              </h3>
              <p className="font-gu-body mt-1 text-xs text-[var(--theme-text)]">{step.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="bg-[var(--theme-bg)] px-4 py-10">
        <GoldHeading title={UI_TEXT.landing.faqHeading} />

        <div className="mt-4 space-y-2.5">
          {UI_TEXT.landing.faqs.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div
                key={idx}
                className="overflow-hidden rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]"
              >
                <button
                  type="button"
                  aria-expanded={isOpen}
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  className="flex min-h-[48px] w-full items-center justify-between gap-2 px-4 py-3 text-left text-xs font-bold text-[var(--theme-primary-deep)]"
                >
                  <span className="font-gu-serif">{item.q}</span>
                  <ChevronDown
                    className={cn(
                      "h-4 w-4 shrink-0 text-[var(--theme-primary)] transition-transform",
                      isOpen && "rotate-180"
                    )}
                  />
                </button>
                {isOpen && (
                  <p className="font-gu-body border-t border-[var(--theme-border)]/50 px-4 py-3 text-xs text-[var(--theme-text-muted)]">
                    {item.a}
                  </p>
                )}
              </div>
            );
          })}
        </div>

        <div className="mt-6 flex flex-col gap-2.5">
          <Link
            href="/admin"
            className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 text-xs font-semibold text-[var(--theme-primary-deep)] transition active:scale-95"
          >
            <ClipboardList className="h-4 w-4 text-[var(--theme-primary)]" />
            <span>{UI_TEXT.landing.adminCta}</span>
          </Link>
        </div>
      </section>

      {/* Final WhatsApp CTA & Brand Footer */}
      <footer className="relative overflow-hidden bg-gradient-to-b from-[var(--theme-primary-deep)] to-[var(--theme-footer-end)] px-5 pb-14 pt-6 text-center text-[#FFF8EC]">
        <ThemeBackdropPattern theme={previewTheme} className="opacity-20" />
        <div className="relative z-10">
          <div className="flex items-center justify-center gap-3">
            <KalashMotif className="h-9 w-8" />
            <OmIcon className="h-9 w-9 text-[#F3DE8A]" />
            <KalashMotif className="h-9 w-8" />
          </div>
          <h2 className="font-gu-display text-gold-gradient-light mt-3 text-xl">
            {UI_TEXT.landing.finalCtaTitle}
          </h2>
          <p className="font-gu-body mt-1.5 text-xs text-[#FFF8EC]/80">
            {UI_TEXT.landing.finalCtaDesc}
          </p>

          <a
            href={orderHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full border border-[#F3DE8A]/60 bg-[#1B6B3A] px-5 text-xs font-bold text-white shadow-lg transition active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{UI_TEXT.landing.primaryCta}</span>
          </a>

          <p className="mt-6 inline-flex items-center gap-1 text-[11px] text-[#FFF8EC]/75">
            <span>{UI_TEXT.footer.madeWithLove}</span>
            <Heart className="h-3 w-3 fill-[#B3122B] text-[#B3122B]" />
            <span>lagnalekhan.in</span>
          </p>
        </div>
      </footer>
    </main>
  );
}

export function LandingView({ weddings }: LandingViewProps) {
  const [previewTheme, setPreviewTheme] = useState<ThemeVariant>("kumkum-royal");
  const activeMeta = GUJARATI_THEMES.find((t) => t.id === previewTheme);

  return (
    <InvitationProvider theme={previewTheme} musicUrl={HOME_AUDIO_TRACK.url} defaultGateOpen>
      <MobileFrame
        theme={previewTheme}
        themeLabel={activeMeta?.label}
        coupleTitle={UI_TEXT.brandName}
        subtitle={UI_TEXT.brandTagline}
        overlay={
          <PersistentControls
            coupleTitle="લગ્નલેખન — શાહી ગુજરાતી કંકોત્રી"
            musicLabel="લગનિયા લેવાયા"
            showMusic
            showNavDots={false}
            showBackHome={false}
            showAdminShortcut
          />
        }
      >
        <LandingInner
          weddings={weddings}
          previewTheme={previewTheme}
          setPreviewTheme={setPreviewTheme}
        />
      </MobileFrame>
    </InvitationProvider>
  );
}
