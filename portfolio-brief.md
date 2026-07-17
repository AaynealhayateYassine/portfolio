# Portfolio Site — Build Brief for Claude Code

## Who this is for
**Yassine Aayne Alhayate** — Développeur Full Stack (Front-End / Back-End / Mobile), based in Casablanca, Morocco.
- Email: yassin.aaynealhayate@gmail.com
- Phone: +212 604 997 339
- GitHub: github.com/AaynealhayateYassine
- Languages: Arabic (native), French (professional), English (professional)

## Goal
Ship a fast, deployable, professional portfolio site FAST. Content (projects, experience) is hardcoded in JSON data files for now — but the app must be structured so those JSON files can later be swapped for a real authenticated backoffice/CMS without a rewrite (Express already reads from JSON files, not inline React arrays).

## Tech stack (fresh, lightweight — do NOT reuse any old template)
- **Frontend:** React 19 + Vite + TypeScript, React Router, Tailwind CSS v4, Lucide React icons. No heavy state libs needed (no TanStack Query, no React Hook Form) — content is static/local for now, keep bundle light.
- **Backend:** Node.js + Express, serving a small JSON REST API that reads from local `.json` files under `server/data/`. No database.
- **Data layer:** `server/data/projects.json`, `server/data/experience.json`, `server/data/skills.json`, `server/data/profile.json`, `server/data/education.json`. Express exposes read-only GET endpoints for these (`/api/projects`, `/api/experience`, `/api/skills`, `/api/profile`, `/api/education`). Write endpoints (POST/PUT/DELETE) can be stubbed with TODO comments and left unimplemented for now — that's the future backoffice, not this pass.
- **Monorepo layout:**
  ```
  /portfolio
    /client   (Vite React app)
    /server   (Express API + JSON data)
    package.json (root, with concurrently to run both in dev)
    README.md
  ```
