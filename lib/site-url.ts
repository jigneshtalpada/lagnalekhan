export const SITE_NAME = "લગ્નલેખન (lagnalekhan.in)";
export const FALLBACK_SITE_URL = "https://lagnalekhan.in";

function normalizeOrigin(raw: string): string {
  const trimmed = raw.trim().replace(/\/+$/, "");
  if (!trimmed) return FALLBACK_SITE_URL;
  if (/^https?:\/\//i.test(trimmed)) return trimmed;
  return `https://${trimmed}`;
}

/**
 * Resolve the canonical site origin at build/runtime without requiring manual env setup on Vercel.
 */
export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeOrigin(explicit);

  const vercelProd = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercelProd) return normalizeOrigin(vercelProd);

  const vercelUrl = process.env.VERCEL_URL?.trim();
  if (vercelUrl) return normalizeOrigin(vercelUrl);

  return FALLBACK_SITE_URL;
}

/**
 * Resolve origin from incoming request headers when NEXT_PUBLIC_SITE_URL is not explicitly configured.
 */
export function resolveRequestOrigin(headerStore: { get(name: string): string | null }): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return normalizeOrigin(explicit);

  const rawHost =
    headerStore.get("x-forwarded-host")?.split(",")[0]?.trim() ||
    headerStore.get("host")?.trim();

  if (rawHost) {
    const isLocal = /^(localhost|127\.0\.0\.1)(:\d+)?$/i.test(rawHost);
    const proto =
      headerStore.get("x-forwarded-proto")?.split(",")[0]?.trim() ||
      (isLocal ? "http" : "https");
    return `${proto}://${rawHost}`;
  }

  return getSiteUrl();
}
