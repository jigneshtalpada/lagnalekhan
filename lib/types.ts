export type ThemeVariant =
  | "kumkum-royal"
  | "haldi-mehndi"
  | "patola-magenta"
  | "peacock-morpankh"
  | "bandhani-saffron"
  | "mogra-chandan"
  | "navratri-neela";

export interface PhotoAsset {
  src: string;
  alt: string;
  blurDataURL: string;
  width: number;
  height: number;
}

export interface PersonProfile {
  firstName: string;
  fullName: string;
  relationTag: string;
  parents: string;
  grandparents?: string;
  city: string;
  intro: string;
  photo: PhotoAsset;
}

export type EventIconKey =
  | "ganesh"
  | "mandap"
  | "mehndi"
  | "haldi"
  | "garba"
  | "baraat"
  | "jaimala"
  | "hastmelap"
  | "pheras"
  | "bhojan"
  | "vidai";

export interface WeddingEvent {
  id: string;
  dayGroup: 1 | 2 | 3;
  dayTitle: string;
  title: string;
  subtitle: string;
  dateISO: string; // YYYY-MM-DD
  startTime24: string; // HH:mm
  endTime24: string; // HH:mm
  displayDate: string;
  displayTime: string;
  venueName: string;
  venueAddress: string;
  mapsUrl: string;
  dressCode?: string;
  icon: EventIconKey;
  isMuhuratHighlight?: boolean;
}

export interface WeddingVenue {
  name: string;
  tagline: string;
  address: string;
  landmark: string;
  city: string;
  lat: number;
  lng: number;
  googleMapsUrl: string;
  googleMapsEmbedUrl: string;
}

export interface GalleryItem extends PhotoAsset {
  id: string;
  caption: string;
  tag: string;
}

export interface StoryMilestone {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
  badge: "spark" | "ring" | "mandap";
}

export interface FamilyGroup {
  title: string;
  members: string[];
}

export interface DilniVaatNote {
  quote: string;
  from: string;
}

export interface WishEntry {
  id: string;
  name: string;
  relation?: string;
  message: string;
  createdAt: string;
}

export interface HospitalityInfo {
  stayName: string;
  stayAddress: string;
  checkInNote: string;
  transportNote: string;
  coordinatorName: string;
  coordinatorPhone: string;
}

export interface LiveStreamInfo {
  enabled: boolean;
  title: string;
  subtitle: string;
  scheduledNote: string;
  streamUrl: string;
}

export interface ShagunNoteInfo {
  title: string;
  message: string;
  note: string;
}

export interface VideoReelInfo {
  title: string;
  subtitle: string;
  durationLabel: string;
  youtubeUrl?: string;
}

export interface WeddingConfig {
  slug: string;
  theme: ThemeVariant;
  themeLabel: string;
  themeDescription: string;
  coupleDisplayTitle: string;
  groom: PersonProfile;
  bride: PersonProfile;
  weddingDateISO: string;
  weddingDateDisplay: string;
  weddingCityDisplay: string;
  muhuratLabel: string;
  shlok: string;
  blessingsHeading: string;
  invitationQuote: string;
  invitationBody: string;
  presenceLine: string;
  nimantrakLine: string;
  darshanabhilashiLine: string;
  events: WeddingEvent[];
  venue: WeddingVenue;
  hospitality?: HospitalityInfo;
  liveStream?: LiveStreamInfo;
  shagunNote?: ShagunNoteInfo;
  videoReel?: VideoReelInfo;
  gallery: GalleryItem[];
  story?: StoryMilestone[];
  familyGroups: FamilyGroup[];
  dilniVaat: DilniVaatNote[];
  initialWishes: WishEntry[];
  musicUrl: string;
  musicTitle: string;
  whatsappNumber: string;
  rsvpDeadlineDisplay: string;
  rsvpEnabled: boolean;
  wishesEnabled: boolean;
  footerBlessing: string;
}
