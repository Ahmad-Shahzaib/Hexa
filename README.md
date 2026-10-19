# HEXSA — Next.js Multi-page Website

Reference: https://hexsa.softsuitetech.com/switch-sample/

## Installation

Requirements: Node 20.9+ / Node 22 recommended.

```bash
npm install
npm run dev
# open http://localhost:3000
npm run typecheck
npm run build
npm run start
```

## Routes

- `/` homepage with screenshot-matched section order, equipment photography, CFM calculator and consultation form
- `/products`, `/products/[slug]` catalogue, category search, 9 individual pages
- `/blog`, `/blog/[slug]` three clearly labelled editorial *draft* articles
- `/contact`, `/about`, `/projects`, `/privacy`
- `/sitemap.xml`, `/robots.txt`, custom 404

## Media and reference constraints

The supplied 514 × 2048 screenshot was the only image source accessible. The live reference URL could not be accessed in this working environment. The 11 WEBP equipment images in `public/assets` are **cropped and enlarged from the supplied screenshot**, not original high-definition assets. Crops are faithful to the screenshots but quality is necessarily limited. Replace with licensed originals before production launch. Logo is a typographic approximation (not a downloaded HEX logo). Original web fonts, precise mobile reference, actual scroll effects and full interactive behaviour could not be independently verified. The implementation approximates spacing and colours from the screenshot; pixel-perfect parity **has not been verified**.

## Product, blog and backend integrity

Product data in `src/data/products.ts` is structured and some names are transcribed from the screenshot; detailed specifications/prices/stock are intentionally **not invented**. The three article entries in `src/data/blog.ts` are editorial examples, not published company content. Project case studies are not fabricated.

`ContactForm.tsx` validates input using React Hook Form + Zod, then transparently indicates that **no backend is connected**. To enable delivery, add a server action or API route, protect against spam, log consent, and display success only after the backend confirms receipt. The email address `info@hex.sa` should also be verified before production use.

The CFM calculator uses `CFM ≈ length × width × height × ACH × 0.588577` when dimensions are in metres, as an illustrative estimate only.

## QA

Please run on a machine with npm registry access if packages are not already installed. `npm run typecheck && npm run build`. Perform manual or Playwright visual checks at 375, 390, 768, 1024, 1280, 1440px, keyboard/accessibility checks and confirm image ownership/business claims before publishing.

## Deployment

`npm run build && npm run start`. Set `NEXT_PUBLIC_SITE_URL` to the verified production domain. Use a production backend for contact and company-approved content before going live.


## Arabic + English update (October 2026)
- Arabic is default: `<html lang="ar" dir="rtl">`; the navbar language selector switches Arabic/English, updates `lang`/`dir`, and remembers the preference in localStorage.
- Arabic home headings, marketing copy, contact address and warranty language are adapted from publicly indexed `https://hex.sa/` pages. Product source URLs are stored in `src/data/products.ts`.
- The exact `hexsa.softsuitetech.com/switch-sample/` demo was not accessible, so the screenshot continues to be the only visual reference. Existing image assets are **screenshot crops**, NOT verified original full-resolution HEX assets.
- Arabic is implemented on the homepage, navbar, footer, catalogue, product detail and about page. The auxiliary Projects, Blog, Contact, and Privacy pages still contain some earlier English text and require complete source-confirmed localization. The airflow calculator and enquiry form interface likewise need Arabic labels.
- Some English copy and example blog content from the earlier demo is not verified original HEX website text. Do not publish those as official content.
- Use `npm install`, `npm run typecheck`, and `npm run build` to validate on a network-enabled machine. The environment here cannot complete npm installation.
"# Hexa" 
