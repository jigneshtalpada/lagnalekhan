"use client";

import React from "react";
import { Building2, Clock, ExternalLink, MessageCircle, Phone, Radio, Train } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";

export function HospitalityLiveSection({ wedding }: { wedding: WeddingConfig }) {
  if (!wedding.hospitality && !wedding.liveStream?.enabled) {
    return null;
  }

  return (
    <section id="hospitality" className="relative bg-[var(--theme-bg)] px-4 py-10">
      <GoldHeading
        title={UI_TEXT.hospitality.sectionTitle}
        subtitle={UI_TEXT.hospitality.sectionSubtitle}
      />

      <div className="mt-4 space-y-4">
        {/* Outstation Stay & Travel Card */}
        {wedding.hospitality && (
          <OrnateCard withWatermark>
            <div className="flex items-center gap-2 text-[var(--theme-primary)]">
              <Building2 className="h-4 w-4 shrink-0" />
              <h3 className="font-gu-serif text-sm font-bold">{UI_TEXT.hospitality.stayTitle}</h3>
            </div>

            <p className="font-gu-serif mt-2 text-base font-bold text-[var(--theme-primary-deep)]">
              {wedding.hospitality.stayName}
            </p>
            <p className="font-gu-body mt-0.5 text-xs text-[var(--theme-text-muted)]">
              {wedding.hospitality.stayAddress}
            </p>

            <div className="mt-3 space-y-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/55 p-3 text-xs">
              <p className="flex items-start gap-2">
                <Clock className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--theme-primary)]" />
                <span>
                  <strong>{UI_TEXT.hospitality.checkInLabel}</strong>{" "}
                  {wedding.hospitality.checkInNote}
                </span>
              </p>
              <p className="flex items-start gap-2">
                <Train className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--theme-primary)]" />
                <span>
                  <strong>{UI_TEXT.hospitality.transportLabel}</strong>{" "}
                  {wedding.hospitality.transportNote}
                </span>
              </p>
            </div>

            <div className="mt-3 flex items-center justify-between gap-2 text-xs">
              <div>
                <p className="text-[11px] text-[var(--theme-text-muted)]">
                  {UI_TEXT.hospitality.coordinatorLabel}
                </p>
                <p className="font-gu-serif font-bold text-[var(--theme-primary-deep)]">
                  {wedding.hospitality.coordinatorName}
                </p>
              </div>
              <div className="flex gap-2">
                <a
                  href={`tel:+${wedding.hospitality.coordinatorPhone}`}
                  className="flex min-h-[44px] items-center gap-1.5 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-3 text-xs font-semibold text-[var(--theme-primary-deep)] active:scale-95"
                >
                  <Phone className="h-3.5 w-3.5" />
                  <span>{UI_TEXT.hospitality.callButton}</span>
                </a>
                <a
                  href={buildWhatsAppUrl(
                    `જય શ્રી ગણેશ 🙏 ${wedding.coupleDisplayTitle} ના લગ્નમાં ઉતારા/મુસાફરી વિશે માહિતી જોઈએ છે.`,
                    wedding.hospitality.coordinatorPhone
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-h-[44px] items-center gap-1.5 rounded-xl bg-[#1B6B3A] px-3 text-xs font-semibold text-white active:scale-95"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{UI_TEXT.hospitality.whatsappButton}</span>
                </a>
              </div>
            </div>
          </OrnateCard>
        )}

        {/* Live Wedding Stream Card */}
        {wedding.liveStream?.enabled && (
          <OrnateCard variant="deep" className="text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FF8A8A]/50 bg-[#B3122B]/80 px-3 py-1 text-[10px] font-bold text-white">
              <Radio className="h-3.5 w-3.5 animate-pulse" />
              <span>{UI_TEXT.hospitality.liveBadge}</span>
            </span>

            <h3 className="font-gu-serif mt-2.5 text-base font-bold text-[#F6E39C]">
              {wedding.liveStream.title}
            </h3>
            <p className="font-gu-body mt-1 text-xs text-[#FFF8EC]/85">
              {wedding.liveStream.subtitle}
            </p>
            <p className="font-gu-serif mt-2 text-xs font-semibold text-[#F3DE8A]">
              {wedding.liveStream.scheduledNote}
            </p>

            <a
              href={wedding.liveStream.streamUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#F5E29C]/70 bg-gradient-to-r from-[#B8860B] via-[#E5BE4B] to-[#C9A227] px-4 text-xs font-bold text-[#2A0810] shadow-md transition active:scale-95"
            >
              <ExternalLink className="h-4 w-4" />
              <span>{UI_TEXT.hospitality.watchLiveCta}</span>
            </a>
          </OrnateCard>
        )}
      </div>
    </section>
  );
}
