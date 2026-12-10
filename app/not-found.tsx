"use client";

import React from "react";
import Link from "next/link";
import { Home, Sparkles } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import { MobileFrame } from "@/components/frame/MobileFrame";
import { PersistentControls } from "@/components/frame/PersistentControls";
import { InvitationProvider } from "@/components/frame/ScrollContext";
import { OrnateCard } from "@/components/motifs/OrnateCard";
import { KalashMotif } from "@/components/motifs/SacredSymbols";
import { Toran } from "@/components/motifs/Toran";

function NotFoundInner() {
  return (
    <main className="flex min-h-dvh flex-col justify-between bg-[var(--theme-bg)] pb-12">
      <div className="pt-12">
        <Toran variant="compact" />
      </div>

      <div className="px-5">
        <OrnateCard withWatermark className="text-center">
          <KalashMotif className="mx-auto h-14 w-12" />
          <p className="font-gu-display text-gold-gradient mt-2 text-4xl">
            {UI_TEXT.notFound.code}
          </p>
          <h1 className="font-gu-serif mt-2 text-lg font-bold text-[var(--theme-primary-deep)]">
            {UI_TEXT.notFound.title}
          </h1>
          <p className="font-gu-body mt-2 text-xs text-[var(--theme-text-muted)]">
            {UI_TEXT.notFound.description}
          </p>

          <div className="mt-6 space-y-2.5">
            <Link
              href="/rahul-weds-priya"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl bg-[var(--theme-primary)] px-4 text-xs font-semibold text-[#FFF8EC] transition active:scale-95"
            >
              <Sparkles className="h-4 w-4" />
              <span>{UI_TEXT.notFound.viewSample}</span>
            </Link>

            <Link
              href="/"
              className="flex min-h-[44px] w-full items-center justify-center gap-2 rounded-xl border border-[var(--theme-border)] bg-[var(--theme-surface)] px-4 text-xs font-semibold text-[var(--theme-primary-deep)] transition active:scale-95"
            >
              <Home className="h-4 w-4" />
              <span>{UI_TEXT.notFound.backHome}</span>
            </Link>
          </div>
        </OrnateCard>
      </div>

      <div />
    </main>
  );
}

export default function NotFoundPage() {
  return (
    <InvitationProvider theme="kumkum-royal" defaultGateOpen>
      <MobileFrame
        theme="kumkum-royal"
        coupleTitle={UI_TEXT.brandName}
        subtitle={UI_TEXT.brandTagline}
        overlay={
          <PersistentControls
            coupleTitle="લગ્નલેખન"
            showMusic={false}
            showNavDots={false}
            showBackHome={false}
          />
        }
      >
        <NotFoundInner />
      </MobileFrame>
    </InvitationProvider>
  );
}
