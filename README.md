# West PPL — website

Public site: **Home, About, Events, Apply**, plus Privacy and Terms.
Team area: **/admin** (sign in at `/login`) for events and applications.

Built with Next.js + Supabase (database, admin sign-in, image storage).

---

## Day-to-day

### Add, edit or remove an event
1. Go to **yoursite.com/login** and sign in with your admin account.
2. Open **Events** → **Add Event**.
3. Fill in name, date, start time (local to the city), city, venue, a short
   description, and paste the **Partiful link** into "RSVP link".
   Add an image if you like (JPG/PNG/WebP, under 5 MB).
4. Leave **Published** ticked to show it on the site right away, or untick to
   save a draft.

Edit, unpublish, or delete events from the same list. Past events drop off
the public site automatically a few hours after they start.

### Review applications
- Every application emails an alert to the address in `APPLICATION_ALERT_EMAIL`.
- In **/admin → Applications**, open one to see all details, then mark it
  **Approve** or **Reject**. This only records your decision — reply to the
  applicant by email yourself. Nothing is sent to them automatically.

### Add another admin
In Supabase: **Authentication → Users → Add user** (email + password), then
in **Table Editor → members** add a row with that user's `id`, their email,
name, chapter, `status = active`, and `is_admin = true`.

### Change contact email / Instagram
Edit `src/lib/site.ts`.

---

## Setup

### Environment variables
Copy `.env.example` to `.env.local` and fill it in. Set the same variables in
your hosting dashboard. Never commit real keys.

| Variable | Where to find it |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Your live URL, e.g. `https://westppl.com` |
| `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Same page, "service_role" (secret) |
| `RESEND_API_KEY` | resend.com → API Keys |
| `APPLICATION_ALERT_EMAIL` | Who gets new-application emails (comma-separate for several) |
| `RESEND_FROM_EMAIL` | After verifying your domain in Resend, e.g. `West PPL <hello@westppl.com>` |
| `NEXT_PUBLIC_GA_MEASUREMENT_ID` | Google Analytics → Admin → Data streams (`G-…`) |

### Database
Run each file in `supabase/migrations/` that hasn't been applied yet in the
Supabase **SQL Editor** (currently `0006_v1_launch.sql` is new).

### Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # check the production build
```

---

## Notes
- Pages for the future member app (dashboard, marketplace, experiences,
  magazine, etc.) are still in the codebase but hidden: `src/lib/site.ts`
  lists them and `src/proxy.ts` redirects them home.
- Photos are currently black-and-white stock placeholders — swap in real
  West PPL photography before launch (search for `images.unsplash.com`).
