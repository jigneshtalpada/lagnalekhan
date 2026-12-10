"use client";

import React, { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { CalendarPlus, Check, Clock, ExternalLink, MapPin, Shirt } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { downloadEventIcs } from "@/lib/ics";
import type { EventsStyle } from "@/lib/theme-config";
import type { WeddingEvent } from "@/lib/types";
import { cn } from "@/lib/utils";
import { EventMotifIcon } from "@/components/motifs/SacredSymbols";

interface EventCardProps {
  event: WeddingEvent;
  coupleTitle: string;
  index: number;
  eventsStyle?: EventsStyle;
}

export function EventCard({ event, coupleTitle, index, eventsStyle = "cards" }: EventCardProps) {
  const [added, setAdded] = useState(false);
  const reduceMotion = useReducedMotion();

  const handleAddCalendar = () => {
    downloadEventIcs(event, coupleTitle);
    setAdded(true);
    setTimeout(() => setAdded(false), 2600);
  };

  // Minimal Clean Itinerary Row for Mogra-Chandan
  if (eventsStyle === "clean-list") {
    return (
      <article className="py-4 first:pt-2 last:pb-2">
        <div className="flex items-start justify-between gap-2">
          <div>
            <p className="text-[11px] font-semibold text-[#8B5E34]">
              {event.displayDate} • {event.displayTime}
            </p>
            <h3 className="font-gu-serif mt-0.5 text-base font-bold text-[#422518]">
              {event.title}
            </h3>
          </div>
          {event.isMuhuratHighlight && (
            <span className="shrink-0 rounded-full border border-[#8B5E34]/45 px-2 py-0.5 text-[10px] font-bold text-[#8B5E34]">
              ✦ {UI_TEXT.events.muhuratBadge}
            </span>
          )}
        </div>
        <p className="font-gu-body mt-1 text-xs text-[#684A3B]">{event.subtitle}</p>
        <p className="mt-1.5 flex items-center gap-1.5 text-xs text-[#422518]">
          <MapPin className="h-3.5 w-3.5 shrink-0 text-[#8B5E34]" />
          <span>{event.venueName}</span>
        </p>
        <div className="mt-2.5 flex gap-2">
          <button
            type="button"
            onClick={handleAddCalendar}
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-lg border border-[#C9A227]/50 bg-[#FCF9F2] px-2 text-[11px] font-semibold text-[#422518] active:scale-95"
          >
            <CalendarPlus className="h-3.5 w-3.5" />
            <span>{added ? UI_TEXT.events.savedCalendar : UI_TEXT.events.addToCalendar}</span>
          </button>
          <a
            href={event.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] flex-1 items-center justify-center gap-1 rounded-lg bg-[#8B5E34] px-2 text-[11px] font-semibold text-[#FFF8EC] active:scale-95"
          >
            <ExternalLink className="h-3.5 w-3.5" />
            <span>{UI_TEXT.events.openMaps}</span>
          </a>
        </div>
      </article>
    );
  }

  const cardShapeClass = {
    cards: "rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)]",
    "accordion-ribbon": "rounded-3xl border-2 border-dashed border-[#4F6B2C]/40 bg-[#FFFDF4]",
    "woven-ledger":
      "rounded-xl border border-[#D4A024]/45 border-l-4 border-l-[#0E6E6E] bg-[#FFFDFD]",
    "timeline-rail": "rounded-2xl border border-[#0B5D63]/35 bg-[#FCFFFE]",
    "kutch-stamps": "rounded-xl border-2 border-dotted border-[#C84B12]/55 bg-[#FFFDF7]",
    "darbar-cards": "rounded-2xl border border-[#D9AC32]/50 bg-[#102142] text-[#FFF8EC]",
  }[eventsStyle];

  const isDarkCard = eventsStyle === "darbar-cards";

  return (
    <motion.article
      initial={reduceMotion ? false : { opacity: 0, y: 14 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.04, 0.16) }}
      className={cn(
        "relative p-4 shadow-sm transition",
        cardShapeClass,
        event.isMuhuratHighlight && !isDarkCard ? "ring-2 ring-[#C9A227]/55" : ""
      )}
    >
      {event.isMuhuratHighlight && (
        <span className="mb-2 inline-block rounded-full bg-[var(--theme-primary)] px-2.5 py-0.5 text-[10px] font-bold tracking-wide text-[#FFF8EC]">
          ✦ {UI_TEXT.events.muhuratBadge}
        </span>
      )}

      <div className="flex items-start gap-3">
        <div
          className={cn(
            "flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border",
            isDarkCard
              ? "border-[#D9AC32]/55 bg-white/10 text-[#F6E39C]"
              : "border-[#C9A227]/55 bg-[var(--theme-bg-alt)] text-[var(--theme-primary)]"
          )}
        >
          <EventMotifIcon icon={event.icon} className="h-6 w-6" />
        </div>

        <div className="min-w-0 flex-1">
          <h3
            className={cn(
              "font-gu-serif text-base font-bold",
              isDarkCard ? "text-[#F6E39C]" : "text-[var(--theme-primary-deep)]"
            )}
          >
            {event.title}
          </h3>
          <p
            className={cn(
              "font-gu-body mt-0.5 text-xs",
              isDarkCard ? "text-[#FFF8EC]/80" : "text-[var(--theme-text-muted)]"
            )}
          >
            {event.subtitle}
          </p>
        </div>
      </div>

      <div
        className={cn(
          "mt-3 space-y-1.5 border-t pt-3 text-xs",
          isDarkCard ? "border-white/15" : "border-[var(--theme-border)]/70"
        )}
      >
        <p className="flex items-center gap-2 font-medium">
          <Clock className="h-3.5 w-3.5 shrink-0 text-[var(--theme-accent)]" />
          <span>
            {event.displayDate} • {event.displayTime}
          </span>
        </p>
        <p
          className={cn(
            "flex items-start gap-2",
            isDarkCard ? "text-[#FFF8EC]/80" : "text-[var(--theme-text-muted)]"
          )}
        >
          <MapPin className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--theme-accent)]" />
          <span>{event.venueName}</span>
        </p>
        {event.dressCode && (
          <p
            className={cn(
              "flex items-center gap-2",
              isDarkCard ? "text-[#F6E39C]/85" : "text-[var(--theme-text-muted)]"
            )}
          >
            <Shirt className="h-3.5 w-3.5 shrink-0 text-[var(--theme-accent)]" />
            <span>
              {UI_TEXT.events.dressCodeLabel}: {event.dressCode}
            </span>
          </p>
        )}
      </div>

      <div className="mt-3.5 grid grid-cols-2 gap-2">
        <button
          type="button"
          onClick={handleAddCalendar}
          className={cn(
            "flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl border px-2.5 py-1.5 text-center text-[11px] leading-snug font-semibold transition active:scale-95",
            isDarkCard
              ? "border-[#D9AC32]/50 bg-white/10 text-[#F6E39C]"
              : "border-[var(--theme-accent)]/60 bg-[var(--theme-bg-alt)] text-[var(--theme-primary-deep)]"
          )}
        >
          {added ? (
            <Check className="h-3.5 w-3.5 shrink-0 text-[#4F6B2C]" />
          ) : (
            <CalendarPlus className="h-3.5 w-3.5 shrink-0" />
          )}
          <span>{added ? UI_TEXT.events.savedCalendar : UI_TEXT.events.addToCalendar}</span>
        </button>

        <a
          href={event.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex min-h-[44px] items-center justify-center gap-1.5 rounded-xl bg-[var(--theme-primary)] px-2.5 py-1.5 text-center text-[11px] leading-snug font-semibold text-[#FFF8EC] transition active:scale-95"
        >
          <ExternalLink className="h-3.5 w-3.5 shrink-0" />
          <span>{UI_TEXT.events.openMaps}</span>
        </a>
      </div>
    </motion.article>
  );
}
