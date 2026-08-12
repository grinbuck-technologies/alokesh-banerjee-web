# alokesh-banerjee-web

Public marketing site for Alokesh Banerjee — three decades in industry (Dunlop Tire, Bridgestone, Lafarge, United Spirits/Diageo), now building Machhli Baba Fries and QP Quintet, and teaching at IISWBM and the University of Calcutta. Built and maintained by Grinbuck Technologies Inc.

**Client:** Alokesh Banerjee  
**Stack:** Next.js · React · TypeScript · Tailwind CSS

---

## What it does

- **`/`** — landing bio: portrait, one-line tagline, and career narrative pulled from `content/bio.json`
- **`/journey`** — education and career timeline. Institutional entries pair a logo with a campus photo; founder ventures (Machhli Baba, QP Quintet) show every brand logo at equal weight, stacked and linked out to the venture's site
- **`/for-my-students`** — past academic affiliations (IISWBM, University of Calcutta) and archived lecture materials

No database — every page is statically generated from JSON files in `content/` at build time.

---

## Tech Stack

| Layer | Technology |
|---|---|
| Framework | Next.js 16 (App Router) |
| Language | TypeScript |
| UI | React 19 |
| Styling | Tailwind CSS 4 |
| Content | File-based JSON (`content/*.json`) — no database |
| Images | `next/image`; SVGs served `unoptimized` (Next blocks SVG optimization by default as XSS defense-in-depth — see `isSvg()` in `app/journey/page.tsx`) |
| Hosting | Vercel |

**Parked (not merged into `main`):** an `oauth-admin` branch adds a `/admin` content editor gated behind NextAuth v5 (Google OAuth) — edits write directly to `content/*.json` and `public/images/journey/` via the GitHub Contents API (`lib/github.ts`) rather than a database.

---

## Project Structure

```
alokesh-banerjee-web/
├── app/
│   ├── page.tsx                # / — landing bio
│   ├── journey/page.tsx        # /journey — education + career timeline
│   ├── for-my-students/page.tsx
│   └── layout.tsx              # root layout: fonts, SiteChrome, Footer
├── components/                 # Nav, Footer, IntroCurtain, SiteChrome, CopyrightYear
├── lib/content.ts              # typed accessors over content/*.json
├── content/                    # journey.json, bio.json, students.json
└── public/images/              # portrait, journey logos + campus photos
```

---

## Getting Started

```bash
npm install
npm run dev      # http://localhost:3000
```

```bash
npm run lint
npm run build
```

Both must pass before opening a PR.

---

## Changelog

| Issue | Slug | Description | Status |
|---|---|---|---|
| #1 | fix/journey-logo-sizing-and-mobile-layout | Founder-entry logos: larger desktop size (80px → 112px) and a persistent ring/card link affordance (previously hover-only, invisible on touch) | ✅ Complete |
| #2 | fix/journey-logo-sizing-and-mobile-layout | Founder-entry logos: fixed mobile layout so logos stay beside entry text instead of dropping below it, matching desktop | ✅ Complete |
| — | fix/journey-logo-sizing-and-mobile-layout | Landing page tagline updated to "Brand builder, innovator, entrepreneur, and educator" | ✅ Complete |
| — | fix/journey-logo-sizing-and-mobile-layout | Code-quality audit: distinct alt text per founder logo (screen readers previously repeated one generic label per stack), footer copyright year computed client-side instead of frozen at build time, `.DS_Store` cleanup | ✅ Complete |
| #4 | readme-rebuild | README rebuilt to match grinbuck-platform's documentation conventions — tech stack table, project structure, changelog format | ✅ Complete |
