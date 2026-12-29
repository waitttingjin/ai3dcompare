/**
 * Dual analytics IDs for the static site.
 *
 * Prefer Cloudflare Pages / local env vars:
 *   PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
 *   PUBLIC_CF_BEACON_TOKEN=your-cloudflare-web-analytics-token
 *
 * If you are not using env vars, paste the IDs directly on the two lines below:
 *   export const GA4_MEASUREMENT_ID = "G-XXXXXXXXXX";
 *   export const CLOUDFLARE_BEACON_TOKEN = "your-cloudflare-web-analytics-token";
 *
 * Leave either value empty to omit that vendor's script entirely.
 */
export const GA4_MEASUREMENT_ID = import.meta.env.PUBLIC_GA4_MEASUREMENT_ID ?? "";

export const CLOUDFLARE_BEACON_TOKEN = import.meta.env.PUBLIC_CF_BEACON_TOKEN ?? "";
