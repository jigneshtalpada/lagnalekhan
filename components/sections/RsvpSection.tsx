"use client";

import React, { useEffect, useMemo, useState } from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { motion, useReducedMotion } from "framer-motion";
import { CheckCircle2, MessageCircle, Minus, Plus, Send } from "lucide-react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { cn, toGujaratiDigits } from "@/lib/utils";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useInvitation } from "@/components/frame/ScrollContext";
import { GoldHeading } from "@/components/motifs/GoldHeading";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { DiyaMotif } from "@/components/motifs/SacredSymbols";

interface RsvpFormValues {
  name: string;
  phone: string;
  guestsCount: number;
  attendingEvents: string[];
  message?: string;
}

const rsvpSchema = z.object({
  name: z.string().trim().min(2, { message: UI_TEXT.rsvp.errors.nameRequired }),
  phone: z
    .string()
    .trim()
    .regex(/^\d{10}$/, { message: UI_TEXT.rsvp.errors.phoneInvalid }),
  guestsCount: z
    .number()
    .int()
    .min(1, { message: UI_TEXT.rsvp.errors.guestsRange })
    .max(20, { message: UI_TEXT.rsvp.errors.guestsRange }),
  attendingEvents: z.array(z.string()).min(1, { message: UI_TEXT.rsvp.errors.eventsRequired }),
  message: z.string().max(400).optional(),
});

