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

Next.js 16 app using the **App Router** (`src/app/`) with three route groups:

```
src/
├── app/
│   ├── page.tsx                  # / (Home) — imports Navbar + Footer directly
│   ├── layout.tsx                # Root layout: html, body, fonts (no nav/footer)
│   ├── globals.css               # Global styles + Tailwind v4 theme tokens
│   ├── (marketing)/              # Public marketing pages — layout adds Navbar + Footer
│   │   ├── about/
│   │   ├── how-it-works/
│   │   ├── pricing/
│   │   ├── gallery/
│   │   ├── faq/
│   │   ├── contact/              # "use client" — form state
│   │   ├── privacy/
│   │   └── terms/
│   ├── (auth)/                   # Sign-in / Sign-up — centered card layout, no nav
│   │   ├── sign-in/              # "use client"
│   │   └── sign-up/              # "use client"
│   ├── (protected)/              # Requires auth — app shell layout with top nav
│   │   ├── studio/               # "use client" — DropZone + API + prompt state
│   │   ├── dashboard/
│   │   └── history/              # "use client" — copy button per row
│   └── api/
│       └── analyze/route.ts      # POST — Cloudflare AI (LLaVA 1.5) image analysis
├── components/
│   ├── DropZone.tsx              # Drag-and-drop file picker (validates type + size)
│   ├── Navbar.tsx                # "use client" — mobile menu toggle
│   ├── Footer.tsx
│   └── ui/
│       ├── Button.tsx            # variant: primary | secondary | ghost | danger
│       └── Card.tsx
├── lib/
│   └── utils.ts                  # cn() class joiner
└── middleware.ts                 # Protects /studio /dashboard /history — stub for now
```

## Key conventions

**Route groups** don't affect URLs — `(marketing)`, `(auth)`, `(protected)` are layout wrappers only.

**Tailwind CSS v4:** Uses `@import "tailwindcss"` and `@theme inline` in `globals.css` to register custom tokens. Theme tokens defined there:
- `--font-headline` → Playfair Display (used as `font-headline` Tailwind class)
- `--font-sans` → Geist Sans
- `--font-mono` → Geist Mono

**Dark-first design:** All components are authored for the dark theme using explicit zinc/indigo Tailwind classes (no `dark:` prefix needed). Background is `bg-zinc-950`, cards are `bg-zinc-900`, accent is `indigo-600`.

**Fonts loaded in `layout.tsx`:** Geist Sans, Geist Mono, Playfair Display — all via `next/font/google`, exposed as CSS variables.

**AI integration:** `src/app/api/analyze/route.ts` calls Cloudflare AI's LLaVA 1.5 endpoint. Requires `CLOUDFLARE_ACCOUNT_ID` and `CLOUDFLARE_API_TOKEN` env vars.

**Auth:** Middleware stub in `src/middleware.ts` — uncomment the session check and wire up your auth provider (NextAuth, Clerk, Lucia, etc.).
