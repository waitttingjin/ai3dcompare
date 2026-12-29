export const locales = ["en", "ja", "zh"] as const;
export type Locale = (typeof locales)[number];

export const htmlLang: Record<Locale, string> = {
  en: "en",
  ja: "ja",
  zh: "zh-Hans",
};

export const hreflang: Record<Locale, string> = {
  en: "en",
  ja: "ja",
  zh: "zh-Hans",
};

export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  ja: "ja_JP",
  zh: "zh_CN",
};

export const pagePaths = [
  "/",
  "/meshy-ai-pricing",
  "/tripo-ai-pricing",
  "/3d-ai-studio-pricing",
  "/hyper3d-rodin-pricing",
  "/meshy-vs-tripo",
  "/rodin-vs-meshy",
  "/rodin-vs-tripo",
  "/3d-ai-studio-vs-meshy",
  "/3d-ai-studio-vs-tripo",
  "/about",
  "/contact",
  "/privacy",
  "/terms",
  "/affiliate-disclosure",
  "/price-watch",
  "/commercial-use",
  "/submit",
  "/advertise",
] as const;

export const comparisonPaths = [
  "/meshy-vs-tripo",
  "/rodin-vs-meshy",
  "/rodin-vs-tripo",
  "/3d-ai-studio-vs-meshy",
  "/3d-ai-studio-vs-tripo",
] as const;

export type ComparisonPath = (typeof comparisonPaths)[number];

export type PagePath = (typeof pagePaths)[number];

export function isLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

export function localePrefix(locale: Locale): string {
  return locale === "en" ? "" : `/${locale}`;
}

export function localizedPath(locale: Locale, path: PagePath | string): string {
  const normalized = path === "/" ? "/" : path.replace(/\/$/, "");
  const prefix = localePrefix(locale);
  if (normalized === "/") return prefix || "/";
  return `${prefix}${normalized}`;
}

export function stripLocalePrefix(pathname: string): PagePath {
  const clean = pathname.replace(/\.html$/, "").replace(/\/index$/, "").replace(/\/$/, "") || "/";
  const withoutLocale = clean.replace(/^\/(ja|zh)(?=\/|$)/, "") || "/";
  return (pagePaths.includes(withoutLocale as PagePath) ? withoutLocale : "/") as PagePath;
}

export function detectLocale(pathname: string): Locale {
  const clean = pathname.replace(/\.html$/, "");
  if (clean === "/ja" || clean.startsWith("/ja/")) return "ja";
  if (clean === "/zh" || clean.startsWith("/zh/")) return "zh";
  return "en";
}

export function absoluteUrl(path: string): string {
  return new URL(path, "https://ai3dcompare.com").href;
}

export function numberLocale(locale: Locale): string {
  if (locale === "ja") return "ja-JP";
  if (locale === "zh") return "zh-CN";
  return "en-US";
}
