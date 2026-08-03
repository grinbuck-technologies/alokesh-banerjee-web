# Build Spec — alokesh-banerjee-web

## Stack
- **Next.js** (App Router), deployed to Vercel
- **No database.** All content lives as JSON/Markdown files in the repo, under `/content`
- **Auth:** Google OAuth (NextAuth.js), restricted to a single allow-listed email
- **Content writes:** Admin panel edits commit directly to the repo via the GitHub API (using a GitHub personal access token stored as an env var) → triggers a Vercel redeploy. This avoids needing a database or persistent server.

---

## 1. Site structure

```
/                    → Landing page (single scroll, first-person bio)
/journey             → Full subfolder/page — education & career timeline
/for-my-students      → Full subfolder/page — slides & teaching resources
/contact             → Full subfolder/page — contact info
/admin               → Google OAuth-gated control panel
```

Each of Journey / For My Students / Contact is a **separate route**, not an in-page scroll section. Navigating to one replaces the toth a single **"Home"** button that returns to `/`.

## 2. Landing page (`/`)

- Single viewport-ish scroll, **first-person** bio copy ("I spent 30 years...", "Today I run...", "I also teach...")
- Top nav (persistent, not part of scroll): **Journey | For My Students | Contact | Admin**
- **On scroll**, once the user reaches the bottom of the page content, a **footer appears and stays pinned** — it should NOT be part of the normal document flow that keeps scrolling; it's the last thing revealed, and further scrolling shouldn't reveal anything past it. (Simplest implementation: footer is a normal last element with nothing after it — scrolling just naturally stops there. Confirm this reading with the user if ambiguous.)
- **Footer contents:**
  - "Powered by **grinbuck**" — wordmark styled as **"grin" in black + "buck" in green**, single weight, no logo asset needed unless one exists — clicking it links to `https://grinbuck.com` (new tab)
  - "Alokesh Banerjee © 2026" (or current year, computed dynamically via `new Date().getFullYear()`)

## 3. `/journey`

- Education timeline: Presidency University (B.Sc Chemistry), University of Calcutta (M.Tech Polymers), IISWBM (MBA Marketing), IIM Ahmedabad (AMP), IIM Bangalore (EDP)
- Career timeline: United Spirits/Diageo, Lafarge, Bridgestone, Dunlop Tire, down to current ventures (Machhli Baba Fries, Organic-shop.in)
- Content source: `/content/journey.json` — array of `{ type: "education" | "career", title, org, dates, description }`
- This file should be **editable from `/admin`**

## 4. `/for-my-students`

- Lists teaching material: faculty roles (IISWBM, Calcutta University), and linked resources (SlideServe decks, any PDFs he uploads later)
- Content source: `/content/students.json` — array of `{ title, type: "lecture" | "resource" | "affiliation", url, description }`
- Editable from `/admin`

## 5. `/contact`

- `mailto:banerjee.alokesh@gmail.com` link (opens default mail client)
- Display the email as plain text too, for copy-paste
- No contact form — this is intentionally just a mailto, per the spec given

## 6. `/admin`

- Route is **client-and-server gated**: NextAuth Google provider, and in the `signIn` callback, reject any email that isn't `banerjee.alokesh@gmail.com` (store as env var `ADMIN_EMAIL`, don't hardcode)
- Unauthenticated or unauthorized users hitting `/admin` see a "Sign in with Google" button and nothing else — no leaking of admin UI behind a client-side check alone (must be enforced server-side too, e.g. in a middleware or server component)
- **Barebones WordPress-style panel:**
  - Section picker: Journey / For My Students / (Landing bio copy, optional)
  - For the selected section: a simple form to **add a new entry** (title, description, url/date fields as relevant) and a list of existing entries with delete
  - On submit: server action / API route writes the updated JSON file via GitHub's Contents API (get file → update content → commit) using a `GITHUB_TOKEN` env var scoped to this repo only
  - No rich WYSIWYG needed — plain textareas are fine for description fields (Markdown-friendly if easy, not required)

---

## Environment variables needed (Claude Code should walk through setting these up)
```
GOOGLE_CLIENT_ID
GOOGLE_CLIENT_SECRET
NEXTAUTH_SECRET
NEXTAUTH_URL
ADMIN_EMAIL=banerjee.alokesh@gmail.com
GITHUB_TOKEN          # PAT with repo scope, for committing content edits
GITHUB_REPO=grinbuck-technologies/alokesh-banerjee-web
```

## Explicit non-goals (keep it barebones)
- No CMS, no database, no rich text editor
- No contact form backend — mailto only
- No user accounts beyond the single admin email
- No animation-heavy design — content and clarity first
