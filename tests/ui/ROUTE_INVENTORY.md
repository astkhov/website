# Route Inventory

Source: static inspection (`src/`, `index.html`, `vite.config.ts`) plus live exploration with `playwright-cli`.
The app is a single-page business card: React 19 + Vite 8, **no router, no backend, no auth, no forms**.

| Route | Page | Access | Components | Interactions | Test Status |
|---|---|---|---|---|---|
| `/` | Business card (`src/App.tsx`, content in `src/content.ts`) | Public | Avatar (initials), h1 name, title/location/tagline, Skills list (5), Contact links (4) | 2 external links (`target=_blank`), mailto, tel, link hover/focus styles, dark-mode media query | Tested (desktop + mobile) |
| `/favicon.svg` | Static asset | Public | n/a | n/a | Tested (served as SVG) |
| any other path (e.g. `/does-not-exist`) | Vite SPA fallback renders the same card | Public | same as `/` | none | Tested (documents current behavior) |

Not applicable / not present: dynamic routes, nested routes, protected routes, modals, dropdowns, tabs, accordions, search, pagination, file upload, forms.
