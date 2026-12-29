import type { Locale } from "../lib/locale";

export interface SponsorCard {
  id: string;
  active: boolean;
  name: string;
  href: string;
  startingPrice: string;
  costLine: string;
  tags: string[];
  highlights: Record<Locale, string[]>;
}

/**
 * Optional native homepage sponsor cards.
 * Keep this array empty, or leave every item `active: false`, until a real sponsor is booked.
 * Inactive or empty configs render nothing — no placeholder boxes.
 */
export const sponsors: SponsorCard[] = [];

export function activeSponsors(): SponsorCard[] {
  return sponsors.filter((sponsor) => sponsor.active);
}
