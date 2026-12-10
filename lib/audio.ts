import type { ThemeVariant } from "./types";

export interface AudioTrack {
  filename: string;
  url: string;
  title: string;
}

export function encodePublicAudio(filename: string): string {
  return `/audio/${encodeURIComponent(filename)}`;
}

function makeTrack(filename: string, title: string): AudioTrack {
  return {
    filename,
    url: encodePublicAudio(filename),
    title,
  };
}

/**
 * 7 distinct Gujarati wedding songs — one curated track per theme variant.
 */
export const THEME_AUDIO_TRACKS: Record<ThemeVariant, AudioTrack> = {
  "kumkum-royal": makeTrack(
    "Kankotari _ Rushabh Ahir _ Gujarati Wedding Folk Song _ Lagna Geet [UAL7nM2d5rQ].mp3",
    "કંકોતરી • ઋષભ આહીર"
  ),
  "haldi-mehndi": makeTrack(
    "Vela Milan Ni  Jigardan Gadhavi - Yati Upadhyay  Kavya Limaye  Gujarati Wedding Song (1).mp3",
    "વેળા મિલનની • જિગરદાન ગઢવી"
  ),
  "patola-magenta": makeTrack(
    "Laganiya Levaya - Official Song Manish Bhanushali  Rutika Bhrahmbhatt  Gujarati Wedding Song 2024.mp3",
    "લગનિયા લેવાયા • મનીષ ભાનુશાલી"
  ),
  "peacock-morpankh": makeTrack(
    "Mangal Phera (મંગળ ફેરા)  Geeta Rabari  New Gujarati Wedding Song 2025  Official Video.mp3",
    "મંગળ ફેરા • ગીતા રબારી"
  ),
  "bandhani-saffron": makeTrack(
    "આજ મારો વીરો પરણે - Gopal Bharwad  Viral Lagangeet  Aaj Maro Viro Parne.mp3",
    "આજ મારો વીરો પરણે • ગોપાલ ભરવાડ"
  ),
  "mogra-chandan": makeTrack(
    "Milan  The Wedding Song 2025  Deepak Adhikari, Ft. Sharan Kaur  @prateekgandhimusic.mp3",
    "મિલન • દીપક અધિકારી"
  ),
  "navratri-neela": makeTrack(
    "Dhin Dhin _ Aarohi-Tatsat Official Wedding Song _ Aalap-Parth _ Jigrra [qJFPtcK8qBg].mp3",
    "ધીન ધીન • જિગ્રરા & પાર્થ"
  ),
};

/**
 * Default signature anthem for the Home Page (`/`).
 */
export const HOME_AUDIO_TRACK: AudioTrack = THEME_AUDIO_TRACKS["patola-magenta"];
