# Meridian Security Partners — Marketing Site

A single-page Next.js 14 (App Router) + Tailwind marketing site for a boutique security
advisory consultancy. Dark, minimal theme built around the "embedded partner, not a one-off
audit" positioning.

## Before you launch

1. Replace the placeholder firm name (`Meridian Security Partners`) throughout `src/app/layout.tsx`
   and the components in `src/components/` — search for "Meridian" and "meridiansecurity.example".
2. Replace the placeholder team bios in `src/components/Team.tsx` with real names, roles, and
   credentials.
3. Wire `src/components/Contact.tsx`'s form to a real endpoint (e.g. Formspree, Resend, or your
   own API route) — it currently has no submit handler.
4. Swap the stats in `src/components/TrustBar.tsx` for accurate figures.
5. Add a favicon and any logo assets to `public/`.

## Run locally

Requires Node.js 18.18+.

```bash
npm install
npm run dev
```

Visit http://localhost:3000.

## Deploy to Vercel

**Option A — Vercel CLI (fastest)**

```bash
npm install -g vercel
cd meridian-security
vercel        # first deploy, follow the prompts to link/create a project
vercel --prod # promote to production
```

**Option B — GitHub + Vercel dashboard (recommended for ongoing updates)**

```bash
git init
git add .
git commit -m "Initial site"
git remote add origin <your-github-repo-url>
git push -u origin main
```

Then in the Vercel dashboard: New Project → Import the GitHub repo → it will auto-detect
Next.js and deploy on every push to `main`. No config changes needed — this is a standard
Next.js app with zero custom server code.

## Stack

- Next.js 14 (App Router, TypeScript)
- Tailwind CSS
- next/font (Inter + Space Grotesk, self-hosted via Next.js font optimization)
- No external UI libraries, no database, no auth — a static marketing site
