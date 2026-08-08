# alokesh-banerjee-web

## Revision log

**2026-08-07** — Code audit fixes (main site):
- Founder-entry logo stacks (`/journey`) now have distinct, brand-specific alt text
  per logo instead of one repeated generic label.
- Footer copyright year now computes at request time in the browser instead of
  being frozen at build time on the static site.
- Removed a stray `.DS_Store` and added it to `.gitignore`.