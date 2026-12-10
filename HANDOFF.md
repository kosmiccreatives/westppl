# westppl — Handoff (for kosmiccreatives)

A Next.js app, backend on Supabase, deployed on Render.

## 1. GitHub (in progress)
A repo-ownership transfer of `leonbrill3/westppl` has been sent to **kosmiccreatives**.
Accept it from the email GitHub sent (or https://github.com/notifications).
After accepting, the repo becomes `kosmiccreatives/westppl`.

## 2. Render (deploy fresh on your own account)
> Note: Render can't transfer an existing service between accounts, so you create your own.

1. Make a free account at https://dashboard.render.com (or use yours).
2. **New +** → **Web Service** → connect your GitHub → pick `kosmiccreatives/westppl`.
3. Render auto-reads `render.yaml` (Node, `npm install && npm run build`, `npm run start`).
4. Add the environment variables below before the first deploy.
5. Deploy. Your URL will be `https://westppl-XXXX.onrender.com` (set `NEXT_PUBLIC_SITE_URL` to it after the first deploy, then redeploy).

## 3. Environment variables
| Key | Where it comes from |
|-----|--------------------|
| `NEXT_PUBLIC_SUPABASE_URL` | Supabase project (see §4) |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | Supabase → Project Settings → API |
| `SUPABASE_SERVICE_ROLE_KEY` | Supabase → Project Settings → API (keep secret) |
| `NEXT_PUBLIC_SITE_URL` | Your Render URL once deployed |
| `WHATSAPP_GROUP_LINK` | Optional — your WhatsApp group invite link |
| `NODE_ENV` | `production` (already in render.yaml) |

## 4. Supabase
Two options:
- **Take over Leon's project:** Leon adds you as a member in the Supabase org, or shares the keys above. (Shared database.)
- **Your own project (recommended for a clean break):** create a new Supabase project, run the SQL in `supabase/` to recreate the schema, and use your new project's keys.

## 5. Run locally
```bash
npm install
cp .env.example .env   # fill in the values from §3
npm run dev            # http://localhost:3000
```
