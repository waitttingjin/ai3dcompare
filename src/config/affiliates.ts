/**
 * Affiliate destinations used by CTA buttons.
 * Replace the href values after tracking links are issued.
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
  "3dAiStudio": {
    name: "3D AI Studio",
    href: "https://go.3daistudio.com/partner-t38pz",
    label: "Open 3D AI Studio",
  },
  hyper3dRodin: {
    name: "Hyper3D (Rodin)",
    href: "https://hyper3d.ai/a/UD4SQUJY",
    label: "Open Hyper3D Rodin",
  },
} as const;

export type AffiliateVendor = keyof typeof affiliates;

export const affiliateRel = "sponsored noopener";
export const studioAffiliateRel = "sponsored noopener noreferrer";
export const rodinAffiliateRel = "sponsored noopener noreferrer";
