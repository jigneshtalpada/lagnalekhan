"use client";

import React, { useState } from "react";
import { HeartHandshake, Sparkles } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig, WishEntry } from "@/lib/types";
import { GoldHeading } from "@/components/motifs/GoldHeading";

export function WishesSection({ wedding }: { wedding: WeddingConfig }) {
  const [wishes, setWishes] = useState<WishEntry[]>(wedding.initialWishes);
  const [name, setName] = useState("");
  const [relation, setRelation] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const [justPosted, setJustPosted] = useState(false);

  if (!wedding.wishesEnabled) {
    return null;
  }

  const handleAddWish = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim() || sending) return;
    setSending(true);
    setJustPosted(false);

    try {
      const res = await fetch("/api/wishes", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          slug: wedding.slug,
          name: name.trim(),
          relation: relation.trim() || undefined,
          message: message.trim(),
        }),
      });
      const data = (await res.json()) as { wish?: WishEntry };
      const created: WishEntry = data.wish ?? {
        id: `local-${Date.now()}`,
        name: name.trim(),
        relation: relation.trim() || undefined,
        message: message.trim(),
        createdAt: new Date().toISOString(),
      };
      setWishes((prev) => [created, ...prev]);
      setName("");
      setRelation("");
      setMessage("");
      setJustPosted(true);
    } finally {
      setSending(false);
    }
  };

  return (
    <section id="wishes" className="relative bg-[var(--theme-bg-alt)]/55 px-4 py-10">
      <GoldHeading title={UI_TEXT.wishes.sectionTitle} subtitle={UI_TEXT.wishes.sectionSubtitle} />

      <form
        onSubmit={handleAddWish}
        className="mt-4 space-y-2.5 rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-4 shadow-sm"
      >
        <div className="grid grid-cols-2 gap-2">
          <input
            type="text"
            required
            maxLength={60}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={UI_TEXT.wishes.namePlaceholder}
            className="min-h-[44px] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)]"
          />
          <input
            type="text"
            maxLength={50}
            value={relation}
            onChange={(e) => setRelation(e.target.value)}
            placeholder={UI_TEXT.wishes.relationPlaceholder}
            className="min-h-[44px] rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 text-xs text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)]"
          />
        </div>
        <textarea
          rows={2}
          required
          maxLength={260}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder={UI_TEXT.wishes.messagePlaceholder}
          className="w-full rounded-xl border border-[var(--theme-border)] bg-[var(--theme-bg)] px-3 py-2 text-xs text-[var(--theme-text)] outline-none focus:border-[var(--theme-primary)]"
        />
        <button
          type="submit"
          disabled={sending || !name.trim() || !message.trim()}
          className="flex min-h-[44px] w-full items-center justify-center gap-1.5 rounded-xl bg-[var(--theme-primary)] px-4 text-xs font-semibold text-[#FFF8EC] transition active:scale-[0.98] disabled:opacity-55"
        >
          <HeartHandshake className="h-4 w-4" />
          <span>{sending ? UI_TEXT.wishes.sendingButton : UI_TEXT.wishes.sendButton}</span>
        </button>

        {justPosted && (
          <p className="text-center text-[11px] font-semibold text-[#4F6B2C]">
            ✦ {UI_TEXT.wishes.successToast}
          </p>
        )}
      </form>

      <div className="mt-4 space-y-2.5">
        {wishes.map((w) => (
          <article
            key={w.id}
            className="rounded-2xl border border-[var(--theme-border)] bg-[var(--theme-surface)] p-3.5 shadow-sm"
          >
            <div className="flex items-center justify-between gap-2">
              <p className="font-gu-serif text-xs font-bold text-[var(--theme-primary-deep)]">
                {w.name}
              </p>
              {w.relation && (
                <span className="inline-flex items-center gap-1 rounded-full bg-[var(--theme-bg-alt)] px-2 py-0.5 text-[10px] font-medium text-[var(--theme-text-muted)]">
                  <Sparkles className="h-2.5 w-2.5 text-[var(--theme-accent)]" />
                  {w.relation}
                </span>
              )}
            </div>
            <p className="font-gu-body mt-1.5 text-xs text-[var(--theme-text)]">{w.message}</p>
          </article>
        ))}
      </div>
    </section>
  );
}
