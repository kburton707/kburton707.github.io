# Kayla Burton — personal website

React, TypeScript and Tailwind CSS, built with Vite.
Static site: no backend, database or accounts.

## Run it

```bash
npm install
npm run dev        # http://localhost:5173
```

```bash
npm run build      # type-check, build and pre-render into dist/
npm run preview    # serve the production build locally
```

## Update content

The site is a single landing page.

- All text and links: `src/content.ts` (the hero introduction and the closing
  message are in `src/App.tsx`).
- `email` and `cvUrl` in `content.ts` stay hidden while empty.
- Portrait: overwrite `assets/kayla-burton-portrait.png`, adjust `CROP_4X5` in
  `scripts/images.mjs`, and run `npm run images`. The current original is
  800×800; at least 1600px on the short side would look sharper. The social
  sharing image, `public/images/og-image.jpg` (1200×630), is a separate file.

## Deploy

1. Copy `.env.example` to `.env` and set `VITE_SITE_URL` to the real address.
2. `npm run build`, then publish `dist/` to any static host.

`version-multipagina.tar.gz` holds the earlier multipage version.

Before adding claims, read `VERIFICATION.md` and `UNCONFIRMED.md`.
