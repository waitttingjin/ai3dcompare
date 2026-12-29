import { copyFileSync, mkdirSync } from "node:fs";

for (const locale of ["ja", "zh"]) {
  mkdirSync(`dist/${locale}`, { recursive: true });
  copyFileSync(`dist/${locale}.html`, `dist/${locale}/index.html`);
}
