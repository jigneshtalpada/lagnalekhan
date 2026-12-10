"use client";

import React from "react";
import Link from "next/link";
import { Heart, MessageCircle, RotateCcw } from "lucide-react";
import { UI_TEXT } from "@/data/i18n";
import type { WeddingConfig } from "@/lib/types";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { useInvitation } from "@/components/frame/ScrollContext";
import { KalashMotif, OmIcon } from "@/components/motifs/SacredSymbols";
import { ThemeBackdropPattern } from "@/components/motifs/ThemeDecor";
import { Toran } from "@/components/motifs/Toran";

export function FooterSection({ wedding }: { wedding: WeddingConfig }) {
  const { replayGate } = useInvitation();

  const orderUrl = buildWhatsAppUrl(UI_TEXT.landing.whatsappOrderMessage, wedding.whatsappNumber);

  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[var(--theme-primary-deep)] to-[var(--theme-footer-end)] pb-24 pt-2 text-center text-[#FFF8EC]">
      <ThemeBackdropPattern theme={wedding.theme} className="opacity-22" />
      <Toran variant="compact" className="relative z-10" />

      <div className="relative z-10 mx-auto max-w-[360px] px-5 pt-4">
        <div className="flex items-center justify-center gap-3">
          <KalashMotif className="h-10 w-9 opacity-90" />
          <OmIcon className="h-10 w-10 text-[#F3DE8A]" />
          <KalashMotif className="h-10 w-9 opacity-90" />
        </div>

        <h2 className="font-gu-display text-gold-gradient-light mt-3 text-xl">
          {UI_TEXT.footer.thankYouTitle}
        </h2>
        <p className="font-gu-body mt-1.5 text-xs text-[#F3DE8A]/85">{wedding.footerBlessing}</p>

        <div className="mt-5 flex flex-col gap-2.5">
          <a
            href={orderUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-[#F3DE8A]/60 bg-[#1B6B3A] px-4 text-xs font-semibold text-white shadow-md transition active:scale-95"
          >
            <MessageCircle className="h-4 w-4" />
            <span>{UI_TEXT.footer.createYoursCta}</span>
          </a>

          <button
            type="button"
            onClick={replayGate}
            className="mx-auto inline-flex min-h-[44px] items-center gap-1.5 px-3 text-xs text-[#F3DE8A]/80 underline decoration-[#C9A227]/40 underline-offset-4 transition active:text-white"
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>{UI_TEXT.footer.replayEnvelope}</span>
          </button>

          <Link
            href={`/admin?slug=${encodeURIComponent(wedding.slug)}`}
            className="mx-auto inline-flex min-h-[44px] items-center gap-1.5 px-3 text-[11px] text-[#FFF8EC]/70 underline decoration-[#C9A227]/35 underline-offset-4 transition active:text-white"
          >
            <span>{UI_TEXT.footer.adminLink}</span>
          </Link>
        </div>

        <div className="mt-6 border-t border-[#C9A227]/25 pt-4 text-[11px] text-[#FFF8EC]/75">
          <p className="inline-flex items-center gap-1">
            <span>{UI_TEXT.footer.madeWithLove}</span>
            <Heart className="h-3 w-3 fill-[#B3122B] text-[#B3122B]" />
            <Link href="/" className="font-semibold text-[#F3DE8A] underline underline-offset-2">
              lagnalekhan.in
            </Link>
          </p>
        </div>
      </div>
    </footer>
  );
}
