# Test Matrix

Status reflects the last real run (`npx playwright test`, Chromium desktop + Pixel 7 emulation): 56 passed, 22 skipped, 0 failed.
Google Fonts requests are stubbed (`stubFonts`) so runs are deterministic and work offline.

| ID | Page/Component | Scenario | Priority | Status | Test File |
|---|---|---|---|---|---|
| UI-001 | Home | Loads, URL, title, `lang=ru`, meta description, h1 | Critical | Passed | routes/home.spec.ts |
| UI-002 | Home | Subtitle, headline, tagline rendered | High | Passed | routes/home.spec.ts |
| UI-003 | Home | No console errors / uncaught exceptions | High | Passed | routes/home.spec.ts |
| UI-004 | Favicon | `/favicon.svg` served as SVG | Low | Passed | routes/home.spec.ts |
| UI-005 | Routing | Unknown path falls back to the home page | Low | Passed | routes/home.spec.ts |
| UI-006 | Menu | Six items in order | High | Passed | components/site.spec.ts |
| UI-007 | Menu | Each item's href (6 tests) | Medium | Passed | components/site.spec.ts |
| UI-008 | Menu | Only the first item highlighted | Low | Passed | components/site.spec.ts |
| UI-009 | Photos | Portrait, hero, 3 badges render as placeholders | Medium | Passed | components/site.spec.ts |
| UI-010 | Footer | Copyright and rights notice | Medium | Passed | components/site.spec.ts |
| UI-011 | Footer | Email is a `mailto:` link | High | Passed | components/site.spec.ts |
| UI-012 | Footer | Four social links: href, new tab, rel + heading | Medium | Passed | components/site.spec.ts |
| UI-013 | Layout | Desktop geometry: panel at x=230 (643 wide), hero 873 to viewport edge | Medium | Passed (desktop); Skipped (mobile) | components/site.spec.ts |
| UI-014 | Responsive | No horizontal overflow at 320/375/430/768/1024/1280/1920 | High | Passed | responsive/responsive.spec.ts |
| UI-015 | Responsive | Brand, menu, footer text and all links within viewport at all seven sizes | High | Passed | responsive/responsive.spec.ts |
| UI-016 | Responsive | All 11 links present, footer email reachable at all seven sizes | Medium | Passed | responsive/responsive.spec.ts |

Not tested (feature does not exist): forms, modals, dropdowns, tabs, auth, search, other pages (portfolio, press, partners), dark mode (the design is fixed-color).
