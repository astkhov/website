# Route Inventory

Source: static inspection (`src/`, `index.html`, `vite.config.ts`).
The app is a single-page portfolio landing (interior designer): React 19 + Vite 8, **no router, no backend, no auth, no forms**.

| Route | Page | Access | Components | Interactions | Test Status |
|---|---|---|---|---|---|
| `/` | Landing page (`src/App.tsx`, content in `src/content.ts`) | Public | Brand (h1 + subtitle), main menu (6 items), intro text, portrait, 3 badges, hero photo, footer (legal, mailto, 4 social links) | Menu links to elenaastakhova.com pages, mailto, 4 social links (new tab); stacked layout below 1000px | Tested (desktop + mobile) |
| `/favicon.svg` | Static asset | Public | n/a | n/a | Tested (served as SVG) |
| any other path (e.g. `/does-not-exist`) | Vite SPA fallback renders the same page | Public | same as `/` | none | Tested (documents current behavior) |

Menu links lead to the live pages of elenaastakhova.com (the other sections do not exist in this app); external navigation is not followed by tests, only `href` is asserted.

Not applicable / not present: dynamic routes, nested routes, protected routes, modals, dropdowns, tabs, accordions, search, pagination, file upload, forms.
