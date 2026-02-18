# Google Sheets Setup Guide
## REDAN CEO Retreat 2026 — Live Registration Backend

**Time required:** 10 minutes  
**Cost:** Free (uses your Google account)  
**Result:** Every registration instantly appears in a Google Sheet you own, plus the registrant gets an automatic confirmation email.

---

## What You'll Have After This

```
Registrant fills form → submits
         ↓
Google Apps Script runs (free, serverless)
         ↓
Row appears in your Google Sheet instantly
         ↓
Confirmation email sent to registrant automatically
         ↓
(Optional) Admin notification email sent to you
```

Your Google Sheet will look like this:

| Reg ID | Submitted At | Name | Position | Company | Address | Telephone | Email | Heard Via | Comments | Fee (USD) | Payment Status | Notes |
|--------|-------------|------|----------|---------|---------|-----------|-------|-----------|----------|-----------|----------------|-------|
| REDAN-AB3X7YKM | 2026-02-18 14:32:01 | Emeka Okafor | MD | BuildCo Ltd | Lagos | +234 800... | emeka@... | WhatsApp | — | 1500 | Pending Payment | |

---

## Step 1 — Open Google Apps Script

1. Go to **[script.google.com](https://script.google.com)**
2. Sign in with the Google account you want the Sheet to live in
3. Click **New project** (top left)

---

## Step 2 — Paste the Script

1. You'll see a code editor with a default function. **Select all the code** (Ctrl+A / Cmd+A) and **delete it**
2. Open the file `google-apps-script/Code.gs` from this project (it's a plain text file)
3. **Copy the entire contents** of that file
4. **Paste it** into the Google Apps Script editor
5. Click the **floppy disk icon** (or Ctrl+S / Cmd+S) to save

A prompt may ask for a project name — type **`REDAN Retreat 2026`** and click **OK**

---

## Step 3 — (Optional) Set Your Admin Email

If you want to receive an email notification every time someone registers:

1. Near the top of the script, find this line:
   ```javascript
   var ADMIN_EMAIL  = '';
   ```
2. Add your email address between the quotes:
   ```javascript
   var ADMIN_EMAIL  = 'yourname@gmail.com';
   ```
3. Save again (Ctrl+S)

---

## Step 4 — Deploy as a Web App

1. Click **Deploy** (top right blue button)
2. Select **New deployment**
3. Click the **gear icon ⚙** next to "Select type" → choose **Web app**
4. Fill in the deployment settings:
   - **Description:** `REDAN Retreat 2026 v1`
   - **Execute as:** `Me (your-email@gmail.com)` ← keep this
   - **Who has access:** `Anyone` ← **must be "Anyone"**, not "Anyone with Google account"
5. Click **Deploy**

---

## Step 5 — Authorise the Script

A popup will appear saying the app needs permissions. This is normal and required so the script can write to Google Sheets and send emails from your account.

1. Click **Authorise access**
2. Choose your Google account
3. You'll see a warning: *"Google hasn't verified this app"* — this is expected for personal scripts
4. Click **Advanced** (bottom left of the warning screen)
5. Click **Go to REDAN Retreat 2026 (unsafe)** — this is safe, it's your own script
6. Review the permissions:
   - *See, edit, create and delete your spreadsheets* — needed to save registrations
   - *Send email as you* — needed for confirmation emails
7. Click **Allow**

---

## Step 6 — Copy Your Web App URL

After authorising, you'll see a screen with:

> **Web app URL:**  
> `https://script.google.com/macros/s/AKfycbXXXXXXXXXXXXXXXXXXXXXXXXXXXXXX/exec`

**Copy this URL** — this is your backend endpoint.

> ⚠️ Keep this URL private. Anyone with this URL can submit registrations to your sheet. Don't post it publicly.

---

## Step 7 — Add the URL to Your Website

Open `public/index.html` in a text editor (Notepad, VS Code, TextEdit, etc.)

Find this line (around line 1711):
```javascript
var SHEETS_URL = '';  // ← PASTE YOUR URL HERE
```

Replace the empty string `''` with your URL:
```javascript
var SHEETS_URL = 'https://script.google.com/macros/s/AKfycbXXXXXXX/exec';
```

Save the file.

---

## Step 8 — Push the Update to GitHub

```bash
git add public/index.html
git commit -m "feat: connect Google Sheets backend"
git push
```

Wait ~2 minutes for GitHub Pages to redeploy.

---

## Step 9 — Test It End-to-End

1. Go to `https://ceoretreat.redanonline.org`
2. Fill in the registration form with your own details (use your real email to verify the confirmation email)
3. Submit
4. **Within 5 seconds** you should see:
   - ✅ The success overlay appears with a Registration ID
   - ✅ Check your email — a confirmation email from your Google account should arrive within 1 minute
   - ✅ Go to [Google Drive](https://drive.google.com) — a spreadsheet named **"REDAN CEO Retreat 2026 — Registrations"** should be there with your test row

---

## Finding Your Spreadsheet

After the first registration, go to:
- **[drive.google.com](https://drive.google.com)**
- Search for: `REDAN CEO Retreat 2026`
- Open the spreadsheet — you'll see all registrations

**Bookmark it.** You can share it with coordinators, export it as CSV, filter by payment status, etc.

---

## Managing Registrations in the Sheet

The sheet has a **"Payment Status"** column that starts as `Pending Payment`. When a coordinator confirms payment from a participant:

1. Open the sheet
2. Find the row with that Registration ID
3. Click the cell in the **Payment Status** column
4. Change it to `Paid` or `Confirmed`
5. Add notes in the **Notes** column if needed

You can also add a dropdown to that column:
1. Select the entire "Payment Status" column
2. Click **Data → Data validation**
3. Add options: `Pending Payment`, `Paid`, `Cancelled`

---

## Exporting Attendee List

Before the event, export the final list:
1. Open the sheet
2. **File → Download → Microsoft Excel (.xlsx)** or **CSV**
3. Filter by "Paid" status to get confirmed attendees only

---

## Troubleshooting

**Submissions work but no row appears in the sheet**
- Check the Apps Script execution logs: open script.google.com → your project → **Executions** (left sidebar)
- Look for errors in red. The most common issue is the authorisation step was incomplete — re-deploy and re-authorise.

**"Registration failed" error on the website**
- The URL might be wrong — check there are no spaces or extra characters
- Try opening the URL directly in your browser — you should see: `{"status":"ok","service":"REDAN CEO Retreat 2026 Registration API",...}`
- If you see an "access denied" error, re-deploy the script with **Who has access: Anyone**

**No confirmation email arriving**
- Check your spam folder
- The email comes from your Google account address (the one you used to create the script)
- Gmail may delay the first email slightly — wait 5 minutes
- Check the Apps Script logs (Executions tab) for email errors

**"This app is blocked" or OAuth error**
- This can happen on Google Workspace accounts with restricted OAuth. Use a personal Gmail account instead.

**The spreadsheet wasn't created automatically**
- The script creates it on the first submission. If there's an error before the first row is written, the sheet won't exist yet. Fix the error (check Executions log) and resubmit.

**Need to update the script (e.g. change admin email)**
1. Open script.google.com → your project
2. Make your changes
3. Click **Deploy → Manage deployments**
4. Click the pencil icon on your deployment
5. Change version to **"New version"**
6. Click **Deploy**
7. The URL stays the same — no changes needed in the HTML

---

## Security Notes

- The Apps Script runs as **you** — registrations appear in **your** Google Drive
- The Web App URL is unguessable (it contains a long random string) but is not password-protected
- Submissions are sanitised — HTML tags are stripped, length is limited to 500 characters per field
- No passwords, payment details, or sensitive data is collected by the form
- Google Sheets has full audit logging built in (File → Version history)

---

*Setup complete. Your registrations now flow directly into Google Sheets with zero servers, zero maintenance, and zero cost.*
