# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Overview

One-page business card website. Stack: React 19, TypeScript 7, Vite 8 (ES modules, no router, no backend).

## Commands

- `npm run dev` — start the Vite dev server
- `npm run build` — typecheck (`tsc -b`) then production build into `dist/`
- `npm run typecheck` — typecheck only
- `npm run preview` — serve the built `dist/`

There is no test runner or linter configured.

## Architecture

- `src/content.ts` — the single source of truth for card content (`profile`: name, title, tagline, skills, contact links). The values are placeholders ("Your Name", example.com); edit this file to change what the page shows rather than editing JSX.
- `src/App.tsx` — renders the card from `profile`; avatar initials are derived from the name.
- `src/styles.css` — all styling; colors are CSS variables on `:root` with a `prefers-color-scheme: dark` override.
- Two tsconfigs are referenced from `tsconfig.json`: `tsconfig.app.json` (strict, `src/`) and `tsconfig.node.json` (`vite.config.ts`).

## Environment

IntelliJ IDEA project, JDK setting is irrelevant to this TypeScript code. Requires Node 20.19+ / 22.12+ (Vite 8).
