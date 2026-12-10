"use client";

import React, { useState } from "react";
import { Map, MapPin, Navigation, Share2 } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { toGujaratiDigits } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { MandapOutline } from "@/components/motifs/SacredSymbols";

export function VenueSection({ wedding }: { wedding: WeddingConfig }) {
  const [mapLoaded, setMapLoaded] = useState(false);

  const handleShareLocation = () => {
    const msg = `📍 ${wedding.coupleDisplayTitle} — ${wedding.venue.name}\n${wedding.venue.address}\n\nનકશાની લિંક:\n${wedding.venue.googleMapsUrl}`;
    window.open(buildWhatsAppUrl(msg), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="venue" className="relative bg-[var(--theme-bg-alt)]/55 px-4 py-10">
      <GoldHeading title={UI_TEXT.venue.sectionTitle} subtitle={UI_TEXT.venue.sectionSubtitle} />

      <div className="mt-4">
        <OrnateCard withWatermark>
          <div className="text-center">
            <MandapOutline className="mx-auto h-12 w-14 text-[var(--theme-primary)]" />
            <h3 className="font-gu-serif mt-2 text-lg font-bold text-[var(--theme-primary-deep)]">
              {wedding.venue.name}
            </h3>
            <p className="font-gu-body text-xs text-[var(--theme-primary)]">
              {wedding.venue.tagline}
            </p>
          </div>

          <div className="mt-4 space-y-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)]/80 p-3.5 text-xs">
            <p className="flex items-start gap-2 text-[var(--theme-text)]">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--theme-primary)]" />
              <span>{wedding.venue.address}</span>
            </p>
            <p className="pl-6 text-[11px] text-[var(--theme-text-muted)]">
              <strong className="font-semibold text-[var(--theme-primary-deep)]">
                {UI_TEXT.venue.landmarkLabel}
              </strong>{" "}
              {wedding.venue.landmark}
            </p>
          </div>

          <div className="mt-4 overflow-hidden rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg-alt)]">
            {mapLoaded ? (
              <iframe
                title={wedding.venue.name}
                src={wedding.venue.googleMapsEmbedUrl}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-52 w-full border-0"
              />
            ) : (
              <div className="flex h-44 flex-col items-center justify-center gap-2.5 bg-gradient-to-b from-[var(--theme-bg-alt)] to-[var(--theme-surface)] px-4 text-center">
                <div className="flex h-11 w-11 items-center justify-center rounded-full border border-[var(--theme-accent)]/60 bg-[var(--theme-surface)] text-[var(--theme-primary)] shadow-sm">
                  <Map className="h-5 w-5" />
                </div>
                <p className="font-gu-body text-xs text-[var(--theme-text-muted)]">
                  {wedding.venue.city} ({toGujaratiDigits(wedding.venue.lat.toFixed(4))},{" "}
                  {toGujaratiDigits(wedding.venue.lng.toFixed(4))})
                </p>
                <button
                  type="button"
                  onClick={() => setMapLoaded(true)}
                  className="min-h-[44px] rounded-full border border-[var(--theme-accent)]/70 bg-[var(--theme-surface)] px-4 text-xs font-semibold text-[var(--theme-primary-deep)] shadow-sm transition active:scale-95"
                >
                  {UI_TEXT.venue.loadInteractiveMap}
                </button>
              </div>
            )}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-2.5">
            <a
              href={wedding.venue.googleMapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--theme-primary)] px-3 text-xs font-semibold text-[#FFF8EC] shadow-sm transition active:scale-95"
            >
              <Navigation className="h-3.5 w-3.5" />
              <span>{UI_TEXT.venue.getDirections}</span>
            </a>

            <button
              type="button"
              onClick={handleShareLocation}
              className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border border-[#1B6B3A]/40 bg-[#1B6B3A] px-3 text-xs font-semibold text-white shadow-sm transition active:scale-95"
            >
              <Share2 className="h-3.5 w-3.5" />
              <span>{UI_TEXT.venue.shareLocation}</span>
            </button>
          </div>
        </OrnateCard>
      </div>
    </section>
  );
}
