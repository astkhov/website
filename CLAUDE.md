# CLAUDE.md

Portfolio site of interior designer Elena Astakhova, a clone of https://www.elenaastakhova.com/. The original is the reference for look, texts and behaviour, except for deliberate differences: every page has a dark background above a white footer, the footer year is the current one, on desktop the brand and menu sit up to 24px further left so they stay clear of the content, and there is no empty white space under the footer (short pages stretch the dark background), and each page's content is centred between the top and bottom of the dark background. Static React + Vite site without a backend; pages are hash routes (`src/App.tsx`), so deep links work on GitHub Pages.

## Commands

Scripts are in `package.json`. `npm run build` is also the typecheck; there is no linter.

`npx playwright test` runs the UI tests on desktop and mobile. It reuses whatever is already serving port 5173, so make sure that is this project.

## Conventions

- Reference every file in `public/` through `asset()` (`src/asset.ts`), which adds the deploy base path.
- Content lives apart from components: `src/content.ts` (menu, links, project types, PDF names, tab titles), `src/texts.ts` (long texts copied from the original), `src/media.ts` (image paths).
- Desktop is a centred 980px frame with full-bleed backgrounds; below 1000px it stacks. Check layout changes at both.
- The contacts form opens the visitor's mail app (`mailto:`).

## Tests

A change to content or UI includes, in the same change, the specs in `tests/ui/` (they assert the current text) and the coverage notes `TEST_MATRIX.md`, `ROUTE_INVENTORY.md`, `TEST_REPORT.md` beside them. New tests call `stubFonts` so they run offline.

## Folders outside git

- `originals/`: the only copy of the full-size photos (`public/img/` holds web-sized versions). Keep it; `git clean -X` would delete it.
- `unused/`: files from the original site export that the site does not use.

## Deploy

`.github/workflows/ci-cd.yml` tests pull requests and pushes to `main`, and deploys `main` to GitHub Pages with `VITE_BASE=/<repo>/`. A push to a branch without a pull request runs nothing. The repository setting Pages > Source must be "GitHub Actions".

## Agent skills

### Issue tracker

Issues and specs live in GitHub Issues (`astkhov/website`), managed with `gh`. Read `docs/agents/issue-tracker.md` before creating, reading or updating one.

### Triage labels

Default labels: `needs-triage`, `needs-info`, `ready-for-agent`, `ready-for-human`, `wontfix`. Read `docs/agents/triage-labels.md` when triaging.

### Domain docs

Single-context: `GLOSSARY.md` and `docs/adr/` at the repo root. Read `docs/agents/domain.md` before exploring the codebase.
