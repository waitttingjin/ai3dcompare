/**
 * Dual analytics IDs for the static site.
 *
 * Prefer Cloudflare Pages / local env vars:
 *   PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
 *   PUBLIC_CF_BEACON_TOKEN=your-cloudflare-web-analytics-token
 *
 * GA4 stays empty until a real G- ID is provided:
 *   export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";
 *
 * Cloudflare Web Analytics uses the ai3dcompare.pages.dev token by default.
 * Override it with PUBLIC_CF_BEACON_TOKEN when needed.
 *
 * Leave GA4 empty to omit that vendor's script entirely.
 */
export const GA4_MEASUREMENT_ID = import.meta.env.PUBLIC_GA4_MEASUREMENT_ID ?? "";

export const CLOUDFLARE_BEACON_TOKEN =
  import.meta.env.PUBLIC_CF_BEACON_TOKEN ?? "3b6dbecbb98947bd872300ad05cb5536";
