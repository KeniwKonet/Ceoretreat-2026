# 🚀 Complete Deployment Guide
## REDAN CEO Retreat 2026 — ceoretreat.redanonline.org

**Time required:** ~20–30 minutes  
**Cost:** Free (GitHub Pages + free DNS record)  
**Tech level:** Beginner-friendly — no coding required after this point

---

## What You'll Do

1. Create a free GitHub account & repository
2. Upload your site files
3. Enable GitHub Pages hosting
4. Point your domain (`ceoretreat.redanonline.org`) to GitHub
5. Enable HTTPS (free SSL)
6. Verify everything works
7. (Optional) Connect the registration backend

---

## Prerequisites — What You Need Before Starting

- [ ] The ZIP file: `ceoretreat-redanonline-github.zip` (you have this)
- [ ] Access to the DNS settings for `redanonline.org` (your domain registrar — GoDaddy, Namecheap, Cloudflare, etc.)
- [ ] An email address to create a GitHub account
- [ ] A laptop or desktop computer (not mobile)

---

---

# PHASE 1 — GitHub Setup

## Step 1 — Create a GitHub Account (skip if you have one)

1. Go to **[github.com](https://github.com)**
2. Click **Sign up**
3. Enter your email address → click **Continue**
4. Create a password → click **Continue**
5. Enter a username (e.g. `redanng` or `redan-official`) → click **Continue**
6. Verify you're human → click **Create account**
7. Check your email for a verification code → enter it on GitHub
8. On the "Tell us about yourself" screen, you can skip everything → click **Continue for free**

> **Note your username** — you'll need it in Step 5.

---

## Step 2 — Create a New Repository

1. Once logged in, click the **+** icon in the top-right corner of GitHub
2. Select **New repository**
3. Fill in the form:
   - **Repository name:** `ceoretreat-2026`
   - **Description:** `REDAN CEO Retreat 2026 — Official registration site`
   - **Visibility:** Select **Public** ← important, GitHub Pages requires public for free accounts
   - Leave all other checkboxes **unchecked**
4. Click **Create repository**

You'll see a page with instructions — ignore it for now, we're uploading files next.

---

## Step 3 — Extract the ZIP File

On your computer:

**Windows:**
1. Find `ceoretreat-redanonline-github.zip` in your Downloads folder
2. Right-click it → **Extract All...**
3. Click **Extract**
4. Open the extracted `ceoretreat` folder — you should see these files and folders:
   ```
   ceoretreat/
   ├── public/
   │   ├── index.html        ← Your website
   │   ├── robots.txt
   │   ├── sitemap.xml
   │   └── _headers
   ├── .github/
   │   └── workflows/
   │       └── deploy.yml
   ├── scripts/
   │   └── build.py
   ├── CNAME
   ├── netlify.toml
   ├── vercel.json
   ├── .gitignore
   ├── README.md
   ├── DEPLOY.md
   └── DEPLOYMENT-GUIDE.md
   ```

**Mac:**
1. Find `ceoretreat-redanonline-github.zip` in Downloads
2. Double-click it — Mac extracts automatically
3. Open the `ceoretreat` folder

---

## Step 4 — Install Git (if not already installed)

Git is a tool that uploads your files to GitHub.

**Check if you have it:**
Open Terminal (Mac) or Command Prompt (Windows) and type:
```bash
git --version
```
If you see a version number (e.g. `git version 2.43.0`), you're good — skip to Step 5.

**If not installed:**

- **Mac:** Run `xcode-select --install` in Terminal, then click Install in the popup
- **Windows:** Download from [git-scm.com/download/win](https://git-scm.com/download/win), run the installer with all defaults, then restart Command Prompt
- **Linux (Ubuntu/Debian):** `sudo apt install git`

After installing, set your name and email (one-time):
```bash
git config --global user.name "Your Name"
git config --global user.email "your@email.com"
```

---

## Step 5 — Upload Files to GitHub

Open your Terminal (Mac) or Command Prompt (Windows).

Navigate into the extracted folder. Replace the path with where you extracted it:

**Mac/Linux:**
```bash
cd ~/Downloads/ceoretreat
```

**Windows (Command Prompt):**
```cmd
cd C:\Users\YourName\Downloads\ceoretreat
```

Now run these commands **one at a time**, pressing Enter after each:

```bash
git init
```
```bash
git add .
```
```bash
git commit -m "feat: REDAN CEO Retreat 2026 initial site"
```
```bash
git branch -M main
```

Now connect to your GitHub repository. Replace `YOUR_USERNAME` with your actual GitHub username:
```bash
git remote add origin https://github.com/YOUR_USERNAME/ceoretreat-2026.git
```

Push (upload) the files:
```bash
git push -u origin main
```

GitHub will ask for your username and password. 

> ⚠️ **Important:** GitHub no longer accepts your account password here. You need a **Personal Access Token** instead. Follow Sub-step 5a below if prompted.

### Sub-step 5a — Create a Personal Access Token (if prompted)

1. Go to **GitHub → Your profile picture (top right) → Settings**
2. Scroll to the bottom of the left sidebar → click **Developer settings**
3. Click **Personal access tokens → Tokens (classic)**
4. Click **Generate new token → Generate new token (classic)**
5. Note: `ceoretreat deploy`
6. Expiration: **90 days** (or No expiration)
7. Check the **repo** checkbox (this selects all repo permissions)
8. Scroll down → click **Generate token**
9. **Copy the token immediately** — you won't see it again!
10. Go back to your terminal, when asked for password: paste the token

After pushing successfully, go to `github.com/YOUR_USERNAME/ceoretreat-2026` — you should see all your files listed there.

---

---

# PHASE 2 — Enable GitHub Pages Hosting

## Step 6 — Turn On GitHub Pages

1. On your repository page (`github.com/YOUR_USERNAME/ceoretreat-2026`), click **Settings** (top tab with a gear icon)
2. In the left sidebar, click **Pages** (under "Code and automation")
3. Under **Source**, click the dropdown that says "None" → select **Deploy from a branch**
4. Under **Branch**, click the dropdown → select **main**
5. The folder dropdown next to it should say **/ (root)** — keep it as is
6. Click **Save**

You'll see a message: *"GitHub Pages source saved."*

Wait about 2–3 minutes, then refresh the page. You should see:

> ✅ **Your site is live at `https://YOUR_USERNAME.github.io/ceoretreat-2026/`**

Click that link to verify your site loads correctly at the temporary URL before adding the custom domain.

---

---

# PHASE 3 — Connect Your Custom Domain

## Step 7 — Add the Custom Domain in GitHub

Still on the **Settings → Pages** page:

1. Scroll down to the **Custom domain** section
2. In the text box, type exactly: `ceoretreat.redanonline.org`
3. Click **Save**

You'll see a DNS check message — it will say something like "Domain is not verified yet" or "DNS check unsuccessful". That's expected — you haven't updated your DNS yet. **Leave this page open.**

---

## Step 8 — Update Your DNS Records

You need to add a DNS record at wherever `redanonline.org` is registered. This tells the internet to point `ceoretreat.redanonline.org` to GitHub.

**Find your DNS provider:**
- If you bought `redanonline.org` at **GoDaddy** → log in at godaddy.com
- If at **Namecheap** → log in at namecheap.com
- If using **Cloudflare** → log in at cloudflare.com
- If with **Google Domains** → log in at domains.google.com
- If with a Nigerian registrar (e.g. Web4Africa, Whogohost) → log in there

### Instructions for the most common providers:

---

### DNS Option A — Cloudflare (most common for Nigerian sites)

1. Log in to **[cloudflare.com](https://cloudflare.com)**
2. Click on your domain `redanonline.org`
3. Click **DNS** in the left sidebar
4. Click **Add record**
5. Fill in:
   - **Type:** `CNAME`
   - **Name:** `ceoretreat`
   - **Target:** `YOUR_USERNAME.github.io` ← replace with your actual GitHub username
   - **Proxy status:** Click the orange cloud to turn it **grey (DNS only)** ← critical!
   - **TTL:** Auto
6. Click **Save**

> ⚠️ **Cloudflare users:** You MUST disable the proxy (orange cloud → grey cloud). GitHub Pages cannot provision SSL if Cloudflare is proxying. Once GitHub SSL is working, you can re-enable it.

---

### DNS Option B — GoDaddy

1. Log in to **[godaddy.com](https://godaddy.com)**
2. Click your name (top right) → **My Products**
3. Find `redanonline.org` → click **DNS**
4. Click **Add New Record**
5. Fill in:
   - **Type:** `CNAME`
   - **Host:** `ceoretreat`
   - **Points to:** `YOUR_USERNAME.github.io`
   - **TTL:** 1 Hour
6. Click **Save**

---

### DNS Option C — Namecheap

1. Log in to **[namecheap.com](https://namecheap.com)**
2. Go to **Domain List** → click **Manage** next to `redanonline.org`
3. Click **Advanced DNS** tab
4. Click **Add New Record**
5. Fill in:
   - **Type:** `CNAME Record`
   - **Host:** `ceoretreat`
   - **Value:** `YOUR_USERNAME.github.io`
   - **TTL:** Automatic
6. Click the green checkmark to save

---

### What your DNS record should look like (any provider):

| Field  | Value                           |
|--------|---------------------------------|
| Type   | `CNAME`                         |
| Name / Host | `ceoretreat`               |
| Value / Target / Points to | `YOUR_USERNAME.github.io` |
| TTL    | 3600 (or Auto or 1 Hour)        |

---

## Step 9 — Wait for DNS to Propagate

DNS changes take time to spread across the internet.

- **Minimum:** 5–15 minutes
- **Typical:** 15–30 minutes
- **Maximum:** Up to 48 hours (rare)

**Check if it's working:**

Go to **[dnschecker.org](https://dnschecker.org)** and enter `ceoretreat.redanonline.org` — select `CNAME` from the dropdown — click **Search**. When you see green checkmarks appearing with your GitHub username, DNS has propagated.

You can also run in your terminal:
```bash
# Mac/Linux
dig ceoretreat.redanonline.org CNAME

# Windows (Command Prompt)
nslookup ceoretreat.redanonline.org
```

Look for your GitHub username in the response.

---

---

# PHASE 4 — Enable HTTPS (Free SSL)

## Step 10 — Enforce HTTPS on GitHub Pages

Once DNS has propagated:

1. Go back to your GitHub repo → **Settings → Pages**
2. Under **Custom domain**, you should now see a green checkmark: ✅ *"DNS check successful"*
3. Scroll down — you'll see **Enforce HTTPS** checkbox
4. If the checkbox is greyed out, wait another 5–10 minutes (GitHub is provisioning your SSL certificate)
5. Once it's clickable, check **Enforce HTTPS**
6. Click **Save** (if there's a Save button)

> GitHub uses Let's Encrypt to provision a free SSL certificate automatically. This can take up to 30 minutes after DNS propagates.

---

## Step 11 — Verify the Live Site

Open your browser and go to:
```
https://ceoretreat.redanonline.org
```

✅ **You should see:**
- The padlock icon in the browser address bar (HTTPS working)
- REDAN and Pison logos in the navbar
- The hero section with "CEO RETREAT" in large gold text
- "NAIROBI" faintly below
- The countdown timer counting down to March 25, 2026
- Working navigation links
- The official flyer image in the flyer section
- Pricing showing the correct active tier
- A registration form that validates inputs
- After form submission: success overlay with a Registration ID

---

---

# PHASE 5 — Test Everything

## Step 12 — Full Site Checklist

Go through each item:

### Navigation
- [ ] Clicking "About" scrolls to the About section
- [ ] Clicking "Pricing" scrolls to the Pricing section
- [ ] Clicking "Register" scrolls to the Registration form
- [ ] Clicking "Contact" scrolls to the Footer
- [ ] "Register Now" button in navbar works
- [ ] Mobile menu (hamburger) opens and closes on a phone

### Countdown Timer
- [ ] All four boxes (Days, Hours, Minutes, Seconds) are counting down
- [ ] Numbers change every second

### Pricing
Check today's date:
- If today is **Feb 16–28, 2026** → "Regular Registration $1,500" should show **Active Now**
- If today is **March 1–15, 2026** → "Late Registration $2,000" should show **Active Now**
- The fee banner above the form should match

### Registration Form
Test with these values:
- **Participant Name:** Test User
- **Position:** Managing Director
- **Company Name:** Test Company Ltd
- **Company Address:** 1 Test Street, Lagos, Nigeria
- **Telephone:** +234 800 000 0000
- **Email:** test@test.com
- **How did you hear:** WhatsApp
- Leave Comments blank

Click **Submit Registration** → you should see:
- [ ] A loading spinner briefly appears
- [ ] A success overlay appears
- [ ] A unique Registration ID is shown (e.g. `REDAN-AB3X7YKM`)
- [ ] Your name appears: "Welcome, Test!"
- [ ] Your email is shown
- [ ] The correct fee ($1,500 or $2,000) is shown
- [ ] Two green WhatsApp buttons appear for Dr. Roland and Dr. Kunle
- [ ] Clicking a WhatsApp button opens WhatsApp with a pre-filled message

### Form Validation
Try submitting with an empty form → all required fields should turn red with error messages.

### WhatsApp Deep Links
- [ ] Dr. Roland's button opens: `wa.me/2348055559244` with pre-filled message including the Registration ID
- [ ] Dr. Kunle's button opens: `wa.me/2349031216666` with pre-filled message including the Registration ID

### Mobile Responsiveness
Open the site on a phone (or use browser DevTools → mobile view):
- [ ] The layout stacks properly
- [ ] The hero title is readable
- [ ] The form is usable
- [ ] The hamburger menu works

---

---

# PHASE 6 — SEO Verification

## Step 13 — Submit to Google Search Console

1. Go to **[search.google.com/search-console](https://search.google.com/search-console)**
2. Sign in with a Google account
3. Click **Add property**
4. Select **URL prefix**
5. Enter `https://ceoretreat.redanonline.org/`
6. Click **Continue**
7. Choose **HTML tag** verification method
8. Copy the `<meta name="google-site-verification" ...>` tag shown
9. Open `public/index.html` in a text editor
10. Paste the tag inside the `<head>` section (after the existing meta tags)
11. Save, commit, and push:
    ```bash
    git add public/index.html
    git commit -m "seo: add Google Search Console verification"
    git push
    ```
12. Wait 2–3 minutes for GitHub to re-deploy
13. Back in Search Console → click **Verify**
14. Once verified → click **Go to property**
15. In the left sidebar → click **Sitemaps**
16. Enter `sitemap.xml` → click **Submit**

## Step 14 — Test Open Graph (Social Sharing Preview)

1. Go to **[developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug)**
2. Paste `https://ceoretreat.redanonline.org`
3. Click **Debug**
4. Click **Scrape Again** if needed
5. You should see the title, description, and image preview

> **Note:** For the image preview to appear, you need to upload an `og-image.jpg` (1200×630 pixels) to the `public/` folder. Use the official flyer, cropped to 1200×630. Add it to the repo and push.

## Step 15 — Test Schema.org Markup

1. Go to **[search.google.com/test/rich-results](https://search.google.com/test/rich-results)**
2. Enter `https://ceoretreat.redanonline.org`
3. Click **Test URL**
4. You should see **"Event"** detected as a rich result type
5. No errors should appear

---

---

# PHASE 7 — Auto-Deploy (Future Updates)

## How Updates Work

The GitHub Actions workflow (`.github/workflows/deploy.yml`) is already set up. After the initial deploy, **any future change you push to `main` will automatically go live in ~2 minutes.**

To update the site in the future:

```bash
# Make your changes to files, then:
git add .
git commit -m "update: describe what you changed"
git push
```

GitHub Actions will automatically redeploy. You can watch it happen:
1. Go to your repo on GitHub
2. Click the **Actions** tab
3. You'll see a running workflow — click it to watch the live progress

---

---

# PHASE 8 — Connect the Backend (Optional but Recommended)

By default, the site runs in **demo mode** — Registration IDs are generated locally in the browser and registrations are NOT stored anywhere. For real registrations to be saved to a database and confirmation emails to be sent, you need the backend.

## Step 16 — Deploy the Backend on Render (Free)

### 16a — Set up MongoDB Atlas (database)

1. Go to **[mongodb.com/cloud/atlas](https://mongodb.com/cloud/atlas)**
2. Click **Try Free** → create an account
3. Choose **Free tier** (M0 — Free Forever) → click **Create**
4. Select cloud provider: **AWS**, region: closest to Nigeria (e.g. **Europe - Ireland** or **US East**)
5. Cluster name: `redan-retreat` → click **Create Cluster**
6. While it creates (2 minutes), set up access:
   - **Database Access** → **Add New Database User**
   - Username: `redan-admin`
   - Password: click **Autogenerate Secure Password** → **Copy** the password (save it!)
   - Role: **Atlas admin** → click **Add User**
7. **Network Access** → **Add IP Address** → **Allow Access from Anywhere** → **Confirm**
8. Once cluster is ready → click **Connect** → **Connect your application**
9. Copy the connection string — it looks like:
   ```
   mongodb+srv://redan-admin:<password>@redan-retreat.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```
10. Replace `<password>` with the actual password you copied

### 16b — Deploy Backend on Render

1. Go to **[render.com](https://render.com)** → **Get Started for Free**
2. Sign up (use GitHub to sign in — easiest)
3. Click **New +** → **Web Service**
4. Choose **Deploy an existing image** or **Build and deploy from a Git repo**

Since the backend code is in the full-stack ZIP (separate from this repo), you have two options:

**Option A — Upload backend to a new GitHub repo:**
1. Extract `REDAN-CEO-Retreat-2026-fullstack.zip`
2. Go into the `backend/` folder
3. Push it to a new GitHub repo: `redan-backend-2026`
4. In Render, connect that repo

**Option B — Manual deploy via Render:**
1. In Render → **New → Web Service**
2. Choose **Deploy manually** (without GitHub)
3. Set:
   - **Environment:** Node
   - **Build Command:** `npm install`
   - **Start Command:** `node server.js`
4. Upload or connect your backend files

### 16c — Set Environment Variables on Render

In your Render service → **Environment** tab → add these variables:

| Key | Value |
|-----|-------|
| `MONGODB_URI` | Your MongoDB Atlas connection string |
| `JWT_SECRET` | Any long random string (e.g. `redan2026secretkey123!@#`) |
| `PORT` | `10000` |
| `EMAIL_USER` | Your Gmail address (for sending confirmations) |
| `EMAIL_PASS` | Your Gmail App Password (see below) |
| `NODE_ENV` | `production` |

**Getting a Gmail App Password:**
1. Go to your Google Account → **Security**
2. Enable **2-Step Verification** if not already on
3. Search for **App passwords**
4. Select app: **Mail** → Select device: **Other** → type `REDAN Site`
5. Click **Generate** → copy the 16-character password

### 16d — Connect Backend to the Frontend

Once Render deploys your backend, you'll get a URL like:
```
https://redan-backend-2026.onrender.com
```

Now connect it to the frontend:

1. Open `public/index.html` in a text editor (Notepad, VS Code, etc.)
2. Find this line near the bottom (just before `</body>`):
   ```html
   </footer>
   ```
3. Just before the existing `<script>` block, add this one line:
   ```html
   <script>window.__apiUrl = 'https://redan-backend-2026.onrender.com';</script>
   ```
4. Save the file
5. Push the change:
   ```bash
   git add public/index.html
   git commit -m "feat: connect live backend API"
   git push
   ```
6. Wait 2–3 minutes for GitHub Pages to redeploy

### 16e — Test the Full Registration Flow

1. Go to `https://ceoretreat.redanonline.org`
2. Fill in and submit the registration form
3. You should receive a confirmation email at the address you used
4. The registration should appear in the Admin Dashboard at `https://redan-backend-2026.onrender.com/api/admin` (log in with your JWT credentials)

---

---

# Troubleshooting

## Problem: Site shows "There isn't a GitHub Pages site here"
**Fix:**
- Wait 5 more minutes — GitHub Pages takes time on first deploy
- Go to **Settings → Pages** and confirm it's enabled
- Check the **Actions** tab — if the workflow failed, click on it to see the error

## Problem: `ceoretreat.redanonline.org` shows an error or the wrong page
**Fix:**
- DNS hasn't propagated yet — wait up to 30 minutes
- Verify your CNAME record at [dnschecker.org](https://dnschecker.org)
- Make sure the CNAME value is `YOUR_USERNAME.github.io` (no trailing slash, no `https://`)

## Problem: HTTPS padlock not showing ("Not secure" warning)
**Fix:**
- GitHub Pages SSL takes up to 30 minutes after DNS propagates
- Cloudflare users: ensure proxy is **disabled** (grey cloud, not orange)
- Once SSL is provisioned, go back to **Settings → Pages** and check **Enforce HTTPS**
- Try visiting `https://ceoretreat.redanonline.org` (with `https://` explicitly)

## Problem: Registration form submits but shows an error
**Fix (demo mode):** This shouldn't happen — demo mode always succeeds. Try refreshing.  
**Fix (backend connected):** 
- Check the `window.__apiUrl` value is correct with no trailing slash
- Check Render logs for errors
- Verify MongoDB Atlas credentials are correct
- Ensure Render service is not sleeping (free tier sleeps after 15 min inactivity — first request wakes it, takes ~30 seconds)

## Problem: git push asks for password and my password doesn't work
**Fix:** GitHub removed password auth — you need a Personal Access Token. Follow Sub-step 5a above.

## Problem: `git push` shows "failed to push some refs"
**Fix:**
```bash
git pull origin main --rebase
git push
```

## Problem: WhatsApp links don't work
**Fix:** WhatsApp must be installed on the device. On desktop, WhatsApp Web must be set up. The links open `wa.me/` which is WhatsApp's universal link format.

## Problem: The countdown shows 00:00:00:00
**Fix:** The event date (March 25, 2026) has passed. The site is working correctly — the counter stops at zero.

---

---

# Quick Reference

## Your Site URLs
| What | URL |
|------|-----|
| Live site | `https://ceoretreat.redanonline.org` |
| GitHub repo | `https://github.com/YOUR_USERNAME/ceoretreat-2026` |
| GitHub Pages temp URL | `https://YOUR_USERNAME.github.io/ceoretreat-2026/` |
| Backend (if deployed) | `https://redan-backend-2026.onrender.com` |

## Important Files
| File | Purpose |
|------|---------|
| `public/index.html` | The entire website |
| `CNAME` | Tells GitHub Pages your custom domain |
| `.github/workflows/deploy.yml` | Auto-deploys on every git push |
| `netlify.toml` | Config if using Netlify instead |
| `vercel.json` | Config if using Vercel instead |

## Event Contacts
| Name | WhatsApp |
|------|----------|
| Dr. Roland Igbinoba | +234 805 555 9244 |
| Dr. Kunle Aderemi | +234 903 121 6666 |

## SEO Tools
| Tool | URL |
|------|-----|
| Google Search Console | [search.google.com/search-console](https://search.google.com/search-console) |
| Rich Results Test | [search.google.com/test/rich-results](https://search.google.com/test/rich-results) |
| Facebook Debugger | [developers.facebook.com/tools/debug](https://developers.facebook.com/tools/debug) |
| DNS Checker | [dnschecker.org](https://dnschecker.org) |
| PageSpeed Insights | [pagespeed.web.dev](https://pagespeed.web.dev) |

---

*© 2026 Real Estate Developers Association of Nigeria (REDAN). All rights reserved.*
