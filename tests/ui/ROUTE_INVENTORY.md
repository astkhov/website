# Route Inventory

Source: static inspection (`src/`, `index.html`, `vite.config.ts`).
The app is a single-page portfolio landing (interior designer): React 19 + Vite 8, **no router, no backend, no auth, no forms**.

| Route | Page | Access | Components | Interactions | Test Status |
|---|---|---|---|---|---|
| `/` | Landing page (`src/App.tsx`, content in `src/content.ts`) | Public | Brand (h1 + subtitle), main menu (6 items), intro text, portrait, 3 badges, hero photo, footer (legal, mailto, 4 social links) | Anchor menu links, mailto, social links; stacked layout below 1000px | Tested (desktop + mobile) |
| `/favicon.svg` | Static asset | Public | n/a | n/a | Tested (served as SVG) |
| any other path (e.g. `/does-not-exist`) | Vite SPA fallback renders the same page | Public | same as `/` | none | Tested (documents current behavior) |

Menu and social links are placeholders (`#...`): the other sections of the original site do not exist yet.

Not applicable / not present: dynamic routes, nested routes, protected routes, modals, dropdowns, tabs, accordions, search, pagination, file upload, forms.
