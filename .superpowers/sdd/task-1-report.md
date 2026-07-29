# Task 1 Report: Project Scaffolding

## Status: DONE_WITH_CONCERNS

## Commands Run

1. `npx create-vite@latest . --template react-ts --overwrite` — Scaffolded Vite 8 + React 19 + TypeScript into project root.
2. `npm install react-router-dom react-icons @emailjs/browser` — Installed runtime dependencies.
3. `npm install -D tailwindcss @tailwindcss/vite vitest @testing-library/react @testing-library/jest-dom @testing-library/user-event jsdom` — Installed dev dependencies.
4. `rm -rf node_modules package-lock.json && npm install` (with Node 25) — Fixed rolldown native binding issue.
5. `npx vitest run` — 1 test passing.
6. Dev server verified via `curl http://localhost:5173` — returns valid HTML.

## Files Created / Modified

- `/Users/jacopocariato/Documents/codes/salum-guitars/vite.config.ts` — Configured with `@tailwindcss/vite`, Vitest (jsdom, globals, setupFiles).
- `/Users/jacopocariato/Documents/codes/salum-guitars/src/index.css` — Tailwind v4 `@import "tailwindcss"` + `@theme` with project palette (`--color-dark`, `--color-accent` #c8915c, etc.).
- `/Users/jacopocariato/Documents/codes/salum-guitars/src/App.tsx` — BrowserRouter shell with 3 routes (`/`, `/contact`, `/gwizard`). Named export.
- `/Users/jacopocariato/Documents/codes/salum-guitars/src/main.tsx` — StrictMode entry point. Named import of `App`.
- `/Users/jacopocariato/Documents/codes/salum-guitars/src/test-setup.ts` — `@testing-library/jest-dom/vitest` import.
- `/Users/jacopocariato/Documents/codes/salum-guitars/src/App.test.tsx` — Smoke test: renders home route, checks `"Home"` text.
- `/Users/jacopocariato/Documents/codes/salum-guitars/tsconfig.app.json` — Added `"strict": true`.
- `/Users/jacopocariato/Documents/codes/salum-guitars/tsconfig.node.json` — Added `"strict": true`.
- `/Users/jacopocariato/Documents/codes/salum-guitars/package.json` — Added `"test": "vitest run"` script.

## Boilerplate Removed

- `src/App.css` — deleted.
- `src/assets/` (hero.png, react.svg, vite.svg) — deleted.

## Tests

`npx vitest run` → 1 test file, 1 test passed (469ms). All green.

## Dev Server

Vite 8.1.5 starts in ~273ms. `curl http://localhost:5173` returns valid HTML with `<div id="root">`.

## Concerns

### Node Version Mismatch

The active nvm Node is v22.10.0. Vite 8 / rolldown requires `^20.19.0 || >=22.12.0`. Node 22.10.0 is **2 minor versions short** of the lower bound (`22.12.0`), which causes `@rolldown/binding-darwin-arm64` (optional native dep) to not be installed by npm.

**Workaround applied:** All npm commands were run with Node 25.9.0 (`/opt/homebrew/opt/node@25`), which is available on the system. Tests and dev server work correctly with this version.

**Recommended fix:** Run `nvm install 22.14.0 && nvm alias default 22.14.0` (or use Node 25 via brew) to avoid needing the PATH workaround in day-to-day development. A `.nvmrc` with `25` would pin this automatically.

### `--overwrite` Side Effect

`create-vite@latest . --overwrite` deleted `.superpowers/sdd/progress.md` and two `docs/` markdown files that existed in the root. These were recovered from git (`git checkout HEAD -- <files>`). No data was lost.
