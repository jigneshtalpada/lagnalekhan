"use client";

import React, { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { Check, Copy, Download, Home, Link2, Lock, MessageCircle, Users } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { toGujaratiDigits } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { MobileFrame } from "@/components/frame/MobileFrame";
import { PersistentControls } from "@/components/frame/PersistentControls";
import { InvitationProvider } from "@/components/frame/ScrollContext";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";

interface RsvpRecord {
  slug: string;
  name: string;
  phone: string;
  guestsCount: number;
  attendingEvents: string[];
  message?: string;
  submittedAt: string;
}

interface DashboardResponse {
  ok: boolean;
  records: RsvpRecord[];
  totalFamilies: number;
  totalGuests: number;
  eventCounts: Record<string, number>;
}

function AdminInner({ weddings }: { weddings: WeddingConfig[] }) {
  const [selectedSlug, setSelectedSlug] = useState(weddings[0]?.slug ?? "rahul-weds-priya");
  const [pin, setPin] = useState("");
  const [unlockedPin, setUnlockedPin] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState<DashboardResponse | null>(null);

  const [guestInviteName, setGuestInviteName] = useState("");
  const [copiedLink, setCopiedLink] = useState(false);

  const activeWedding = weddings.find((w) => w.slug === selectedSlug) ?? weddings[0];

  useEffect(() => {
    if (typeof window === "undefined") return;
    const qsSlug = new URLSearchParams(window.location.search).get("slug");
    if (qsSlug && weddings.some((w) => w.slug === qsSlug)) {
      setSelectedSlug(qsSlug);
    }
  }, [weddings]);

  const fetchDashboard = useCallback(async (slugToLoad: string, activePin: string) => {
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(
        `/api/rsvp?slug=${encodeURIComponent(slugToLoad)}&pin=${encodeURIComponent(activePin)}`
      );
      if (res.status === 401) {
        setError(UI_TEXT.admin.wrongPin);
        setUnlockedPin(null);
        return;
      }
      const json = (await res.json()) as DashboardResponse;
      if (!res.ok || !json.ok) {
        setError("માહિતી લોડ કરવામાં ભૂલ આવી.");
        return;
      }
      setUnlockedPin(activePin);
      setData(json);
    } catch {
      setError("નેટવર્ક ક્ષતિ આવી.");
    } finally {
      setLoading(false);
    }
  }, []);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    void fetchDashboard(selectedSlug, pin.trim());
  };

  const handleWeddingChange = (nextSlug: string) => {
    setSelectedSlug(nextSlug);
    if (unlockedPin) {
      void fetchDashboard(nextSlug, unlockedPin);
    }
  };

  const handleExportCsv = () => {
    if (!data || !activeWedding) return;
    const headers = ["નામ", "મોબાઇલ", "મહેમાન સંખ્યા", "પ્રસંગો", "સંદેશ", "તારીખ"];
    const eventTitleMap = new Map(activeWedding.events.map((e) => [e.id, e.title]));
    const rows = data.records.map((r) => [
      r.name,
      r.phone,
      String(r.guestsCount),
      r.attendingEvents.map((id) => eventTitleMap.get(id) ?? id).join(" | "),
      r.message ?? "",
      new Date(r.submittedAt).toLocaleString("gu-IN"),
    ]);

    const escapeCsv = (val: string) => `"${val.replace(/"/g, '""')}"`;
    // UTF-8 BOM ensures Gujarati text renders cleanly inside Microsoft Excel
    const csvContent =
      "\uFEFF" +
      [headers, ...rows].map((row) => row.map((cell) => escapeCsv(cell)).join(",")).join("\r\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${activeWedding.slug}-rsvp.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const buildPersonalizedUrl = () => {
    const base = typeof window !== "undefined" ? window.location.origin : "https://lagnalekhan.in";
    const trimmed = guestInviteName.trim();
    return trimmed
      ? `${base}/${selectedSlug}?guest=${encodeURIComponent(trimmed)}`
      : `${base}/${selectedSlug}`;
  };

  const handleCopyGuestLink = async () => {
    try {
      await navigator.clipboard.writeText(buildPersonalizedUrl());
      setCopiedLink(true);
      setTimeout(() => setCopiedLink(false), 2400);
    } catch {
      // Ignore clipboard restriction
    }
  };

  return (
    <main className="min-h-dvh bg-[var(--theme-bg)] px-4 pb-16 pt-16">
      <div className="mb-4 flex items-center justify-between">
        <Link
          href="/"
          className="inline-flex min-h-[44px] items-center gap-1.5 rounded-full border border-[var(--theme-border)] bg-[var(--theme-surface)] px-3.5 text-xs font-semibold text-[var(--theme-primary-deep)]"
        >
          <Home className="h-3.5 w-3.5" />
          <span>મુખ્ય પૃષ્ઠ</span>
        </Link>
      </div>

      <GoldHeading title={UI_TEXT.admin.title} subtitle={UI_TEXT.admin.subtitle} />

      {!unlockedPin ? (
        <OrnateCard withWatermark className="mt-5">
          <form onSubmit={handleUnlock} className="space-y-4 text-center">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[var(--theme-bg-alt)] text-[var(--theme-primary)]">
              <Lock className="h-5 w-5" />
            </div>

            <div>
              <label
                htmlFor="admin-pin"
                className="font-gu-serif block text-xs font-bold text-[var(--theme-primary-deep)]"
              >
                {UI_TEXT.admin.pinLabel}
              </label>
              <p className="mt-1 text-[11px] text-[var(--theme-text-muted)]">
                {UI_TEXT.admin.pinHint}
              </p>
              <input
                id="admin-pin"
                type="password"
                inputMode="numeric"
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="mt-3 min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-4 text-center text-base tracking-[0.4em] outline-none focus:border-[var(--theme-primary)]"
              />
            </div>

            {error && (
              <p className="text-xs font-semibold text-[#B3122B]" role="alert">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading || !pin.trim()}
              className="flex min-h-[48px] w-full items-center justify-center rounded-xl bg-[var(--theme-primary)] px-4 text-xs font-bold text-[#FFF8EC] transition active:scale-95 disabled:opacity-55"
            >
              {loading ? "ખુલી રહ્યું છે..." : UI_TEXT.admin.unlockButton}
            </button>
          </form>
        </OrnateCard>
      ) : (
        <div className="mt-5 space-y-4">
          {/* Wedding Selector */}
          <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4">
            <label
              htmlFor="wedding-select"
              className="font-gu-serif mb-1.5 block text-xs font-bold text-[var(--theme-primary-deep)]"
            >
              {UI_TEXT.admin.selectWedding}
            </label>
            <select
              id="wedding-select"
              value={selectedSlug}
              onChange={(e) => handleWeddingChange(e.target.value)}
              className="min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs font-semibold text-[var(--theme-text)] outline-none"
            >
              {weddings.map((w) => (
                <option key={w.slug} value={w.slug}>
                  {w.coupleDisplayTitle} ({w.themeLabel})
                </option>
              ))}
            </select>
          </div>

          {data && activeWedding && (
            <>
              {/* KPI Counters */}
              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-center shadow-sm">
                  <p className="font-gu-display text-gold-gradient text-3xl">
                    {toGujaratiDigits(data.totalFamilies)}
                  </p>
                  <p className="font-gu-body mt-1 text-xs text-[var(--theme-text-muted)]">
                    {UI_TEXT.admin.totalFamilies}
                  </p>
                </div>
                <div className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-center shadow-sm">
                  <p className="font-gu-display text-gold-gradient text-3xl">
                    {toGujaratiDigits(data.totalGuests)}
                  </p>
                  <p className="font-gu-body mt-1 text-xs text-[var(--theme-text-muted)]">
                    {UI_TEXT.admin.totalGuests}
                  </p>
                </div>
              </div>

              {/* Event Headcount Breakdown */}
              <OrnateCard>
                <h2 className="font-gu-serif flex items-center gap-1.5 text-sm font-bold text-[var(--theme-primary-deep)]">
                  <Users className="h-4 w-4 text-[var(--theme-primary)]" />
                  <span>{UI_TEXT.admin.eventBreakdownTitle}</span>
                </h2>
                <div className="mt-3 space-y-2.5">
                  {activeWedding.events.map((ev) => {
                    const count = data.eventCounts[ev.id] ?? 0;
                    const pct =
                      data.totalGuests > 0 ? Math.round((count / data.totalGuests) * 100) : 0;
                    return (
                      <div key={ev.id} className="text-xs">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-[var(--theme-text)]">{ev.title}</span>
                          <span className="font-bold text-[var(--theme-primary)]">
                            {toGujaratiDigits(count)} {UI_TEXT.rsvp.guestsUnit}
                          </span>
                        </div>
                        <div className="mt-1 h-2 overflow-hidden rounded-full bg-[var(--theme-bg-alt)]">
                          <div
                            className="h-full rounded-full bg-[var(--theme-primary)]"
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                <button
                  type="button"
                  onClick={handleExportCsv}
                  disabled={data.records.length === 0}
                  className="mt-4 flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--theme-primary)] px-4 text-xs font-bold text-[#FFF8EC] transition active:scale-95 disabled:opacity-50"
                >
                  <Download className="h-4 w-4" />
                  <span>{UI_TEXT.admin.exportCsv}</span>
                </button>
              </OrnateCard>

              {/* Personalized Guest Invite Link Generator */}
              <OrnateCard withWatermark>
                <h2 className="font-gu-serif flex items-center gap-1.5 text-sm font-bold text-[var(--theme-primary-deep)]">
                  <Link2 className="h-4 w-4 text-[var(--theme-primary)]" />
                  <span>{UI_TEXT.admin.guestLinkGeneratorTitle}</span>
                </h2>
                <input
                  type="text"
                  value={guestInviteName}
                  onChange={(e) => setGuestInviteName(e.target.value)}
                  placeholder={UI_TEXT.admin.guestNameInput}
                  className="mt-3 min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs outline-none focus:border-[var(--theme-primary)]"
                />
                <div className="mt-3 grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={handleCopyGuestLink}
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg-alt)] px-2.5 text-[11px] font-semibold text-[var(--theme-primary-deep)] active:scale-95"
                  >
                    {copiedLink ? (
                      <Check className="h-3.5 w-3.5 text-[#4F6B2C]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copiedLink ? "કોપી થઈ!" : UI_TEXT.admin.copyGuestLink}</span>
                  </button>
                  <a
                    href={buildWhatsAppUrl(
                      `શ્રી ગણેશાય નમઃ 🙏\nઆદરણીય શ્રી ${guestInviteName.trim() || "સ્નેહીજન"} અને સહપરિવારને ${activeWedding.coupleDisplayTitle} ના શુભ લગ્નનું હાર્દિક નિમંત્રણ!\n\nઆમંત્રણ જોવા લિંક ખોલો:\n${buildPersonalizedUrl()}`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[#1B6B3A] px-2.5 text-[11px] font-semibold text-white active:scale-95"
                  >
                    <MessageCircle className="h-3.5 w-3.5" />
                    <span>{UI_TEXT.admin.sendGuestWhatsapp}</span>
                  </a>
                </div>
              </OrnateCard>

              {/* Guest List */}
              <div className="space-y-2.5">
                <h2 className="font-gu-serif text-sm font-bold text-[var(--theme-primary-deep)]">
                  {UI_TEXT.admin.responsesListTitle}
                </h2>
                {data.records.length === 0 ? (
                  <p className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 text-center text-xs text-[var(--theme-text-muted)]">
                    {UI_TEXT.admin.emptyResponses}
                  </p>
                ) : (
                  data.records.map((rec, idx) => (
                    <article
                      key={`${rec.phone}-${idx}`}
                      className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-3.5 text-xs shadow-sm"
                    >
                      <div className="flex items-center justify-between gap-2">
                        <p className="font-gu-serif font-bold text-[var(--theme-primary-deep)]">
                          {rec.name}
                        </p>
                        <span className="rounded-full bg-[var(--theme-bg-alt)] px-2.5 py-0.5 text-[11px] font-bold text-[var(--theme-primary)]">
                          {toGujaratiDigits(rec.guestsCount)} {UI_TEXT.rsvp.guestsUnit}
                        </span>
                      </div>
                      <p className="mt-1 text-[11px] text-[var(--theme-text-muted)]">
                        📞 {toGujaratiDigits(rec.phone)}
                      </p>
                      {rec.message && (
                        <p className="mt-1.5 text-[var(--theme-text)]">“{rec.message}”</p>
                      )}
                    </article>
                  ))
                )}
              </div>
            </>
          )}
        </div>
      )}
    </main>
  );
}

export function AdminDashboardView({ weddings }: { weddings: WeddingConfig[] }) {
  return (
    <InvitationProvider theme="kumkum-royal" defaultGateOpen>
      <MobileFrame
        theme="kumkum-royal"
        coupleTitle={UI_TEXT.admin.title}
        subtitle={UI_TEXT.brandTagline}
        overlay={
          <PersistentControls
            coupleTitle="યજમાન હાજરી ડેશબોર્ડ"
            showMusic={false}
            showNavDots={false}
            showBackHome={false}
          />
        }
      >
        <AdminInner weddings={weddings} />
      </MobileFrame>
    </InvitationProvider>
  );
}
