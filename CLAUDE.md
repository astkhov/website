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

- Hash routing in `src/App.tsx` (`#/`, `#/proekty`, `#/kakoj-proekt`, `#/kakoj-proekt/1..5`, `#/pressa`, `#/partnery`), so deep links work on GitHub Pages. Pages are in `src/pages/`; `Sidebar.tsx` and `Footer.tsx` are shared.
- `src/texts.ts` — long texts (home bio, project descriptions, contacts intro) copied from the original site. `ProjectText.tsx` renders them.
- The contacts form has no backend: submitting opens the visitor's mail app (`mailto:`).
- `Lightbox.tsx` is the full-screen viewer on the press page; tab titles come from `pageTitle()` in `content.ts`.
- `неиспользуемые/` holds files from the site export that the site does not use (git-ignored).
- `src/content.ts` — text, menu, social links, project types and their PDF file names.
- `src/media.ts` — image paths (under `public/img/`) for home, portfolio, press and partners. Use `asset()` from `src/asset.ts` for any file in `public/` so the deploy base path is respected.
- `public/img/` holds web-sized copies, `public/docs/` the PDFs. Full-size source photos are in `originals/` (git-ignored).
- `src/styles.css` — all styling; desktop is a centred 980px frame with full-bleed backgrounds matching elenaastakhova.com, below 1000px it stacks.
- Two tsconfigs are referenced from `tsconfig.json`: `tsconfig.app.json` (strict, `src/`) and `tsconfig.node.json` (`vite.config.ts`).

## Tests

Playwright UI tests live in `tests/ui/` (`routes/`, `components/`, `responsive/`, `helpers/`). `TEST_MATRIX.md`, `ROUTE_INVENTORY.md` and `TEST_REPORT.md` document coverage; update them with the tests. Tests assert the current text in `content.ts`, so update them when content changes. Every test stubs Google Fonts via `stubFonts` so it works offline.

## CI/CD

`.github/workflows/ci-cd.yml` (GitHub Actions): on every push to `main`, every pull request and manual dispatch, the `test` job runs `npm ci`, `npm run build` (typecheck + build) and `npx playwright test` (the Playwright report is uploaded as an artifact). On pushes to `main` only, the `deploy` job then rebuilds with `VITE_BASE=/<repo>/` and publishes `dist/` to GitHub Pages. `vite.config.ts` reads `VITE_BASE` for the `base` path (default `/`, so local dev and tests are unaffected). Pages must be enabled once in the repo: Settings > Pages > Source: GitHub Actions.

## Environment

IntelliJ IDEA project, JDK setting is irrelevant to this TypeScript code. Requires Node 20.19+ / 22.12+ (Vite 8).

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues (`astkhov/website`), managed with `gh`. See `docs/agents/issue-tracker.md`.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. See `docs/agents/triage-labels.md`.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. See `docs/agents/domain.md`.
