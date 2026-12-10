import type { WeddingEvent } from "./types";

function toIcsTimestamp(dateISO: string, time24: string): string {
  const [y, m, d] = dateISO.split("-").map(Number);
  const [hh, mm] = time24.split(":").map(Number);
  const istMs = Date.UTC(y, m - 1, d, hh, mm) - 5.5 * 60 * 60 * 1000;
  const dt = new Date(istMs);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${dt.getUTCFullYear()}${pad(dt.getUTCMonth() + 1)}${pad(dt.getUTCDate())}T${pad(dt.getUTCHours())}${pad(dt.getUTCMinutes())}00Z`;
}

function escapeIcsText(value: string): string {
  return value
    .replace(/\\/g, "\\\\")
    .replace(/\n/g, "\\n")
    .replace(/,/g, "\\,")
    .replace(/;/g, "\\;");
}

/**
 * Build and trigger download of a UTF-8 .ics calendar file for a wedding ceremony.
 */
export function downloadEventIcs(event: WeddingEvent, coupleTitle: string) {
  const dtStart = toIcsTimestamp(event.dateISO, event.startTime24);
  const dtEnd = toIcsTimestamp(event.dateISO, event.endTime24);
  const summary = escapeIcsText(`${event.title} — ${coupleTitle}`);
  const location = escapeIcsText(`${event.venueName}, ${event.venueAddress}`);
  const description = escapeIcsText(`${event.subtitle}\nગૂગલ નકશો: ${event.mapsUrl}`);
  const stamp = new Date().toISOString().replace(/[-:]/g, "").split(".")[0] + "Z";

  const ics = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//LagnaLekhan.in//Gujarati Wedding Invitation//GU",
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    "BEGIN:VEVENT",
    `UID:${event.id}-${event.dateISO}@lagnalekhan.in`,
    `DTSTAMP:${stamp}`,
    `DTSTART:${dtStart}`,
    `DTEND:${dtEnd}`,
    `SUMMARY:${summary}`,
    `DESCRIPTION:${description}`,
    `LOCATION:${location}`,
    "STATUS:CONFIRMED",
    "END:VEVENT",
    "END:VCALENDAR",
  ].join("\r\n");

  const blob = new Blob([ics], { type: "text/calendar;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${event.id}.ics`;
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
  URL.revokeObjectURL(url);
}