export function RsvpSection({ wedding }: { wedding: WeddingConfig }) {
  const { guestName } = useInvitation();
  const [submittedData, setSubmittedData] = useState<RsvpFormValues | null>(null);
  const [serverError, setServerError] = useState<string | null>(null);
  const reduceMotion = useReducedMotion();

  const defaultSelected = useMemo(
    () => wedding.events.filter((e) => e.isMuhuratHighlight || e.dayGroup === 3).map((e) => e.id),
    [wedding.events]
  );

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<RsvpFormValues>({
    resolver: zodResolver(rsvpSchema),
    defaultValues: {
      name: "",
      phone: "",
      guestsCount: 2,
      attendingEvents:
        defaultSelected.length > 0 ? defaultSelected : [wedding.events[0]?.id ?? "hastmelap"],
      message: "",
    },
  });

  const guestsCount = watch("guestsCount");
  const selectedEvents = watch("attendingEvents");
  const currentName = watch("name");
  const currentMessage = watch("message");

  useEffect(() => {
    if (guestName && !currentName) {
      setValue("name", guestName);
    }
  }, [guestName, currentName, setValue]);

  if (!wedding.rsvpEnabled) {
    return null;
  }

  const toggleEventSelection = (eventId: string) => {
    const next = selectedEvents.includes(eventId)
      ? selectedEvents.filter((id) => id !== eventId)
      : [...selectedEvents, eventId];
    setValue("attendingEvents", next, { shouldValidate: true });
  };

  const onSubmit = async (values: RsvpFormValues) => {
    setServerError(null);
    try {
      const res = await fetch("/api/rsvp", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: wedding.slug,
          ...values,
        }),
      });
      if (!res.ok) {
        setServerError(UI_TEXT.rsvp.errors.submitFailed);
        return;
      }
      setSubmittedData(values);
    } catch {
      setServerError(UI_TEXT.rsvp.errors.submitFailed);
    }
  };

  const handleWhatsAppFallback = () => {
    const eventNames = wedding.events
      .filter((e) => selectedEvents.includes(e.id))
      .map((e) => e.title)
      .join(", ");

    const msg = `જય શ્રી ગણેશ 🙏\n${wedding.coupleDisplayTitle} ના શુભ લગ્ન માટે આગમન નોંધ:\nનામ: ${currentName || "(આપનું નામ)"}\nમહેમાન સંખ્યા: ${toGujaratiDigits(guestsCount)}\nપ્રસંગો: ${eventNames || "-"}\nસંદેશ: ${currentMessage || "હાર્દિક શુભેચ્છાઓ!"}`;

    window.open(buildWhatsAppUrl(msg, wedding.whatsappNumber), "_blank", "noopener,noreferrer");
  };

  return (
    <section id="rsvp" className="relative bg-[var(--theme-bg)] px-4 py-10">
      <GoldHeading title={UI_TEXT.rsvp.sectionTitle} subtitle={UI_TEXT.rsvp.sectionSubtitle} />

      <p className="mt-1 text-center text-[11px] font-medium text-[var(--theme-primary)]">
        {UI_TEXT.rsvp.deadlinePrefix}{" "}
        <span className="font-bold">{wedding.rsvpDeadlineDisplay}</span>
      </p>

      <div className="mt-4">
        <OrnateCard withWatermark>
          {submittedData ? (
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              className="py-4 text-center"
            >
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#4F6B2C]/15 text-[#4F6B2C]">
                <CheckCircle2 className="h-9 w-9" />
              </div>
              <DiyaMotif className="mx-auto mt-2 h-8 w-8" />
              <h3 className="font-gu-serif mt-2 text-lg font-bold text-[var(--theme-primary-deep)]">
                {UI_TEXT.rsvp.successTitle}
              </h3>
              <p className="font-gu-body mt-1.5 text-xs text-[var(--theme-text-muted)]">
                {UI_TEXT.rsvp.successBody}
              </p>
              <div className="mt-4 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg-alt)]/75 p-3 text-left text-xs">
                <p>
                  <strong>{submittedData.name}</strong> •{" "}
                  {toGujaratiDigits(submittedData.guestsCount)} {UI_TEXT.rsvp.guestsUnit}
                </p>
              </div>
              <div className="mt-4 flex flex-col gap-2">
                <button
                  type="button"
                  onClick={handleWhatsAppFallback}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[#1B6B3A] px-4 text-xs font-semibold text-white transition active:scale-95"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{UI_TEXT.rsvp.whatsappFallback}</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSubmittedData(null);
                    reset();
                  }}
                  className="min-h-[44px] text-xs font-semibold text-[var(--theme-primary)] underline underline-offset-4"
                >
                  {UI_TEXT.rsvp.sendAnother}
                </button>
              </div>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit(onSubmit)} className="space-y-4" noValidate>
              <div>
                <label
                  htmlFor="rsvp-name"
                  className="font-gu-serif mb-1 block text-xs font-semibold text-[var(--theme-primary-deep)]"
                >
                  {UI_TEXT.rsvp.nameLabel}
                </label>
                <input
                  id="rsvp-name"
                  type="text"
                  autoComplete="name"
                  placeholder={UI_TEXT.rsvp.namePlaceholder}
                  {...register("name")}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3.5 text-sm text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                />
                {errors.name && (
                  <p className="mt-1 text-[11px] font-medium text-[#B3122B]" role="alert">
                    {errors.name.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rsvp-phone"
                  className="font-gu-serif mb-1 block text-xs font-semibold text-[var(--theme-primary-deep)]"
                >
                  {UI_TEXT.rsvp.phoneLabel}
                </label>
                <input
                  id="rsvp-phone"
                  type="tel"
                  inputMode="numeric"
                  maxLength={10}
                  autoComplete="tel-national"
                  placeholder={UI_TEXT.rsvp.phonePlaceholder}
                  {...register("phone")}
                  className="min-h-[44px] w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3.5 text-sm text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                />
                {errors.phone && (
                  <p className="mt-1 text-[11px] font-medium text-[#B3122B]" role="alert">
                    {errors.phone.message}
                  </p>
                )}
              </div>

              <div>
                <span className="font-gu-serif mb-1.5 block text-xs font-semibold text-[var(--theme-primary-deep)]">
                  {UI_TEXT.rsvp.guestsLabel}
                </span>
                <div className="flex items-center justify-between rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 py-1.5">
                  <button
                    type="button"
                    aria-label="મહેમાન સંખ્યા ઘટાડો"
                    onClick={() =>
                      setValue("guestsCount", Math.max(1, guestsCount - 1), {
                        shouldValidate: true,
                      })
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--theme-bg-alt)] text-[var(--theme-primary-deep)] active:scale-95"
                  >
                    <Minus className="h-4 w-4" />
                  </button>
                  <span className="font-gu-serif text-base font-bold tabular-nums text-[var(--theme-primary)]">
                    {toGujaratiDigits(guestsCount)}
                  </span>
                  <button
                    type="button"
                    aria-label="મહેમાન સંખ્યા વધારો"
                    onClick={() =>
                      setValue("guestsCount", Math.min(20, guestsCount + 1), {
                        shouldValidate: true,
                      })
                    }
                    className="flex h-10 w-10 items-center justify-center rounded-lg bg-[var(--theme-bg-alt)] text-[var(--theme-primary-deep)] active:scale-95"
                  >
                    <Plus className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div>
                <span className="font-gu-serif mb-1.5 block text-xs font-semibold text-[var(--theme-primary-deep)]">
                  {UI_TEXT.rsvp.eventsLabel}
                </span>
                <div className="grid grid-cols-1 gap-1.5">
                  {wedding.events.map((ev) => {
                    const checked = selectedEvents.includes(ev.id);
                    return (
                      <button
                        key={ev.id}
                        type="button"
                        role="checkbox"
                        aria-checked={checked}
                        onClick={() => toggleEventSelection(ev.id)}
                        className={cn(
                          "flex min-h-[44px] items-center justify-between rounded-xl border px-3 py-2 text-left text-xs transition",
                          checked
                            ? "border-[var(--theme-primary)] bg-[var(--theme-primary)]/10 font-semibold text-[var(--theme-primary-deep)]"
                            : "border-[var(--theme-border)] bg-[var(--theme-bg)] text-[var(--theme-text-muted)]"
                        )}
                      >
                        <span>{ev.title}</span>
                        <span
                          className={cn(
                            "flex h-5 w-5 shrink-0 items-center justify-center rounded-md border",
                            checked
                              ? "border-[var(--theme-primary)] bg-[var(--theme-primary)] text-white"
                              : "border-[var(--theme-border)] bg-white"
                          )}
                        >
                          {checked ? "✓" : ""}
                        </span>
                      </button>
                    );
                  })}
                </div>
                {errors.attendingEvents && (
                  <p className="mt-1 text-[11px] font-medium text-[#B3122B]" role="alert">
                    {errors.attendingEvents.message}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="rsvp-msg"
                  className="font-gu-serif mb-1 block text-xs font-semibold text-[var(--theme-primary-deep)]"
                >
                  {UI_TEXT.rsvp.messageLabel}
                </label>
                <textarea
                  id="rsvp-msg"
                  rows={2}
                  placeholder={UI_TEXT.rsvp.messagePlaceholder}
                  {...register("message")}
                  className="w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3.5 py-2.5 text-sm text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)] focus:ring-2 focus:ring-[var(--theme-primary)]/20"
                />
              </div>

              {serverError && (
                <p
                  className="rounded-lg bg-[#B3122B]/10 p-2.5 text-xs font-medium text-[#B3122B]"
                  role="alert"
                >
                  {serverError}
                </p>
              )}

              <div className="space-y-2 pt-1">
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[var(--theme-primary-deep)] to-[var(--theme-primary)] px-4 text-sm font-bold text-[#FFF8EC] shadow-md transition active:scale-[0.98] disabled:opacity-60"
                >
                  <Send className="h-4 w-4" />
                  <span>
                    {isSubmitting ? UI_TEXT.rsvp.submittingButton : UI_TEXT.rsvp.submitButton}
                  </span>
                </button>

                <button
                  type="button"
                  onClick={handleWhatsAppFallback}
                  className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[#1B6B3A]/45 bg-[#1B6B3A]/10 px-4 text-xs font-semibold text-[#15572F] transition active:scale-[0.98]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>{UI_TEXT.rsvp.whatsappFallback}</span>
                </button>
              </div>
            </form>
          )}
        </OrnateCard>
      </div>
    </section>
  );
}