- **Deployment target:** should run with two simple commands (`npm run dev` for local, and be easy to deploy client to Vercel/Netlify + server to Render/Railway, or both together on a single Node server serving the built client as static files — pick the single-server option for simplicity so it's one deploy).
- **Language:** Content below is given in English for the brief, but Yassine works in FR/EN/Darija — ask him whether the live site copy should be French or English before writing final copy (default to French if not specified, since his CV and target market are French-speaking Morocco).

## Content model (real data — pulled directly from Yassine's CV, no placeholders needed)

### profile.json
- Name: Yassine Aayne Alhayate
- Title: Développeur Full Stack — Front-End / Back-End / Mobile
- Location: Casablanca, Maroc
- Email: yassin.aaynealhayate@gmail.com
- Phone: +212 604 997 339
- GitHub: github.com/devssin
- LinkedIn: `TODO_FILL_IN` (not on CV — ask Yassine)
- Languages: Arabe (langue maternelle), Français (professionnel), Anglais (professionnel)
- Interests (optional footer/about detail): Football, Musique, Actualités Tech, Cinéma, Arts Martiaux Mixtes

### experience.json (chronological, most recent first)
1. **Développeur Full Stack — Edicom, Casablanca** — Sep 2025 – Présent
   - Migration d'un monolithe Symfony (VeriData/Telecontact.ma) vers un frontend React/TypeScript avec APIs REST sécurisées
   - Maintenance du CRM legacy Symfony 1.x et documentation du workflow de modération des fiches entreprise (diagrammes Mermaid/SVG)
   - Gestion d'un environnement de développement multi-versions (PHP 5.5 à 8.x, MySQL 5.5 et versions récentes) avec WampServer et Laragon

2. **Développeur Web & Mobile — Comarbois, Casablanca** — Fév 2024 – Présent
   - Pilotage du développement de nouveaux modules du tableau de bord : suivi des stocks, gestion fournisseurs et bons de commande
   - Développement de deux apps React Native : équipes entrepôt (stocks, livraisons, produits endommagés) et commerciaux (prospection, projets, planning visites)
   - Intégration d'APIs REST MySQL pour la synchronisation en temps réel entre apps mobiles et tableau de bord web
   - Automatisation de processus manuels pour améliorer la productivité inter-services

3. **Développeur Full Stack (Stage) — Positeams, Casablanca** — Mai – Juil 2023
   - Positeams Admin (MERN stack) : gestion utilisateurs, contrôle d'accès par rôles, tableaux de bord analytiques
   - Megatouch Admin (PHP, MySQL, MVC) : configuration des jeux et gestion des données utilisateurs

4. **Développeur Web (Stage) — Bigwall Technology, Marrakech** — Juin – Août 2022
   - Développement de pages web responsive à partir de maquettes Figma en HTML5, CSS3 et React.js

### education.json
- Formation Dév. Web & Mobile — Youcode, Safi, Maroc — Sep 2022 – Avr 2024
- Technicien Spécialisé Dév. Info. — ISGI, Marrakech, Maroc — Sep 2019 – Juil 2021
- Baccalauréat Sciences Physiques — Lycée Chouiter, Marrakech — Juin 2018

### projects.json
1. **Migration VeriData/Telecontact.ma** — Edicom
   - Monolithe Symfony 1.x → frontend React 19/TypeScript consommant des APIs REST sécurisées
   - Maintenance parallèle du CRM legacy sur plusieurs bases MySQL
   - Documentation du workflow de modération (diagrammes Mermaid/SVG)
   - Tags: `React`, `TypeScript`, `Symfony`, `REST API`, `MySQL`

2. **QBDX — Plateforme d'Automatisation Métier**
   - Plateforme full stack (Spring Boot, Angular, PostgreSQL, AWS) automatisant workflows, génération de documents et gestion des accès par rôle
   - Authentification JWT, chiffrement des données, journalisation des actions pour la sécurité entreprise
   - Tags: `Spring Boot`, `Angular`, `PostgreSQL`, `AWS`, `JWT`

3. **Comarbois Magasigner — App Mobile Entrepôt**
   - App React Native pour gestion des stocks, suivi des livraisons, déclaration de produits endommagés
   - API PHP/MySQL optimisée avec synchronisation hors-ligne
   - Tags: `React Native`, `PHP`, `MySQL`, `Offline Sync`

4. **Suivi Projet — App Mobile Commerciaux**
   - App mobile pour enregistrement des visites clients, pipeline de prospection, suivi des jalons projets, rapports d'activité
   - Tags: `React Native`, `PHP`, `MySQL`

5. **DataHub React** — dashboard boilerplate (personal project, not on CV — confirm details with Yassine before publishing)
   - Reusable React 19/TS/Vite dashboard template: React Router v7, TanStack Query, Tailwind v4, CSS-native theming, dark mode, lazy-loaded routes
   - Tags: `React 19`, `TypeScript`, `Vite`, `Tailwind CSS v4`

Each project needs: title, one-line summary, stack tags (array), 2-4 bullet impact/description points, and optional link fields (repo/demo, default empty string — most of these are proprietary company work with no public repo, so demo/repo links will stay empty except DataHub React).

### skills.json (grouped by category — grouping must be visually meaningful, not a flat tag cloud)
- **Front-End:** Angular, React, Vue.js, TypeScript, HTML5, SCSS, Tailwind, Bootstrap
- **Back-End:** Spring Boot, Node.js, Express.js, Django, PHP, Laravel, Symfony
- **Mobile:** React Native, JavaScript
- **Bases de données:** PostgreSQL, MySQL, SQL Server
- **Cloud:** AWS (EC2, S3, RDS), APIs REST, JWT
- **Outils:** Git, Jira, Trello, Figma, Postman, IntelliJ, VS Code
- **Méthodes:** Agile/Scrum, UML, Merise, MVC

## Pages / sections (single-page scroll is fine, with route-based sections optional)
1. **Hero** — the thesis of the whole site (see Design Direction's signature element below).
2. **About** — short bio grounded in the real migration work + full-stack/mobile range.
3. **Experience** — chronological timeline (order carries real information here, so numbered/dated markers are justified).
4. **Projects** — card grid, filterable by stack tag.
5. **Skills** — grouped, not a flat cloud.
6. **Education** — small, compact section (3 entries, doesn't need heavy treatment).
7. **Contact** — simple, direct: email, phone, GitHub links, no contact form (avoid needing a backend mailer for this fast pass).

## Design direction (give this to Claude Code verbatim — do not let it default to generic AI portfolio look)

**Avoid the three generic AI-design defaults:** (1) cream background + serif + terracotta/clay accent, (2) near-black + single neon accent, (3) broadsheet hairline-rule newspaper columns. None of these are grounded in this subject.

**Grounding concept:** This is a developer whose real, daily work is *migration* — moving systems from legacy to modern (Symfony 1/PHP 5.5 → React/TypeScript; monolith → API-driven frontend). The site's signature element should embody that: a **git-diff / terminal migration** motif. Concretely: the hero shows an animated (or static, if motion is skipped) code-diff block, styled like a real diff, e.g.:
```
- Symfony 1.x · PHP 5.5 · Doctrine 1
+ React 19 · TypeScript · Secured REST API
```
with removed lines struck through in a muted red-brown and added lines highlighted in the accent color, monospace font, subtle terminal chrome (not skeuomorphic, just a thin top bar with three dots max, or omit entirely if it feels dated). This is literally what he does for a living, so it's not decoration — it's the actual content, made visual.

**Palette (named, specific hex — do not substitute defaults):**
- `--bg`: `#0B0F14` (near-black ink, slightly blue, not pure black)
- `--surface`: `#121820` (card/panel background)
- `--text`: `#E7ECEF` (primary text)
- `--text-muted`: `#7C8A97`
- `--accent-copper`: `#B8622E` (warm copper — telecom wire, "added" diff lines, primary CTA)
- `--accent-signal`: `#3FA796` (signal teal — status/active markers, links, "online" indicators)
- `--diff-remove`: `#8A4A4A` (muted brick red for removed/legacy diff lines)

**Typography:**
- Display/eyebrows/labels/diff blocks: a monospace face (JetBrains Mono or IBM Plex Mono) — ties directly to the terminal/diff motif and reads as authentically technical rather than decorative.
- Body copy: a clean humanist sans (Inter or IBM Plex Sans) for readability at length.
- Use the monospace face sparingly and with intention (section eyebrows, stack tags, the hero diff block) — not for every heading, or it becomes a gimmick.

**Layout concept:**
- Hero: left-aligned name/title in sans, with the diff block as the dominant visual right of or below it. Small line of supporting context (role, location) in monospace as an "eyebrow."
- Experience: a vertical timeline with a thin rule down the left, copper dot markers at each role, dates in monospace, titles in sans — this ordering is real (career chronology), so it earns the structural treatment.
- Projects: card grid, each card gets a monospace stack-tag row (like git branch labels) and a sans-serif title/description.
- Keep motion minimal and purposeful: the diff block can type itself in on load (respect `prefers-reduced-motion`); avoid scroll-triggered fade-ins on every element — pick one moment (the hero) and let the rest be calm and legible.
- Responsive down to mobile; visible keyboard focus states throughout.

## Build order (tell Claude Code to work in this sequence)
1. Scaffold root + `client` (Vite/React/TS/Tailwind v4) + `server` (Express) with the monorepo structure above, root `npm run dev` running both concurrently.
2. Build the Express JSON API first (GET endpoints reading the five JSON data files) — populate the JSON files with the real content model above.
3. Build the Tailwind design tokens (`tokens.css` or Tailwind v4 `@theme`) from the palette/type above.
4. Build Hero (with the diff-block signature element) → Experience timeline → Projects grid → Skills → Education → Contact, each section fetching from the Express API on mount.
5. Responsive pass + reduced-motion check + keyboard focus check.
6. Add a root README with exact run/build/deploy commands.

## Open items to confirm with Yassine before/after scaffold
- Site language: French or English (or a toggle)?
- LinkedIn URL (not on CV)
- Whether to publish "DataHub React" as a project (personal/unreleased — confirm repo link or leave link empty)
- Whether to include a profile photo (CV has one)

## Explicitly out of scope for this pass
- No authentication, no write/edit UI (backoffice), no database — those come later once the public site is live.
- No contact form backend/mailer.
- No CMS-style rich text editing.
