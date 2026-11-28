# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

One-page portfolio landing site for an interior designer (layout modelled on elenaastakhova.com). Stack: React 19, TypeScript 7, Vite 8 (ES modules, no router, no backend).

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck (`tsc -b`) then production build into `dist/`
- `npm run typecheck` — typecheck only
- `npm run preview` — serve the built `dist/`
- `npx playwright test` — run UI tests (Chromium desktop + Pixel 7); starts the dev server on port 5173 if it is not running. HTML report: `npx playwright show-report`

There is no linter configured.

## Architecture

- `src/content.ts` — the single source of truth for page content (`profile`: name, subtitle, headline, tagline, bio paragraphs, image paths, menu items, email, copyright, social links). Edit this file to change what the page shows rather than editing JSX.
- `src/App.tsx` — renders the page from `profile`. Images with an empty path render as striped placeholders (`Photo` component); put real files in `public/` and set `portrait`, `hero`, `badges` in `content.ts`.
- `src/styles.css` — all styling. Desktop layout is a fixed grid (230px white margin, 643px dark panel with absolutely positioned children, hero photo filling the rest, 688px tall); below 1000px it stacks into one column. Fonts (Forum, Jura, Hind) come from Google Fonts via `@import`.
- Two tsconfigs are referenced from `tsconfig.json`: `tsconfig.app.json` (strict, `src/`) and `tsconfig.node.json` (`vite.config.ts`).
- Menu and social links point to the real pages on elenaastakhova.com and the real social profiles (social links open in a new tab); the original site's other pages are not implemented here.

## Tests

Playwright UI tests live in `tests/ui/` (`routes/`, `components/`, `responsive/`, `helpers/`). `TEST_MATRIX.md`, `ROUTE_INVENTORY.md` and `TEST_REPORT.md` document coverage; update them with the tests. Tests assert the current text in `content.ts`, so update them when content changes. Every test stubs Google Fonts via `stubFonts` so it works offline.

## CI/CD

`.github/workflows/ci-cd.yml` (GitHub Actions): on every push to `main`, every pull request and manual dispatch, the `test` job runs `npm ci`, `npm run build` (typecheck + build) and `npx playwright test` (the Playwright report is uploaded as an artifact). On pushes to `main` only, the `deploy` job then rebuilds with `VITE_BASE=/<repo>/` and publishes `dist/` to GitHub Pages. `vite.config.ts` reads `VITE_BASE` for the `base` path (default `/`, so local dev and tests are unaffected). Pages must be enabled once in the repo: Settings > Pages > Source: GitHub Actions.

## Environment

IntelliJ IDEA project, JDK setting is irrelevant to this TypeScript code. Requires Node 20.19+ / 22.12+ (Vite 8).
