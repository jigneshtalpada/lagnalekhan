"use client";

import React from "react";
import type { WeddingConfig } from "@/lib/types";
import { MobileFrame } from "@/components/frame/MobileFrame";
import { PersistentControls } from "@/components/frame/PersistentControls";
import { InvitationProvider } from "@/components/frame/ScrollContext";
import { BlessingsSection } from "./BlessingsSection";
import { CountdownSection } from "./CountdownSection";
import { CoupleSection } from "./CoupleSection";
import { EventsSection } from "./EventsSection";
import { FamilySection } from "./FamilySection";
import { FooterSection } from "./FooterSection";
import { GallerySection } from "./GallerySection";
import { HeroSection } from "./HeroSection";
import { HospitalityLiveSection } from "./HospitalityLiveSection";
import { OpeningGate } from "./OpeningGate";
import { RsvpSection } from "./RsvpSection";
import { StorySection } from "./StorySection";
import { VenueSection } from "./VenueSection";
import { WishesSection } from "./WishesSection";

export function WeddingInvitationView({ wedding }: { wedding: WeddingConfig }) {
  return (
    <InvitationProvider theme={wedding.theme} musicUrl={wedding.musicUrl}>
      <MobileFrame
        theme={wedding.theme}
        themeLabel={wedding.themeLabel}
        coupleTitle={wedding.coupleDisplayTitle}
        subtitle={wedding.weddingDateDisplay}
        overlay={
          <>
            <PersistentControls
              coupleTitle={wedding.coupleDisplayTitle}
              slug={wedding.slug}
              musicLabel={wedding.musicTitle}
              showMusic
              showNavDots
              showBackHome
            />
            <OpeningGate wedding={wedding} />
          </>
        }
      >
        <main>
          <HeroSection wedding={wedding} />
          <BlessingsSection wedding={wedding} />
          <CoupleSection wedding={wedding} />
          <CountdownSection wedding={wedding} />
          <EventsSection wedding={wedding} />
          <VenueSection wedding={wedding} />
          <HospitalityLiveSection wedding={wedding} />
          <GallerySection wedding={wedding} />
          <StorySection wedding={wedding} />
          <RsvpSection wedding={wedding} />
          <WishesSection wedding={wedding} />
          <FamilySection wedding={wedding} />
          <FooterSection wedding={wedding} />
        </main>
      </MobileFrame>
    </InvitationProvider>
  );
}
