# Portfolio — Yassine Aayne Alhayate

Full stack portfolio site. React 19 + Vite + TypeScript + Tailwind CSS v4 on the front end,
Express + local JSON files on the back end. Content is bilingual (FR/EN, toggle in the nav).

## Structure

```
/portfolio
  /client   Vite React app (port 5173 in dev)
  /server   Express API + JSON data (port 3001)
  package.json   root scripts (runs both together)
```

Content lives in `server/data/*.json` (`profile`, `experience`, `education`, `projects`,
`wordpressProjects`, `skills`). Express exposes read-only `GET /api/<resource>` endpoints
(`wordpressProjects.json` → `GET /api/wordpress-projects`). `POST` / `PUT` / `DELETE` routes
exist as `501 Not Implemented` stubs (see `server/routes/data.js`) — they're the seam for a
future authenticated backoffice/CMS, out of scope for this pass.

`wordpressProjects.json` holds freelance client sites (WordPress/WooCommerce/Shopify) that get
their own screenshot-led "Client Sites" sub-section on the Projects page, visually separate from
the code projects. Screenshots live in `client/public/images/projects/*.png` — they were captured
with Playwright (`page.goto(url)` → `page.screenshot()`) rather than hotlinked from the live
sites, since those pages will change and aren't Yassine's assets to link permanently. Re-run a
similar script if a client site's design changes and the screenshot needs refreshing.

## Run locally

The repo is an npm workspace (root `package.json` → `client`, `server`), so a single install at
the root covers both:

```bash
npm install   # installs client + server deps (workspaces)
npm run dev    # runs Express (3001) + Vite dev server (5173) together
```

Open http://localhost:5173 — the Vite dev server proxies `/api/*` to Express on 3001.

## Build & run in production (single server)

```bash
npm run build   # builds the client into client/dist
npm start        # starts Express, which serves client/dist as static files
```

Open http://localhost:3001 — one process serves both the API and the built site.

## Deploy

Single-server option (simplest, one deploy target):
- Push to a Node host (Render, Railway, Fly.io, a VPS, etc).
- Build command: `npm install && npm run build` (most platforms, including Render, run `npm
  install` at the repo root by default before any custom build command — the npm workspaces setup
  means that alone already installs `client/` and `server/`'s dependencies, including
  `client`'s build-time tools like `typescript`/`vite`, which live in `dependencies` rather than
  `devDependencies` specifically so they survive a `NODE_ENV=production` install).
- Start command: `npm start`
- Set `PORT` if the platform requires a specific port (defaults to 3001).
- If you're redeploying after an earlier failed build, use your platform's "clear cache and
  deploy" option once — a stale `node_modules` from a broken earlier attempt can otherwise persist
  in the build cache and mask a fix.

Split option (if preferred later):
- Deploy `client/` (after `npm run build` inside it) to Vercel/Netlify as a static site.
- Deploy `server/` to Render/Railway as a Node service, and point the client's API calls
  at that service's URL instead of the same-origin `/api` proxy used in dev.

## Content updates

Edit the JSON files under `server/data/`. Every text field that's user-facing is bilingual:
`{ "fr": "...", "en": "..." }`. Restart `npm run dev:server` (or the whole `npm run dev`) to
pick up changes — there's no build step for server data.

## Known follow-ups

- No contact form, no authentication, no database — intentional for this pass (see the brief).
- Surcoma (`surcoma.com`) is tagged `Shopify` rather than `WordPress` — confirmed by inspecting
  the live site's source (Shopify CDN scripts, `Shopify.theme`), overriding the brief's original
  WordPress assumption.
- Ouadih Dada (`ouadihdada.com`) is described as a collaboration with a partner agency, per
  Yassine's confirmation — the live site's credits were ambiguous (a video caption credited one
  agency, the footer another).
