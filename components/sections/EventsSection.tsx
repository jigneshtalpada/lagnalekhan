"use client";

import React, { useMemo, useState } from "react";
import { UI_TEXT } from "@/data/i18n";
import { THEME_ARCHITECTURE } from "@/lib/theme-config";
import type { WeddingConfig } from "@/lib/types";
import { cn } from "@/lib/utils";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { EventCard } from "./EventCard";

export function EventsSection({ wedding }: { wedding: WeddingConfig }) {
  const [selectedDay, setSelectedDay] = useState<number>(0);
  const arch = THEME_ARCHITECTURE[wedding.theme];

  const dayFilters = useMemo(() => {
    const map = new Map<number, string>();
    for (const ev of wedding.events) {
      if (!map.has(ev.dayGroup)) {
        map.set(ev.dayGroup, ev.dayTitle);
      }
    }
    return Array.from(map.entries()).map(([day, title]) => ({ day, title }));
  }, [wedding.events]);

  const visibleEvents = useMemo(() => {
    if (selectedDay === 0) return wedding.events;
    return wedding.events.filter((ev) => ev.dayGroup === selectedDay);
  }, [wedding.events, selectedDay]);

  return (
    <section
      id="events"
      className={cn(
        "relative px-4 py-10",
        arch.eventsStyle === "darbar-cards" ? "bg-[#081326] text-[#FFF8EC]" : "bg-[var(--theme-bg)]"
      )}
    >
      <GoldHeading
        darkBg={arch.eventsStyle === "darbar-cards"}
        title={UI_TEXT.events.sectionTitle}
        subtitle={UI_TEXT.events.sectionSubtitle}
      />

      {dayFilters.length > 1 && (
        <div
          className="no-scrollbar mt-4 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="દિવસ મુજબ પ્રસંગો જુઓ"
        >
          <button
            type="button"
            role="tab"
            aria-selected={selectedDay === 0}
            onClick={() => setSelectedDay(0)}
            className={cn(
              "min-h-[44px] shrink-0 rounded-full border px-4 text-xs font-semibold transition active:scale-95",
              selectedDay === 0
                ? "border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#FFF8EC]"
                : "border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)]"
            )}
          >
            {UI_TEXT.events.allDays}
          </button>

          {dayFilters.map((f) => (
            <button
              key={f.day}
              type="button"
              role="tab"
              aria-selected={selectedDay === f.day}
              onClick={() => setSelectedDay(f.day)}
              className={cn(
                "min-h-[44px] shrink-0 rounded-full border px-4 text-xs font-semibold transition active:scale-95",
                selectedDay === f.day
                  ? "border-[var(--theme-primary)] bg-[var(--theme-primary)] text-[#FFF8EC]"
                  : "border-[var(--theme-border)] bg-[var(--theme-surface)] text-[var(--theme-text)]"
              )}
            >
              {f.title}
            </button>
          ))}
        </div>
      )}

      {/* Minimalist Clean List Layout (Mogra-Chandan) */}
      {arch.eventsStyle === "clean-list" ? (
        <OrnateCard className="mt-5 p-4">
          <div className="divide-y divide-[#C9A227]/35">
            {visibleEvents.map((event, idx) => (
              <EventCard
                key={event.id}
                event={event}
                coupleTitle={wedding.coupleDisplayTitle}
                index={idx}
                eventsStyle="clean-list"
              />
            ))}
          </div>
        </OrnateCard>
      ) : arch.eventsStyle === "timeline-rail" ? (
        /* Vertical Left Pillar Rail Timeline (Morpankh) */
        <div className="relative mt-5 space-y-4 pl-6 before:absolute before:bottom-4 before:left-2 before:top-4 before:w-[2px] before:bg-gradient-to-b before:from-[#D8A82E] before:via-[#0B5D63] before:to-[#D8A82E]">
          {visibleEvents.map((event, idx) => (
            <div key={event.id} className="relative">
              <span
                className="absolute -left-[22px] top-5 h-3.5 w-3.5 rounded-full border-2 border-[#FFF8EC] bg-[#0B5D63] shadow-sm"
                aria-hidden="true"
              />
              <EventCard
                event={event}
                coupleTitle={wedding.coupleDisplayTitle}
                index={idx}
                eventsStyle="timeline-rail"
              />
            </div>
          ))}
        </div>
      ) : (
        <div className="mt-5 space-y-3.5">
          {visibleEvents.map((event, idx) => (
            <EventCard
              key={event.id}
              event={event}
              coupleTitle={wedding.coupleDisplayTitle}
              index={idx}
              eventsStyle={arch.eventsStyle}
            />
          ))}
        </div>
      )}
    </section>
  );
}
