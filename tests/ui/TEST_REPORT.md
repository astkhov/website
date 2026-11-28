# UI Test Report

## 1. Project overview
- Framework: React 19, TypeScript, Vite 8 (no router, no backend). Package manager: npm.
- Test infrastructure: `@playwright/test` 1.65.1 and `playwright.config.ts`.
- App URL: `http://localhost:5173` (config starts `npm run dev`, reuses a running server).
- Projects: `chromium` (Desktop Chrome), `mobile-chrome` (Pixel 7). Chromium only; Firefox/WebKit not run.
- The site is a one-page interior-designer landing page (dark panel with menu and intro, hero photo, footer).

## 2. Website discovery
- Routes: 1 real route (`/`) plus `/favicon.svg` asset. Unknown paths render the same page (SPA fallback), no 404 page.

## 3. Tests
- Files: 3 specs + 1 helper (`routes/home.spec.ts`, `components/site.spec.ts`, `responsive/responsive.spec.ts`, `helpers/console.ts`).
- Categories: page load, content, menu, footer links, placeholders, desktop geometry, responsive (7 viewports), console errors.
- Google Fonts is stubbed in every test, so runs are offline-safe.

## 4. Execution results (`npx playwright test`, 1 run)
| Metric | Result |
|---|---:|
| Total executions | 78 |
| Passed | 56 |
| Failed | 0 |
| Skipped | 22 |
| Pass rate (executed) | 100% |

Skips are intentional: responsive executions (21) and the desktop-geometry test (1) on `mobile-chrome`, since viewports are set explicitly and run on desktop Chromium only.

## 5. Route coverage
Discovered 1 route (+1 asset), tested 1 (+1 asset): 100%.

## 6. Limitations
- Menu and social links point to external sites; tests assert `href`/`target`/`rel` only and never follow them.
- Photos and badges are placeholders, so image rendering is not tested; update `UI-009` when real images are added.
- No visual-regression baselines, no Firefox/WebKit, no accessibility audit tooling.
- Tests assert current content from `src/content.ts`; update them when it changes.

## 7. Recommendations
1. Add `@axe-core/playwright` for accessibility checks.
2. Add screenshot baselines once real photos are in place.
3. Drive test expectations from `src/content.ts` to survive content edits.

## Run
`npx playwright test` (HTML report: `npx playwright show-report`).
