"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Home, MessageCircle } from "lucide-react";
import { GUJARATI_THEMES, UI_TEXT } from "@/data/i18n";
import type { ThemeVariant } from "@/lib/types";
import { cn } from "@/lib/utils";
import { buildWhatsAppUrl, DEFAULT_WHATSAPP_NUMBER } from "@/lib/whatsapp";
import { MobileFrame } from "@/components/frame/MobileFrame";
import { PersistentControls } from "@/components/frame/PersistentControls";
import { InvitationProvider } from "@/components/frame/ScrollContext";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { PatolaBorder } from "@/components/motifs/Patterns";
import { GaneshMotif } from "@/components/motifs/SacredSymbols";
import { ThemeBackdropPattern, ThemeHeroCrown } from "@/components/motifs/ThemeDecor";
import { Toran } from "@/components/motifs/Toran";

function BuilderInner({
  theme,
  setTheme,
}: {
  theme: ThemeVariant;
  setTheme: (t: ThemeVariant) => void;
}) {
  const [groom, setGroom] = useState("રાહુલ");
  const [bride, setBride] = useState("પ્રિયા");
  const [dateDisplay, setDateDisplay] = useState("૧૪ ફેબ્રુઆરી, ૨૦૨૭");
  const [city, setCity] = useState("અમદાવાદ");
  const [family, setFamily] = useState("પટેલ અને દેસાઈ પરિવાર");
  const [sampleGuest, setSampleGuest] = useState("કેતનભાઈ શાહ");
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const params = new URLSearchParams(window.location.search);
    const g = params.get("groom");
    const b = params.get("bride");
    const d = params.get("date");
    const c = params.get("city");
    const f = params.get("family");
    const t = params.get("theme") as ThemeVariant | null;
    if (g) setGroom(g);
    if (b) setBride(b);
    if (d) setDateDisplay(d);
    if (c) setCity(c);
    if (f) setFamily(f);
    if (t && GUJARATI_THEMES.some((item) => item.id === t)) setTheme(t);
  }, [setTheme]);

  const themeMeta = GUJARATI_THEMES.find((item) => item.id === theme) ?? GUJARATI_THEMES[0];

  const handleCopyPreviewLink = async () => {
    const base = typeof window !== "undefined" ? window.location.origin : "https://lagnalekhan.in";
    const qs = new URLSearchParams({
      groom,
      bride,
      date: dateDisplay,
      city,
      family,
      theme,
    });
    const url = `${base}/create?${qs.toString()}`;
    try {
      await navigator.clipboard.writeText(url);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Clipboard blocked fallback
    }
  };

  const whatsappHref = buildWhatsAppUrl(
    `નમસ્તે LagnaLekhan.in! અમારે નીચે મુજબની વિગતો સાથે ડિજિટલ ગુજરાતી કંકોત્રી બનાવવી છે:\n\n• વર: ${groom}\n• કન્યા: ${bride}\n• તારીખ: ${dateDisplay}\n• શહેર: ${city}\n• નિમંત્રક: ${family}\n• પસંદ કરેલ થીમ: ${themeMeta.label}`,
    DEFAULT_WHATSAPP_NUMBER
  );

  return (
    <main className="min-h-dvh bg-[var(--theme-bg)] pb-16 pt-16">
      <div className="px-4">
        <div className="mb-4 flex items-center justify-between">
          <Link
            href="/"
            className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] px-3.5 text-xs font-semibold text-[var(--theme-primary-deep)]"
          >
            <Home className="h-3.5 w-3.5" />
            <span>મુખ્ય પૃષ્ઠ</span>
          </Link>
        </div>

        <GoldHeading title={UI_TEXT.builder.title} subtitle={UI_TEXT.builder.subtitle} />

        {/* Live Mini Invitation Card Preview */}
        <p className="font-gu-serif mb-2 mt-4 text-center text-xs font-bold text-[var(--theme-primary)]">
          ✦ {UI_TEXT.builder.previewHeading} ({themeMeta.label}) ✦
        </p>

        <div className="relative overflow-hidden rounded-3xl border border-[#C9A227]/70 bg-gradient-to-b from-[var(--theme-primary-deep)] via-[var(--theme-hero-mid)] to-[var(--theme-primary-deep)] pb-6 text-center text-[#FFF8EC] shadow-xl">
          <ThemeBackdropPattern theme={theme} className="opacity-30" />
          <div className="relative z-10">
            <Toran variant="compact" />
            <div className="px-4 pt-2">
              <ThemeHeroCrown theme={theme} />
              <GaneshMotif className="mx-auto mt-1 h-11 w-11" />
              <p className="font-gu-serif text-[11px] text-[#F3DE8A]">॥ શ્રી ગણેશાય નમઃ ॥</p>

              {sampleGuest.trim() && (
                <p className="font-gu-serif mx-auto mt-2 rounded-xl border border-[#F3DE8A]/40 bg-black/35 px-3 py-1 text-[11px] font-bold text-[#F6E39C]">
                  🙏 આદરણીય શ્રી {sampleGuest} અને સહપરિવાર
                </p>
              )}

              <PatolaBorder className="my-2 opacity-80" />

              <h3 className="font-gu-display text-gold-gradient-light text-3xl">
                {groom || "રાહુલ"} ♥ {bride || "પ્રિયા"}
              </h3>
              <p className="font-gu-serif mt-1 text-xs font-semibold text-[#F3DE8A]">
                {dateDisplay} • {city}
              </p>
              <p className="font-gu-body mt-1.5 text-[11px] text-[#FFF8EC]/85">નિમંત્રક: {family}</p>
            </div>
          </div>
        </div>

        {/* Builder Form */}
        <OrnateCard className="mt-5 space-y-3.5" themeOverride={theme}>
          <div>
            <p className="font-gu-serif mb-2 text-xs font-bold text-[var(--theme-primary-deep)]">
              {UI_TEXT.builder.themeLabel}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {GUJARATI_THEMES.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setTheme(item.id)}
                  className={cn(
                    "flex min-h-[40px] items-center gap-1.5 rounded-full border px-3 text-[11px] font-semibold transition",
                    theme === item.id
                      ? "border-[var(--theme-primary)] bg-[var(--theme-primary)] text-white"
                      : "border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-text)]"
                  )}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/60"
                    style={{ backgroundColor: item.swatchPrimary }}
                  />
                  <span>{item.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={groom}
              onChange={(e) => setGroom(e.target.value)}
              placeholder={UI_TEXT.builder.groomPlaceholder}
              className="min-h-[44px] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
            />
            <input
              type="text"
              value={bride}
              onChange={(e) => setBride(e.target.value)}
              placeholder={UI_TEXT.builder.bridePlaceholder}
              className="min-h-[44px] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <input
              type="text"
              value={dateDisplay}
              onChange={(e) => setDateDisplay(e.target.value)}
              placeholder={UI_TEXT.builder.datePlaceholder}
              className="min-h-[44px] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
            />
            <input
              type="text"
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder={UI_TEXT.builder.cityPlaceholder}
              className="min-h-[44px] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
            />
          </div>

          <input
            type="text"
            value={family}
            onChange={(e) => setFamily(e.target.value)}
            placeholder={UI_TEXT.builder.familyPlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
          />

          <input
            type="text"
            value={sampleGuest}
            onChange={(e) => setSampleGuest(e.target.value)}
            placeholder={UI_TEXT.builder.guestSamplePlaceholder}
            className="min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
          />

          <div className="space-y-2 pt-1">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B6B3A] px-4 text-xs font-bold text-white shadow-md transition active:scale-95"
            >
              <MessageCircle className="h-4 w-4" />
              <span>{UI_TEXT.builder.orderCta}</span>
            </a>

            <button
              type="button"
              onClick={handleCopyPreviewLink}
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg-alt)] px-4 text-xs font-semibold text-[var(--theme-primary-deep)] active:scale-95"
            >
              {copied ? <Check className="h-4 w-4 text-[#4F6B2C]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? UI_TEXT.builder.copiedText : UI_TEXT.builder.copyLinkCta}</span>
            </button>
          </div>
        </OrnateCard>
      </div>
    </main>
  );
}

export function BuilderView() {
  const [theme, setTheme] = useState<ThemeVariant>("kumkum-royal");
  const activeMeta = GUJARATI_THEMES.find((t) => t.id === theme);

  return (
    <InvitationProvider theme={theme} defaultGateOpen>
      <MobileFrame
        theme={theme}
        themeLabel={activeMeta?.label}
        coupleTitle={UI_TEXT.builder.title}
        subtitle={UI_TEXT.brandTagline}
        overlay={
          <PersistentControls
            coupleTitle="લગ્નલેખન લાઇવ બિલ્ડર"
            showMusic={false}
            showNavDots={false}
            showBackHome={false}
          />
        }
      >
        <BuilderInner theme={theme} setTheme={setTheme} />
      </MobileFrame>
    </InvitationProvider>
  );
}
