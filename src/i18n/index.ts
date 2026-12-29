import type { Locale } from "../lib/locale";
import { en } from "./en";
import { ja } from "./ja";
import { zh } from "./zh";
import type { SiteCopy } from "./types";

const copies: Record<Locale, SiteCopy> = { en, ja, zh };

export function getCopy(locale: Locale): SiteCopy {
  return copies[locale];
}

export type { SiteCopy, UiCopy } from "./types";
