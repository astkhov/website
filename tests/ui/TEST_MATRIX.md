# Test Matrix

Status reflects the last real run (`npx playwright test`, Chromium desktop + Pixel 7 emulation).

| ID | Page/Component | Scenario | Priority | Status | Test File |
|---|---|---|---|---|---|
| UI-001 | Home | Loads, URL, title, meta description, main + h1 | Critical | Passed | routes/home.spec.ts |
| UI-002 | Home | Title/location/tagline rendered | High | Passed | routes/home.spec.ts |
| UI-003 | Home | Article labelled by name heading | Medium | Passed | routes/home.spec.ts |
| UI-004 | Home | No console errors / uncaught exceptions | High | Passed | routes/home.spec.ts |
| UI-005 | Favicon | `/favicon.svg` served as SVG | Low | Passed | routes/home.spec.ts |
| UI-006 | Routing | Unknown path falls back to the card | Low | Passed | routes/home.spec.ts |
| UI-007 | Avatar | Initials "YN", aria-hidden | Medium | Passed | components/card.spec.ts |
| UI-008 | Skills | Five skills listed in order | Medium | Passed | components/card.spec.ts |
| UI-009 | Contact | Email/Phone/GitHub/LinkedIn hrefs, target, rel (4 tests) | High | Passed | components/card.spec.ts |
| UI-010 | Contact | Exactly four links | Low | Passed | components/card.spec.ts |
| UI-011 | Contact | External link opens new tab, current page unchanged (external site stubbed) | High | Passed | components/card.spec.ts |
| UI-012 | Contact | Keyboard focus shows outline | Medium | Passed | components/card.spec.ts |
| UI-013 | Contact | Hover changes border color | Low | Passed (desktop); Skipped (mobile, touch) | components/card.spec.ts |
| UI-014 | Theme | Dark mode changes background | Medium | Passed | components/card.spec.ts |
| UI-015 | Responsive | No horizontal overflow at 320/375/430/768/1280/1920 | High | Passed | responsive/responsive.spec.ts |
| UI-016 | Responsive | Card and links within viewport width at all six sizes | High | Passed | responsive/responsive.spec.ts |
| UI-017 | Responsive | All 4 links present and reachable at all six sizes | Medium | Passed | responsive/responsive.spec.ts |

Not tested (feature does not exist): forms, modals, dropdowns, tabs, auth, search, user journeys beyond opening a contact link.
