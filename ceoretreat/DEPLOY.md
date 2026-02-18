# Deployment Guide — ceoretreat.redanonline.org

This is a **static site** (single HTML file). No build step needed. Pick any platform below.

---

## Option 1 — GitHub Pages (Recommended · Free)

### Step 1 — Push to GitHub
```bash
git init
git add .
git commit -m "feat: initial REDAN CEO Retreat 2026 site"
git branch -M main
git remote add origin https://github.com/YOUR_ORG/ceoretreat-2026.git
git push -u origin main
```

### Step 2 — Enable GitHub Pages
1. Go to your repo on GitHub
2. **Settings → Pages**
3. Source: **Deploy from a branch**
4. Branch: `main` · Folder: `/ (root)` → **Save**

> The `CNAME` file in the repo root is already set to `ceoretreat.redanonline.org`. GitHub Pages will use it automatically.

### Step 3 — DNS at your registrar
Add this record for `redanonline.org`:

| Type  | Host         | Value                            |
|-------|--------------|----------------------------------|
| CNAME | ceoretreat   | `YOUR_GITHUB_USERNAME.github.io` |

Wait up to 30 minutes for propagation.

### Step 4 — Enable HTTPS
Once DNS propagates:
1. **Settings → Pages → Custom domain** — verify it shows `ceoretreat.redanonline.org`
2. Check **Enforce HTTPS**

### Auto-deploy (already configured)
The `.github/workflows/deploy.yml` action will auto-deploy every time you push to `main`.

---

## Option 2 — Netlify (Free · Fastest setup)

```bash
npm install -g netlify-cli
netlify login
netlify deploy --dir=public --prod
```

Then in the Netlify dashboard:
1. **Domain settings → Add custom domain** → `ceoretreat.redanonline.org`
2. Add DNS CNAME: `ceoretreat → YOUR_SITE.netlify.app`
3. Netlify auto-provisions SSL.

The `netlify.toml` in the repo root configures everything else automatically.

---

## Option 3 — Vercel (Free)

```bash
npm install -g vercel
vercel --prod
```

Then:
1. **vercel.com → your project → Settings → Domains**
2. Add `ceoretreat.redanonline.org`
3. Add DNS CNAME: `ceoretreat → cname.vercel-dns.com`

---

## Option 4 — cPanel / Shared Hosting

1. Log into your cPanel
2. Open **File Manager** → navigate to `public_html`
3. Create subdomain: `ceoretreat.redanonline.org` pointing to `public_html/ceoretreat/`
4. Upload `public/index.html`, `public/robots.txt`, `public/sitemap.xml` to that folder

---

## Connecting the Backend API

By default the site runs in **demo mode** (generates mock Registration IDs locally).

To connect to the real Node.js/MongoDB backend:

1. Deploy the backend (see `REDAN-CEO-Retreat-2026-fullstack.zip`)
2. Get your backend URL (e.g. `https://redan-api.onrender.com`)
3. In `public/index.html`, find this line near the bottom of the `<script>` block:
   ```javascript
   var API = (window.__apiUrl || '').replace(/\/+$/, '');
   ```
4. Before the `</body>` tag, add:
   ```html
   <script>window.__apiUrl = 'https://redan-api.onrender.com';</script>
   ```

---

## SEO Checklist After Deploy

- [ ] Site resolves at `https://ceoretreat.redanonline.org`
- [ ] HTTPS is active (padlock in browser)
- [ ] Upload `og-image.jpg` (1200×630px) to `public/` — use the flyer image
- [ ] Submit sitemap to Google Search Console: `https://ceoretreat.redanonline.org/sitemap.xml`
- [ ] Verify Open Graph with [Facebook Sharing Debugger](https://developers.facebook.com/tools/debug/)
- [ ] Verify Twitter Card with [Twitter Card Validator](https://cards-dev.twitter.com/validator)
- [ ] Test Schema.org markup at [Google Rich Results Test](https://search.google.com/test/rich-results)
- [ ] Check [PageSpeed Insights](https://pagespeed.web.dev/) — target 90+ on mobile

---

## Troubleshooting

**Custom domain not working?**
- DNS changes can take up to 48 hours to propagate globally
- Check with `dig ceoretreat.redanonline.org CNAME`

**HTTPS not provisioning?**
- Ensure DNS is fully propagated before enabling HTTPS
- GitHub Pages / Netlify / Vercel all auto-provision Let's Encrypt certs once DNS resolves

**Site shows 404?**
- For GitHub Pages: ensure `public/index.html` exists and the Pages source is set correctly
- For root-level deploy: ensure `index.html` is at the root of the publish directory
