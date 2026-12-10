# Evin Cukkc — Portfolio

A responsive React + Vite portfolio with a dark/light theme, project filtering and detail modal, reduced-motion support, and a contact form that opens the visitor's configured email application.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Before publishing

- Replace `YOUR-DOMAIN.example` in `public/robots.txt` and `public/sitemap.xml` with the deployed domain.
- Add a real CV PDF at `public/evin-ryan-rey-cv.pdf` and then enable a download link if desired. The current version intentionally does not offer a fake CV.
- The contact form currently uses `mailto:` and does not transmit data to a backend. To enable server-side delivery, configure a provider (for example, Resend or Formspree) via a secure server endpoint; do not put secret API keys in `VITE_*` variables.
- Frameworks, libraries, databases, individual contribution breakdown, and project technologies are only listed where publicly confirmable. Update `src/data/projects.js` as verified details become available.
- `SecretBox` did not return enough public content to verify its purpose. Monetra's landing page stated that the APK was not available at the time it was checked.

## Structure

- `src/data/projects.js` — project metadata and verified descriptions
- `src/assets/evin-profile.jpg` — supplied portrait
- `src/main.jsx` — app sections, theme, interactions, project modal, contact flow
- `src/styles.css` — responsive design system and light/dark themes
- `public/` — favicon, robots, sitemap

## Konfigurasi
- Salin `.env.example` ke `.env.local`.
- `VITE_SITE_URL`: domain final (canonical, sitemap, Open Graph).
- `VITE_FORMSPREE_ENDPOINT`: URL form Formspree (bukan secret). Kosong = fallback mailto.
- CV: taruh di `public/evin-ryan-rey-cv.pdf`, lalu restart/build ulang.
