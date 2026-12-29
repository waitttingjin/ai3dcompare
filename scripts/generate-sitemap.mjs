import { writeFileSync } from "node:fs";

const origin = "https://ai3dcompare.com";
const lastmod = "2026-12-29";
const paths = [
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
];

function localized(locale, path) {
  if (locale === "en") return path;
  if (path === "/") return `/${locale}`;
  return `/${locale}${path}`;
}

function abs(path) {
  return new URL(path, origin).href.replace(/\/$/, path === "/" ? "/" : "");
}

function urlEntry(locPath, pagePath) {
  const en = abs(localized("en", pagePath));
  const ja = abs(localized("ja", pagePath));
  const zh = abs(localized("zh", pagePath));
  return `  <url>
    <loc>${abs(locPath)}</loc>
    <lastmod>${lastmod}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${en}"/>
    <xhtml:link rel="alternate" hreflang="ja" href="${ja}"/>
    <xhtml:link rel="alternate" hreflang="zh-Hans" href="${zh}"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${en}"/>
  </url>`;
}

const urls = [];
for (const pagePath of paths) {
  urls.push(urlEntry(localized("en", pagePath), pagePath));
  urls.push(urlEntry(localized("ja", pagePath), pagePath));
  urls.push(urlEntry(localized("zh", pagePath), pagePath));
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join("\n")}
</urlset>
`;

writeFileSync(new URL("../public/sitemap.xml", import.meta.url), xml);
console.log(`Wrote ${urls.length} sitemap URLs`);
