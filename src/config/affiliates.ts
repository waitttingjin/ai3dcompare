/**
 * Affiliate destinations used by CTA buttons.
 * Replace the href values after Impact / Meshy tracking links are issued.
 * Keep rel="sponsored noopener" on every outbound affiliate anchor.
 */
export const affiliates = {
  meshy: {
    name: "Meshy AI",
    href: "https://www.meshy.ai/",
    label: "Open Meshy AI",
  },
  tripo: {
    name: "Tripo AI",
    href: "https://www.tripo3d.ai/",
    label: "Open Tripo AI",
  },
} as const;

export const affiliateRel = "sponsored noopener";
