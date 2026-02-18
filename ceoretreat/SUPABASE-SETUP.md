# Supabase + Resend Setup Guide
## REDAN CEO Retreat 2026 — Live Database & Email

**Time required:** 15–20 minutes  
**Cost:** Free (Supabase free tier + Resend free tier)  
**Result:** Every registration is saved to a real PostgreSQL database. Registrants get a branded confirmation email automatically.

---

## What You'll Have After This

```
Registrant submits form
        │
        ▼
Supabase (PostgreSQL database)  ←── stores the row instantly
        │
        ▼
Supabase Edge Function  ──────────► Resend API  ──────────► Confirmation email to registrant
        │
        ▼
You view registrations in Supabase Table Editor (like a spreadsheet)
or query with SQL — filter by paid/pending, export CSV, etc.
```

---

## Architecture Overview

| Piece | What it does | Cost |
|-------|-------------|------|
| **Supabase** | PostgreSQL database + hosts the Edge Function | Free (500MB, 50k rows) |
| **Resend** | Sends transactional emails reliably | Free (3,000 emails/month) |
| **Your HTML site** | Calls Supabase directly via JS SDK (no server) | — |

---

---

# PART 1 — Supabase

## Step 1 — Create a Supabase Account

1. Go to **[supabase.com](https://supabase.com)**
2. Click **Start your project** → **Sign up**
3. Sign up with GitHub (easiest) or email
4. Verify your email if prompted

---

## Step 2 — Create a New Project

1. Click **New project**
2. Fill in:
   - **Name:** `redan-ceo-retreat-2026`
   - **Database Password:** click **Generate a password** → **copy and save it** (you'll need it later)
   - **Region:** Choose the closest to Nigeria — `West EU (Ireland)` or `US East (N. Virginia)` both work well
3. Click **Create new project**
4. Wait ~2 minutes while Supabase provisions your database

---

## Step 3 — Run the Database Schema

1. In your Supabase project, click **SQL Editor** in the left sidebar
2. Click **New query**
3. Open the file `supabase/schema.sql` from this project
4. **Copy the entire contents** and paste into the SQL editor
5. Click **Run** (or press Ctrl+Enter / Cmd+Enter)
6. You should see: `Success. No rows returned`

This creates:
- The `registrations` table with all columns
- Indexes for fast lookups
- Row Level Security (RLS) — public can only INSERT, never read others' data
- A `registration_stats` view to see totals at a glance

**Verify it worked:**
Click **Table Editor** in the sidebar → you should see a `registrations` table.

---

## Step 4 — Get Your API Keys

1. Click **Settings** (gear icon) in the left sidebar
2. Click **API**
3. You'll see two important values — copy both:

| Key | Where to find it | What it's for |
|-----|-----------------|---------------|
| **Project URL** | Under "Project URL" | e.g. `https://xyzxyzxyz.supabase.co` |
| **anon / public key** | Under "Project API keys" → `anon public` | Safe to put in your HTML |

> ⚠️ **Never use the `service_role` key in your HTML.** The `anon` key is safe to expose — RLS policies prevent it being abused.

---

---

# PART 2 — Resend (Email)

## Step 5 — Create a Resend Account

1. Go to **[resend.com](https://resend.com)**
2. Click **Get Started** → sign up with GitHub or email
3. Verify your email

---

## Step 6 — Get Your Resend API Key

1. In the Resend dashboard, click **API Keys** in the left sidebar
2. Click **Create API Key**
3. Name it: `REDAN Retreat 2026`
4. Permission: **Sending access**
5. Click **Add**
6. **Copy the key** — it starts with `re_` — you won't see it again

---

## Step 7 — (Optional but Recommended) Verify Your Domain

By default, Resend sends from `onboarding@resend.dev` which works for testing. For production, you should send from your own domain (e.g. `noreply@redanonline.org`).

1. In Resend → **Domains** → **Add Domain**
2. Enter `redanonline.org`
3. Add the DNS records Resend shows you (3 TXT records + 1 MX record)
4. Wait for verification (usually under 10 minutes)
5. Once verified, you can set `FROM_EMAIL` to `REDAN CEO Retreat 2026 <noreply@redanonline.org>`

**If you skip this:** emails will still send, but they'll come from `onboarding@resend.dev` and may land in spam. For a CEO event, verifying your domain is worth the 10 minutes.

---

---

# PART 3 — Supabase Edge Function

The Edge Function runs inside Supabase (no separate server) and sends the confirmation email via Resend when called from your website.

## Step 8 — Install the Supabase CLI

**Mac:**
```bash
brew install supabase/tap/supabase
```

**Windows (PowerShell as Administrator):**
```powershell
winget install Supabase.CLI
```

**Linux:**
```bash
curl -fsSL https://raw.githubusercontent.com/supabase/supabase/master/bin/install.sh | bash
```

Verify:
```bash
supabase --version
```

---

## Step 9 — Log In to Supabase CLI

```bash
supabase login
```

This opens your browser. Click **Authorize** to connect the CLI to your account.

---

## Step 10 — Link Your Project

In your terminal, navigate to the project folder:

```bash
cd path/to/ceoretreat
```

Then link to your Supabase project. Get your **Project Reference ID** from:
Supabase Dashboard → Settings → General → **Reference ID** (looks like `xyzxyzxyz`)

```bash
supabase link --project-ref YOUR_PROJECT_REF_ID
```

Enter your database password when prompted (the one you saved in Step 2).

---

## Step 11 — Set the Resend Secret

```bash
supabase secrets set RESEND_API_KEY=re_YOUR_RESEND_KEY_HERE
```

If you verified your domain in Step 7, also set:
```bash
supabase secrets set FROM_EMAIL="REDAN CEO Retreat 2026 <noreply@redanonline.org>"
```

---

## Step 12 — Deploy the Edge Function

```bash
supabase functions deploy send-confirmation
```

You'll see output like:
```
Deploying Function send-confirmation...
Done: send-confirmation
```

Your Edge Function URL is now:
```
https://YOUR_PROJECT_REF.supabase.co/functions/v1/send-confirmation
```

---

---

# PART 4 — Connect Everything to the Website

## Step 13 — Update the HTML

Open `public/index.html` in a text editor. Find these three lines (around line 1711):

```javascript
var SUPABASE_URL    = '';
var SUPABASE_ANON   = '';
var RESEND_EDGE_URL = '';
```

Fill them in with your values:

```javascript
var SUPABASE_URL    = 'https://xyzxyzxyz.supabase.co';
var SUPABASE_ANON   = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...'; // your anon key
var RESEND_EDGE_URL = 'https://xyzxyzxyz.supabase.co/functions/v1/send-confirmation';
```

Save the file.

---

## Step 14 — Push to GitHub

```bash
git add public/index.html
git commit -m "feat: connect Supabase + Resend"
git push
```

Wait ~2 minutes for GitHub Pages to redeploy.

---

## Step 15 — Test the Full Flow

1. Go to `https://ceoretreat.redanonline.org`
2. Fill in the form **with your own real email address**
3. Click **Submit Registration**

**Within 10 seconds you should see:**
- ✅ Success overlay with a `REDAN-XXXXXXXX` Registration ID
- ✅ An email arrives in your inbox with the branded confirmation

**In Supabase:**
- Go to your Supabase project → **Table Editor** → `registrations`
- Your test row should be there with status `pending`

---

---

# PART 5 — Managing Registrations

## Viewing Registrations

**Option A — Supabase Table Editor (visual)**
1. Supabase Dashboard → **Table Editor** → `registrations`
2. Rows appear in real time as registrations come in
3. Click any cell to edit it (e.g. change `payment_status` to `paid`)
4. Use the filter bar to show only `pending` or `paid`

**Option B — SQL Query**
In Supabase → SQL Editor:
```sql
SELECT
  registration_id,
  submitted_at AT TIME ZONE 'Africa/Lagos' AS submitted_lagos,
  participant_name,
  company_name,
  email,
  telephone,
  registration_fee,
  payment_status
FROM registrations
ORDER BY submitted_at DESC;
```

**Option C — Stats summary**
```sql
SELECT * FROM registration_stats;
```
Shows total registrations, paid count, pending count, total revenue.

---

## Confirming a Payment

When Dr. Roland or Dr. Kunle confirms payment from a participant:

1. Supabase → **Table Editor** → `registrations`
2. Find the row with the matching `registration_id`
3. Click the `payment_status` cell → change to `paid`
4. Optionally add the payment reference in the `payment_ref` column
5. Click **Save**

---

## Exporting the Attendee List

Before the event, export confirmed attendees:

**From Supabase Table Editor:**
1. Filter `payment_status = paid`
2. Click **Export** → **CSV**

**Or via SQL:**
```sql
COPY (
  SELECT
    registration_id,
    participant_name,
    position,
    company_name,
    email,
    telephone,
    registration_fee
  FROM registrations
  WHERE payment_status = 'paid'
  ORDER BY submitted_at
) TO STDOUT WITH CSV HEADER;
```

---

## Sharing Access with Coordinators

To give Dr. Roland and Dr. Kunle view access to the registrations:

1. Supabase → **Settings** → **Team**
2. **Invite** → enter their email
3. Set role: **Viewer** (they can see but not modify project settings)

They'll get an email to join, then can view the Table Editor.

---

---

# Troubleshooting

**"Registration failed" on the website**

Check: Is `SUPABASE_URL` correct? Open it in your browser — you should see a Supabase API response.

Check: Is `SUPABASE_ANON` the `anon` key (not `service_role`)?

Check: Did you run `schema.sql`? In Supabase SQL Editor, run:
```sql
SELECT * FROM registrations LIMIT 1;
```
If you get "relation does not exist", re-run schema.sql.

Check: Is RLS blocking inserts? Run this in SQL Editor to test:
```sql
INSERT INTO registrations (registration_id, participant_name, position, company_name, company_address, telephone, email, referral_source, registration_fee)
VALUES ('TEST-00000001', 'Test User', 'MD', 'Test Co', 'Lagos', '+2348000000', 'test@test.com', 'WhatsApp', 1500);
```
If this works, RLS is fine.

---

**No confirmation email arriving**

Check spam folder first.

Check the Edge Function logs:
1. Supabase → **Edge Functions** → `send-confirmation` → **Logs**
2. Look for errors

Check your Resend API key is set correctly:
```bash
supabase secrets list
```
Should show `RESEND_API_KEY`.

Test the Edge Function directly:
```bash
curl -X POST https://YOUR_PROJECT.supabase.co/functions/v1/send-confirmation \
  -H "Authorization: Bearer YOUR_ANON_KEY" \
  -H "Content-Type: application/json" \
  -d '{
    "to": "your@email.com",
    "participantName": "Test User",
    "companyName": "Test Co",
    "registrationId": "REDAN-TEST0001",
    "fee": 1500
  }'
```
Should return `{"success":true,"emailId":"..."}`.

---

**Edge Function deployment fails**

Make sure you're in the right folder:
```bash
ls supabase/functions/send-confirmation/index.ts
```
Should exist. If not, run `cd ceoretreat` first.

Re-link the project:
```bash
supabase link --project-ref YOUR_PROJECT_REF
```

---

**Supabase CLI not found after install**

Restart your terminal (close and reopen), then try again.

On Mac, you may need:
```bash
export PATH="/opt/homebrew/bin:$PATH"
```

---

## Quick Reference

| Item | Where to find it |
|------|-----------------|
| Project URL | Supabase → Settings → API → Project URL |
| Anon key | Supabase → Settings → API → anon public |
| Project Ref ID | Supabase → Settings → General → Reference ID |
| Edge Function URL | `https://[ref].supabase.co/functions/v1/send-confirmation` |
| Resend API key | resend.com → API Keys |
| Edge Function logs | Supabase → Edge Functions → send-confirmation → Logs |
| Registration table | Supabase → Table Editor → registrations |

---

*Done. Your registrations are now saved to a real database with automatic email confirmation — all free, all serverless.*
