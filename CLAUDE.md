# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # Start development server (http://localhost:3000)
npm run build    # Production build
npm start        # Run production server
npm run lint     # Run ESLint (core-web-vitals + TypeScript rules)
```

No tests are configured yet.

## Architecture

Next.js 16 app using the **App Router** (`src/app/`). The only source files currently are:

- [src/app/page.tsx](src/app/page.tsx) — home page, the main entry point to edit
- [src/app/layout.tsx](src/app/layout.tsx) — root layout wrapping all pages; loads Geist fonts via `next/font/google` and exposes them as CSS variables (`--font-geist-sans`, `--font-geist-mono`)
- [src/app/globals.css](src/app/globals.css) — global styles

**Tailwind CSS v4:** Uses `@import "tailwindcss"` (not the v3 `@tailwind` directives) and `@theme inline` to map CSS custom properties to Tailwind tokens. Theme customization happens in `globals.css`, not a separate `tailwind.config.js`.

**Dark mode:** Driven by `prefers-color-scheme` media query on CSS variables (`--background`, `--foreground`) in `globals.css`, not via a Tailwind `dark:` class strategy.

**Path alias:** `@/*` → `src/*` (TypeScript `paths` in `tsconfig.json`).
