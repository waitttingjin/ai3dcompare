/**
 * Dual analytics IDs for the static site.
 *
 * Prefer Cloudflare Pages / local env vars:
 *   PUBLIC_GA4_MEASUREMENT_ID=G-XXXXXXXXXX
 *   PUBLIC_CF_BEACON_TOKEN=your-cloudflare-web-analytics-token
 *
 * GA4 defaults to the production Web stream ID and can be overridden with
 * PUBLIC_GA4_MEASUREMENT_ID.
 *
 * Cloudflare Web Analytics uses the ai3dcompare.pages.dev token by default.
 * Override it with PUBLIC_CF_BEACON_TOKEN when needed.
 */
export const GA4_MEASUREMENT_ID =
  import.meta.env.PUBLIC_GA4_MEASUREMENT_ID ?? "G-KFYY46ZJ96";

export const CLOUDFLARE_BEACON_TOKEN =
  import.meta.env.PUBLIC_CF_BEACON_TOKEN ?? "3b6dbecbb98947bd872300ad05cb5536";
