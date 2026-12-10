import type { WeddingConfig } from "@/lib/types";
import { aayushWedsNisha } from "./aayush-weds-nisha";
import { devanshWedsKruti } from "./devansh-weds-kruti";
import { harshalWedsMansi } from "./harshal-weds-mansi";
import { kirtanWedsDiya } from "./kirtan-weds-diya";
import { parthWedsDhara } from "./parth-weds-dhara";
import { rahulWedsPriya } from "./rahul-weds-priya";
import { yashWedsHeli } from "./yash-weds-heli";

const WEDDING_LIST: WeddingConfig[] = [
  rahulWedsPriya,
  kirtanWedsDiya,
  yashWedsHeli,
  aayushWedsNisha,
  devanshWedsKruti,
  parthWedsDhara,
  harshalWedsMansi,
];

export const WEDDINGS_BY_SLUG: Record<string, WeddingConfig> = Object.fromEntries(
  WEDDING_LIST.map((wedding) => [wedding.slug, wedding])
);

export function getWeddingBySlug(slug: string): WeddingConfig | null {
  return WEDDINGS_BY_SLUG[slug] ?? null;
}

export function getAllWeddings(): WeddingConfig[] {
  return WEDDING_LIST;
}

export function getAllWeddingSlugs(): string[] {
  return WEDDING_LIST.map((w) => w.slug);
}
