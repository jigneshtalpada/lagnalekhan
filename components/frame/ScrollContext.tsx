"use client";

import React, { createContext, useCallback, useContext, useEffect, useRef, useState } from "react";
import type { ThemeVariant } from "@/lib/types";

type FontScale = "normal" | "large";

interface InvitationContextValue {
  theme: ThemeVariant;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
  activeSection: string;
  setActiveSection: (id: string) => void;
  scrollToSection: (id: string) => void;
  gateOpen: boolean;
  openGate: (withMusic: boolean) => void;
  startMusic: () => void;
  replayGate: () => void;
  musicPlaying: boolean;
  toggleMusic: () => void;
  musicReady: boolean;
  guestName: string | null;
  fontScale: FontScale;
  toggleFontScale: () => void;
}

const InvitationContext = createContext<InvitationContextValue | null>(null);
const FONT_SCALE_KEY = "lagnalekhan_font_scale_v1";

interface InvitationProviderProps {
  children: React.ReactNode;
  theme?: ThemeVariant;
  musicUrl?: string;
  defaultGateOpen?: boolean;
}

export function InvitationProvider({
  children,
  theme = "kumkum-royal",
  musicUrl,
  defaultGateOpen = false,
}: InvitationProviderProps) {
  const [activeSection, setActiveSection] = useState<string>("hero");
  const [gateOpen, setGateOpen] = useState<boolean>(defaultGateOpen);
  const [musicPlaying, setMusicPlaying] = useState<boolean>(false);
  const [musicReady, setMusicReady] = useState<boolean>(false);
  const [guestName, setGuestName] = useState<string | null>(null);
  const [fontScale, setFontScale] = useState<FontScale>("normal");

  const scrollContainerRef = useRef<HTMLDivElement | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const audioSrcRef = useRef<string | undefined>(undefined);
  const programmaticRafRef = useRef<number | null>(null);

  useEffect(() => {
    if (typeof document !== "undefined") {
      document.documentElement.lang = "gu";
    }
    if (typeof window !== "undefined") {
      const params = new URLSearchParams(window.location.search);
      if (params.get("open") === "1") {
        setGateOpen(true);
      }
      const rawGuest = params.get("guest") ?? params.get("to");
      if (rawGuest) {
        const cleaned = rawGuest.trim().slice(0, 60);
        if (cleaned) setGuestName(cleaned);
      }
      try {
        const savedScale = window.localStorage.getItem(FONT_SCALE_KEY);
        if (savedScale === "large" || savedScale === "normal") {
          setFontScale(savedScale);
        }
      } catch {
        // Ignore storage error
      }
    }
  }, []);

  useEffect(() => {
    return () => {
      if (programmaticRafRef.current !== null) {
        cancelAnimationFrame(programmaticRafRef.current);
      }
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
        audioRef.current = null;
        audioSrcRef.current = undefined;
      }
    };
  }, []);

  useEffect(() => {
    if (audioRef.current && audioSrcRef.current !== musicUrl) {
      audioRef.current.pause();
      audioRef.current.src = "";
      audioRef.current = null;
      audioSrcRef.current = undefined;
      setMusicPlaying(false);
      setMusicReady(false);
    }
  }, [musicUrl]);

  const toggleFontScale = useCallback(() => {
    setFontScale((prev) => {
      const next: FontScale = prev === "normal" ? "large" : "normal";
      try {
        window.localStorage.setItem(FONT_SCALE_KEY, next);
      } catch {
        // Ignore storage error
      }
      return next;
    });
  }, []);

  const ensureAudio = useCallback(() => {
    if (!musicUrl || typeof window === "undefined") return null;
    if (!audioRef.current || audioSrcRef.current !== musicUrl) {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current.src = "";
      }
      const audio = new Audio(musicUrl);
      audio.loop = true;
      audio.preload = "none";
      audio.volume = 0.35;
      audio.addEventListener("canplaythrough", () => setMusicReady(true));
      audio.addEventListener("ended", () => setMusicPlaying(false));
      audioRef.current = audio;
      audioSrcRef.current = musicUrl;
    }
    return audioRef.current;
  }, [musicUrl]);

  const startAudioPlayback = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return;
    try {
      await audio.play();
      setMusicPlaying(true);
      setMusicReady(true);
    } catch {
      setMusicPlaying(false);
    }
  }, [ensureAudio]);

  const toggleMusic = useCallback(async () => {
    const audio = ensureAudio();
    if (!audio) return;
    if (musicPlaying) {
      audio.pause();
      setMusicPlaying(false);
    } else {
      await startAudioPlayback();
    }
  }, [ensureAudio, musicPlaying, startAudioPlayback]);

  const openGate = useCallback(
    (withMusic: boolean) => {
      setGateOpen(true);
      if (withMusic && musicUrl) {
        void startAudioPlayback();
      }
    },
    [musicUrl, startAudioPlayback]
  );

  const replayGate = useCallback(() => {
    if (programmaticRafRef.current !== null) {
      cancelAnimationFrame(programmaticRafRef.current);
      programmaticRafRef.current = null;
    }
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTop = 0;
    }
    setGateOpen(false);
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const container = scrollContainerRef.current;
    if (!container) return;
    const targetEl = container.querySelector<HTMLElement>(`#${id}`);
    if (!targetEl) return;

    setActiveSection(id);

    if (programmaticRafRef.current !== null) {
      cancelAnimationFrame(programmaticRafRef.current);
      programmaticRafRef.current = null;
    }

    const startY = container.scrollTop;
    const containerTop = container.getBoundingClientRect().top;
    const targetTop = targetEl.getBoundingClientRect().top;
    const destY = Math.max(
      0,
      Math.min(container.scrollHeight - container.clientHeight, startY + (targetTop - containerTop))
    );

    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion || Math.abs(destY - startY) < 2) {
      container.scrollTop = destY;
      return;
    }

    const durationMs = 640;
    const startTime = performance.now();
    const easeInOutCubic = (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;

    const tick = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(1, elapsed / durationMs);
      container.scrollTop = startY + (destY - startY) * easeInOutCubic(progress);
      if (progress < 1) {
        programmaticRafRef.current = requestAnimationFrame(tick);
      } else {
        programmaticRafRef.current = null;
      }
    };

    programmaticRafRef.current = requestAnimationFrame(tick);
  }, []);

  return (
    <InvitationContext.Provider
      value={{
        theme,
        scrollContainerRef,
        activeSection,
        setActiveSection,
        scrollToSection,
        gateOpen,
        openGate,
        startMusic: () => {
          if (musicUrl) void startAudioPlayback();
        },
        replayGate,
        musicPlaying,
        toggleMusic,
        musicReady,
        guestName,
        fontScale,
        toggleFontScale,
      }}
    >
      {children}
    </InvitationContext.Provider>
  );
}

export function useInvitation() {
  const ctx = useContext(InvitationContext);
  if (!ctx) {
    throw new Error("useInvitation must be used within InvitationProvider");
  }
  return ctx;
}
