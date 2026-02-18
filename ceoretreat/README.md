# REDAN CEO Retreat 2026 — Official Website

> **Live site:** [ceoretreat.redanonline.org](https://ceoretreat.redanonline.org)  
> **Event:** March 25–27, 2026 · Marriott Hotel, Nairobi, Kenya  
> **Organised by:** Real Estate Developers Association of Nigeria (REDAN) × Pison Housing Company

---

## Overview

A self-contained, single-page registration website for the REDAN CEO Retreat 2026. The site is a standalone HTML file with zero external dependencies at runtime — all assets (logos, flyer, fonts via Google Fonts) are either embedded as base64 or loaded from CDN.

### Features

- **Live countdown** to March 25, 2026 (9:00 AM EAT)
- **Automatic pricing** — switches between $1,500 (Feb 16–28) and $2,000 (Mar 1–15) based on the current date
- **Registration form** with full validation and accessibility support (ARIA)
- **Success overlay** with unique Registration ID and pre-filled WhatsApp deep links to coordinators
- **SEO-complete** — Open Graph, Twitter Card, Schema.org `Event` JSON-LD, canonical URL
- **No emojis** — all icons are clean inline SVGs
- **Accessible** — ARIA roles, landmarks, live regions, skip-to-content, keyboard navigation, reduced-motion support
- **Zero build step** — single `index.html`, deploy anywhere

---

## Project Structure

```
ceoretreat.redanonline.org/
├── public/
│   └── index.html          # The entire website (self-contained)
├── scripts/
│   └── build.py            # Rebuilds index.html from source images (optional)
├── .github/
│   └── workflows/
│       └── deploy.yml      # GitHub Actions — auto-deploy to hosting on push
├── .gitignore
├── CNAME                   # Custom domain for GitHub Pages
└── README.md
```

---

## Quick Deploy

### Option A — GitHub Pages (recommended, free)

1. Push this repo to GitHub
2. Go to **Settings → Pages → Source → Deploy from branch → `main` → `/` (root)**
   - Or if using `/public` subfolder: set source to `main` / `public`
3. GitHub Pages will serve `public/index.html` at your Pages URL
4. Add your custom domain in **Settings → Pages → Custom domain**: `ceoretreat.redanonline.org`
5. Set DNS at your registrar:
   ```
   CNAME  ceoretreat  redanonline.org  →  <your-username>.github.io
   ```
   Or if pointing a subdomain to GitHub Pages:
   ```
   CNAME  ceoretreat  <your-username>.github.io
   ```
6. Enable **Enforce HTTPS** once the cert provisions (~15 min)

### Option B — Netlify (drag & drop)

1. Go to [app.netlify.com](https://app.netlify.com) → **Add new site → Deploy manually**
2. Drag the `public/` folder into the drop zone
3. Set custom domain to `ceoretreat.redanonline.org`
4. Add DNS CNAME: `ceoretreat → <your-netlify-site>.netlify.app`

### Option C — Vercel

```bash
npm i -g vercel
cd public
vercel --name ceoretreat-redanonline
# Follow prompts, then add custom domain in Vercel dashboard
```

### Option D — Any static host (cPanel, shared hosting)

Upload `public/index.html` to your `public_html` or `www` directory — done.

---

## Connecting a Backend (Optional)

The site runs in **demo mode** by default (generates mock Registration IDs). To connect it to the full Node.js/MongoDB backend (from the REDAN CEO Retreat full-stack ZIP):

1. Deploy the backend to Render / Railway / any Node host
2. In `public/index.html`, find the comment `// Demo mode` and set the API URL:
   ```html
   <script>
     window.__apiUrl = 'https://your-backend.onrender.com';
   </script>
   ```
   Add this `<script>` tag before the closing `</body>` tag, or directly edit the `window.__apiUrl` variable in the existing script.

The backend endpoint expected: `POST /api/registrations`

---

## DNS Configuration

For `ceoretreat.redanonline.org`:

| Type  | Name          | Value                              | TTL  |
|-------|---------------|------------------------------------|------|
| CNAME | ceoretreat    | `<your-username>.github.io`        | 3600 |

If your DNS provider doesn't support CNAME on the apex domain, use GitHub Pages with a subdomain (which this is — `ceoretreat.redanonline.org` — so CNAME works fine).

---

## Rebuilding the Site

If you need to swap out logos or the flyer:

```bash
# Place new images in the project root, then:
python3 scripts/build.py \
  --redan  new-redan-logo.png \
  --pison  new-pison-logo.jpeg \
  --flyer  new-flyer.jpg \
  --output public/index.html
```

---

## SEO Details

| Tag | Value |
|-----|-------|
| `<title>` | REDAN CEO Retreat 2026 \| Nairobi, Kenya — March 25–27 |
| `og:title` | REDAN CEO Retreat 2026 — Learn. Relearn. Unlearn. |
| `og:image` | `https://ceoretreat.redanonline.org/og-image.jpg` |
| Schema.org | `Event` with `offers`, `location`, `organizer`, `startDate` |
| Canonical | `https://ceoretreat.redanonline.org/` |

> **Note:** Upload a dedicated `og-image.jpg` (1200×630px) to your hosting root for rich social previews. Use the official flyer cropped/resized.

---

## Coordinators

| Name | WhatsApp |
|------|----------|
| Dr. Roland Igbinoba | +234 805 555 9244 |
| Dr. Kunle Aderemi | +234 903 121 6666 |

---

## License

© 2026 Real Estate Developers Association of Nigeria (REDAN). All rights reserved.  
Website developed for REDAN × Pison Housing Company CEO Retreat 2026.
