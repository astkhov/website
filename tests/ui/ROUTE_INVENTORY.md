# Route Inventory

Source: static inspection (`src/`, `index.html`, `vite.config.ts`).
The app is a single-page portfolio landing (interior designer): React 19 + Vite 8, **no router, no backend, no auth, no forms**.

| Route | Page | Test Status |
|---|---|---|
| `/` | Home: menu, intro, portrait, 5 badges, hero, footer | Tested |
| `/#/proekty` | Portfolio slideshow, 93 photos | Tested |
| `/#/kakoj-proekt` | 5 project types | Tested |
| `/#/kakoj-proekt/1..5` | Project pages with 6 PDFs in total | Tested |
| `/#/pressa` | 4 publication images, Italon link | Tested |
| `/#/partnery` | 9 partner logos | Tested |
| `/#/contacts` | Address and request form (`mailto:`) | Tested |

Hash routing, no backend.
