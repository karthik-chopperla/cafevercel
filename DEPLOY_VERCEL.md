# Deploying to Vercel

This is a **TanStack Start** (SSR) app. By default the Lovable build config targets
**Cloudflare**. The included `vercel.json` switches the build to Nitro's `vercel`
preset so it deploys correctly on Vercel as serverless functions.

## What was changed
- **`vercel.json`** — sets `NITRO_PRESET=vercel`, the bun install/build commands, and
  `framework: null` so Vercel runs our exact build instead of guessing.
- **`package.json`** — added `engines.node >= 20`.

No application code was modified.

## Deploy

### Option A — Vercel dashboard (easiest)
1. Push this project to GitHub/GitLab/Bitbucket.
2. In Vercel, **Add New → Project** and import the repo.
3. Leave everything default and click **Deploy** — `vercel.json` supplies the
   install command, build command, and preset automatically.

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel          # preview deploy
vercel --prod   # production deploy
```

## How it works
With `NITRO_PRESET=vercel`, the `vite build` step emits Vercel's Build Output API
format into `.vercel/output/`. Vercel detects that directory and serves the SSR
handler as a serverless function and the client assets as static files. You do **not**
set an "Output Directory" in Vercel — Nitro generates `.vercel/output/config.json`
for you.

## Environment variables
Server-only secrets go in **Vercel → Project → Settings → Environment Variables**
(read them via `process.env.*` inside server functions / `*.server.ts`).
Public values must be prefixed `VITE_` to be exposed to the browser.

## Troubleshooting
- **Build emits Cloudflare output / runtime errors about Workers:** the preset
  override didn't take. Add `NITRO_PRESET = vercel` directly under
  *Settings → Environment Variables* (scope: Build) and redeploy.
- **bun install is slow/blocked on a fresh package:** `bunfig.toml` enforces a 24h
  release-age guard. All current deps are well-established, so this should not block.
- **Wrong Node version:** Vercel respects `engines.node`; set the Node version under
  *Settings → Build & Development* if needed (20 or 22 recommended).
