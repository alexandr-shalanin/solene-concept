# Solene

Calm mental wellness & everyday balance. A light, airy, slow-paced brand site.

## Stack

- Vite + React 19 + TypeScript (strict)
- Tailwind CSS v4 via `@tailwindcss/vite`
- react-router-dom
- motion (physics + scroll reveals)
- lenis (soft inertial scroll)
- lucide-react (stroke `1.75`)
- clsx + tailwind-merge (`cn`)

Path alias: `@/*` → `src/*`.

## Foundation map

```
src/
  components/layout/   AppLayout, Navbar (stub), Footer (stub)
  components/ui/       Container, Button, SectionLabel, MediaFrame
  lib/                 cn.ts, motion.ts
  pages/               HomePage (slot skeleton), PlaceholderPage
  providers/           SmoothScrollProvider (Lenis)
  sections/            isolated future sections
  styles/              tokens.css, effects.css
public/images/         image assets (empty placeholder)
```

## Working rules for new sections

1. Read `src/styles/tokens.css` — use tokens, never hard-coded brand colors.
2. Read `src/lib/motion.ts` — use `EASE_CALM`, `SPRING_SOFT`, `SPRING_PILL`, `VIEWPORT_ONCE`, `fadeUpVariants`.
3. Compose from `src/components/ui` (`Container`, `Button`, `SectionLabel`, `MediaFrame`).
4. Put each section in its own folder: `src/sections/<SectionName>/index.tsx`.
5. Huninn has a single weight (400). Never use `font-bold` / `font-semibold` with the accent font.

## Commands

```bash
npm run dev
npm run build
npm run lint
```
