# AI 3D Compare

Directory and real-cost comparison hub for heavy-compute AI 3D generators, launching on [ai3dcompare.com](https://ai3dcompare.com). The public site ships in English, Japanese (`/ja/`), and Simplified Chinese (`/zh/`).

Coverage includes **Meshy AI**, **Tripo AI**, **3D AI Studio**, and **Hyper3D (Rodin)**. Pages and the homepage calculator read from one verified snapshot: [`data/pricing-snapshot.json`](data/pricing-snapshot.json) (`Last verified: Dec 29, 2026`). The public site ships English, Japanese (`/ja/`), and Simplified Chinese (`/zh/`) for every guide.

This repository is a static Astro site. `npm run build` writes HTML to `dist/` for Cloudflare Pages. Trust pages include `/about`, `/affiliate-disclosure`, `/privacy`, and `/terms`. High-intent guides include `/price-watch` and `/commercial-use`. `/llms.txt` summarizes the verified December 2026 snapshot for AI search.

## Local development

```bash
npm install
npm run dev
```

Open the local URL Astro prints (usually `http://localhost:4321`).

## Production build

```bash
npm run build
npm run preview
```

Confirm `dist/` contains `index.html`, the guide pages, `sitemap.xml`, and `robots.txt`.

## Cloudflare Pages deployment

1. Push this repository to GitHub (`waitttingjin/ai3dcompare`).
2. In the Cloudflare dashboard, open **Workers & Pages** → **Create** → **Pages** → **Connect to Git**.
3. Select `waitttingjin/ai3dcompare`.
4. Use these build settings:
   - Framework preset: **Astro**
   - Build command: `npm run build`
   - Build output directory: `dist`
   - Root directory: `/`
   - Node.js version: 22
5. Deploy, then add the custom domain `ai3dcompare.com` (and `www` if you want a redirect).
6. After the first production deploy, submit `https://ai3dcompare.com/sitemap.xml` in Google Search Console and Bing Webmaster Tools.

Optional Wrangler upload of a local build:

```bash
npx wrangler pages deploy dist --project-name ai3dcompare
```

Affiliate destinations live in [`src/config/affiliates.ts`](src/config/affiliates.ts). Replace the placeholder vendor URLs after Impact and Meshy tracking links are issued. Keep `rel="sponsored noopener"` on those anchors.

## 90-day launch checklist

- [ ] Week 1: ship the 8-page MVP (home, Meshy pricing, Tripo pricing, Meshy vs Tripo, about, contact, privacy, affiliate disclosure).
- [ ] Week 1: confirm `npm run build` and Cloudflare Pages production deploy on `ai3dcompare.com`.
- [ ] Week 1: replace affiliate placeholders in `src/config/affiliates.ts`.
- [ ] Week 2: verify Google Search Console and Bing Webmaster Tools; submit the sitemap.
- [ ] Week 2: open Payoneer, complete W-8BEN, and connect the US receiving account.
- [ ] Week 2: apply to Impact for Tripo AI and confirm Meshy payout method in the affiliate dashboard.
- [ ] Weeks 3–12: publish 2 new pages per week (tool expansions, workflow costs, credit explainers).
- [ ] Weekly: run the new-SaaS affiliate discovery SOP in [`docs/PLAN.md`](docs/PLAN.md).
- [ ] Recheck Meshy and Tripo meters before changing any published number.
- [ ] Day 90: stop-loss or scale review against traffic, rankings, and approved commissions.

The full 90-day execution plan is in [`docs/PLAN.md`](docs/PLAN.md).
