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

## Structure

- `src/App.tsx` – page layout, desktop scaling, smooth scroll (Lenis), scroll-reveal observer
- `src/components/` – Header, Footer, buttons, forms and shared pieces
- `src/sections/` – one file per landing page section
- `src/assets/icons/` – SVG icons
- `src/lib/reveal.ts` – scroll animation helper
- `public/images/` – images
- `tailwind.config.js` – brand colours, fonts and gradients

## Notes

- The design is drawn at 1920px wide. From 1024px up the layout scales proportionally (capped at 1600px). Below 1024px it switches to the mobile layout.
- All links, buttons and forms are placeholders (`#` / no submit handler) – connect them to real pages and an API as needed.
- Deploys to Vercel as a standard Vite project (build `npm run build`, output `dist`).
