# Hornvin Smart Business Web

Marketing and information site for **Hornvin** high-performance lubricants: automotive and industrial positioning, product range, company story, and contact paths. Built as a modern [Next.js](https://nextjs.org/) App Router application with a Hornvin-specific design system (colors, typography, motion).

## Tech stack

| Area | Choice |
|------|--------|
| Framework | [Next.js](https://nextjs.org/) 16 (App Router) |
| UI | [React](https://react.dev/) 19 |
| Language | [TypeScript](https://www.typescriptlang.org/) (strict mode) |
| Styling | [Tailwind CSS](https://tailwindcss.com/) v4 with `@import "tailwindcss"` and `@theme` in `app/globals.css` |
| Fonts | [next/font](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) — Manrope (body), Space Grotesk (display) |
| Linting | [ESLint](https://eslint.org/) 9 with `eslint-config-next` (Core Web Vitals + TypeScript) |
| Bundler / dev | Next.js default (Turbopack in dev where applicable) |

## Prerequisites

- **Node.js** — use an LTS release compatible with your Next.js version (for Next 16, Node **20.9+** or **22+** is a safe default). Check with `node -v`.
- **npm** (ships with Node) or another compatible package manager.

## Getting started

```bash
git clone <repository-url>
cd hornvin-smart-business-web
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in the browser. The dev server uses hot reload for layout, pages, and components.

## npm scripts

| Script | Purpose |
|--------|---------|
| `npm run dev` | Start the development server (`next dev`). |
| `npm run build` | Production build (`next build`). |
| `npm run start` | Run the production server after a build (`next start`). |
| `npm run lint` | Run ESLint across the project. |

## Project layout

```
app/                 # App Router: layouts, pages, global CSS, app icon
  layout.tsx         # Root layout, fonts, default metadata
  page.tsx           # Home (landing sections)
  globals.css        # Tailwind import + Hornvin CSS variables + theme tokens
  about/             # About page
  products/          # Products page
  contact/           # Contact page
  privacy/           # Privacy page
  terms/             # Terms page
components/          # Reusable UI (Navbar, Hero, Footer, sections, Logo, etc.)
lib/
  hornvin-brand.ts   # Logo URL + env override (see below)
next.config.ts       # Next.js config (e.g. remote image patterns)
postcss.config.mjs   # PostCSS: @tailwindcss/postcss
eslint.config.mjs    # Flat ESLint config
tsconfig.json        # TypeScript; path alias `@/*` → repo root
```

Path alias: imports like `@/components/Navbar` resolve to the repository root.

## Routes and content

- **`/`** — Landing: hero, about snippet, product range, differentiators, industries, footer.
- **`/about`**, **`/products`**, **`/contact`** — Dedicated pages linked from the navbar.
- **`/privacy`**, **`/terms`** — Legal-style pages.

Navigation is defined in `components/Navbar.tsx` (including anchor `/#industries` on the home page).

## Configuration and environment

### Environment variables

| Variable | Required | Description |
|----------|----------|-------------|
| `NEXT_PUBLIC_HORNVIN_LOGO_URL` | No | Public URL for the Hornvin logo used in the navbar, hero, and panels. If unset, the app falls back to a default URL documented in `lib/hornvin-brand.ts`. For long-term stability, host the logo under `public/` (e.g. `public/hornvin-brand.png`) and set `NEXT_PUBLIC_HORNVIN_LOGO_URL=/hornvin-brand.png`. |

Create a `.env.local` file in the project root (it is gitignored). Do not commit secrets; only `NEXT_PUBLIC_*` values are exposed to the browser.

### Images and `next.config.ts`

`next.config.ts` allows optimized remote images from `media.licdn.com` (used for the default logo path). If you add other remote hosts, extend `images.remotePatterns` accordingly.

### Brand and styling

- **Colors and tokens** — CSS custom properties and Tailwind theme extensions live in `app/globals.css` (`:root` and `@theme inline`).
- **Logo source** — Centralized in `lib/hornvin-brand.ts`.

## Production build

```bash
npm run build
npm run start
```

The build output is generated under `.next/` (ignored by git). For static export, you would need an explicit `output: "export"` configuration; this project targets the standard Node server by default.

## Deployment

The repo includes a `.vercel` ignore pattern for local Vercel CLI state. Typical deployment:

1. Connect the repository to [Vercel](https://vercel.com/) (or another Next.js-compatible host).
2. Set `NEXT_PUBLIC_HORNVIN_LOGO_URL` in the project environment if you use a self-hosted logo.
3. Use the default build command `next build` and output configuration suggested by the platform.

## Code quality

- Run **`npm run lint`** before opening a pull request.
- TypeScript **`strict`** mode is enabled in `tsconfig.json`.



---


