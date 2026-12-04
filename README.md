# Connect Me – Landing Page

React 18 + TypeScript + Vite 5 + Tailwind CSS 3 landing page (header, landing sections, footer) built from the Figma design.

## Setup

Requires Node.js 18 or newer.

```bash
npm install
npm run dev       # http://localhost:5173
npm run build     # production build in dist/
npm run preview   # serve the build locally
```

## Pages

| Route | Purpose |
| --- | --- |
| `/` | Landing page |
| `/privacy` | Privacy Policy (content: `src/content/privacy.ts`) |
| `/terms` | Terms and Conditions (content: `src/content/terms.ts`) |
| `/contact` | Support email and message form |
| `/delete-account` | Account deletion guide (Google Play / App Store requirement) |

`/privacy` and `/terms` are the URLs the mobile app already links to. The host must serve `index.html` for every path (`vercel.json` does this on Vercel).

## Waitlist API

The three waitlist forms post `{ email, city }` to `POST {VITE_API_URL}/waitlist` (see `src/lib/waitlist.ts`). The API URL defaults to the dev API (`https://api.dev.connectme.appstopworkforce.com`). Set `VITE_API_URL` (see `.env.example`; for Vercel use the project settings) to point the forms at another API, such as production.

## Before launch

Fill in every value in `src/config/site.ts` (company name, address, support/privacy email, dates, deletion period, store URLs). Values in [brackets] show as plain text. The legal pages show a draft banner until `isDraft` is set to `false`; the open review items are listed at the top of `src/content/privacy.ts` and `src/content/terms.ts`.

## Structure

- `src/App.tsx` – routes
- `src/pages/` – one file per route (`Home.tsx` holds desktop scaling, smooth scroll (Lenis) and scroll-reveal)
- `src/components/` – Header, Footer, buttons, forms and shared pieces
- `src/sections/` – one file per landing page section
- `src/assets/icons/` – SVG icons
- `src/lib/reveal.ts` – scroll animation helper
- `public/images/` – images
- `tailwind.config.js` – brand colours, fonts and gradients

## Notes

- The design is drawn at 1920px wide. From 1024px up the layout scales proportionally (capped at 1600px). Below 1024px it switches to the mobile layout.
- Waitlist forms, social links and the store links are still placeholders (`#` / no submit handler) – connect them to an API and real URLs.
- Deploys to Vercel as a standard Vite project (build `npm run build`, output `dist`).
