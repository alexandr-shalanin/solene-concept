# Solene — Architecture

A light, airy brand site for mental wellness and everyday balance.

## Stack

Vite · React 19 · TypeScript (strict) · Tailwind CSS v4 · react-router-dom ·
motion · Lenis · lucide-react · clsx + tailwind-merge.

Path alias: `@/*` → `src/*`.

## Structure

```
public/images/          image assets (hero-main.webp is the hero photo)
src/
  components/
    layout/             AppLayout, Navbar, Footer (footer still a stub)
    ui/                 Container, Button, SectionLabel, MediaFrame + barrel
  lib/                  cn.ts, motion.ts
  pages/                HomePage, AboutPage, ProgramsPage, JournalPage,
                        BookPage, PlaceholderPage
  providers/            SmoothScrollProvider (Lenis, route scroll reset)
  sections/
    Hero/               Hero + PartnerStrip (Session 1)
    Manifesto/          scroll-read editorial statement + inline photo pills
                       (Session 2)
    DailyRhythm/        dark island: rhythm simulator, practitioner, photos
                       (Session 3)
    Programs/           three tall care-program cards; lime centre card with
                       sculptural photo mask (Session 4)
    Atmosphere/         dissolving portrait + two floating glass cards with
                       micro-parallax (Session 5)
    Approach/           pure editorial block: three open process columns and a
                       height-animated FAQ accordion (Session 6)
    Invitation/         closing dark island: diffused glows, rotating brand
                       watermark, CTA pair and quiet guarantees (Session 7)
    About/              /about editorial spread: studio frame, three
                       principles, working format, founder note (Session 9)
    ProgramsPage/       /programs tabbed explorer, format assurances and a
                       compact closing island (Session 10)
    JournalPage/        /journal editorial index, topic filter and reading
                       sheet (Session 11)
    BookPage/          /book sticky orientation column, four-step booking
                        form and in-place confirmation (Session 12)
  styles/               tokens.css, effects.css
  App.tsx               routing + MotionConfig
```

This file is the canonical map for future sessions. Read it before adding a
section.

## Design rules

- Read `src/styles/tokens.css`. Use tokens; never hard-code brand colors.
- `Huninn` is the accent family and ships at weight 400 only. Use `font-normal`
  (or `.font-accent-display`, which locks 400). Never bold or semibold it.
- Light surfaces cover most of the page. Lime (`--color-accent`) is an accent,
  roughly ≤10% of the visible area.
- Reuse the atmosphere classes in `src/styles/effects.css` (`.glass-light`,
  `.glass-dark`, `.film-grain`, `.fade-*`, `.soft-shadow`).
- Compose UI from `src/components/ui`; do not fork primitives per section.
- Motion comes from `src/lib/motion.ts` (`EASE_CALM`, `SPRING_SOFT`,
  `SPRING_PILL`, `VIEWPORT_ONCE`, `fadeUpVariants`). Do not invent one-off
  timing curves. Respect `useReducedMotion` for scroll-driven transforms.
- Navbar links are routes only — no `#anchor` links.
- Each section lives in `src/sections/<SectionName>/` with an `index.ts`, and is
  composed in `src/pages/HomePage.tsx` in order.

## Navbar

Fixed capsule over the page. On `/` above 72px of scroll it is dark glass over
the hero photo; after that, or on any other route, it becomes light
`.glass-light`. Mobile uses a burger and an animated glass panel; it closes on
route change and Escape. There are no anchor links.

## Hero

`src/sections/Hero/Hero.tsx` is the only scroll-linked section so far:

- full-bleed photo frame that scales to 0.94 and gains a 32px radius by 55% of
  the hero scroll range;
- image blur 2px → 0 and a gentle 0–8% parallax over the first 35%;
- readability gradients, film grain, and a bottom white dissolve that fades out
  as the card contracts;
- staggered `fadeUpVariants` content entrance.

`PartnerStrip.tsx` is a quiet monochrome partner row directly beneath the hero.

## Manifesto

`src/sections/Manifesto/` is the editorial "About us" statement. Copy, pill
assets and emphasis words live in `manifestoData.ts`; the paragraph is flattened
into one token stream so words and pills share a single scroll range.

- `useScroll({ target: textRef, offset: ['start 0.85', 'end 0.52'] })` drives
  per-word opacity from 0.22 to 1. The reveal completes at 50% of that range so
  the last words are fully readable while the paragraph is still centred.
- `InlineMediaPill` expands from 1x to ~1.5x width on hover, click or keyboard
  focus, with a CSS width transition and a slow image scale. Pills use
  `MediaFrame` at `/images/manifesto-pill-{1,2,3}.webp`.
- `prefers-reduced-motion` renders words and pills at full opacity.

## Daily Rhythm

`src/sections/DailyRhythm/` is the dark island that breaks up the light page.

- `DailyRhythm.tsx` places a 12-column grid inside a rounded charcoal island:
  editorial intro, tags and the practitioner card on the left; a light
  `RhythmSimulator` plus two hover-zoom photos on the right. Phase copy, tags and
  asset paths live in `rhythmData.ts`.
- `RhythmSimulator.tsx` switches Morning / Midday / Evening with an accessible
  `aria-pressed` group and a `layoutId` pill. Metrics animate with
  `AnimatePresence`; the 22-capsule bar fills to the phase percentage and waves
  left-to-right with `SPRING_PILL` delays. Clicking a bar selects the phase for
  that third of the day.
- Photos use `MediaFrame` at `/images/rhythm-scene-{1,2}.webp` and
  `/images/specialist-avatar.webp`.

## Programs

`src/sections/Programs/` is the light care-program bento row.

- `programsData.ts` holds the three cards (tag, title, copy, image, and the
  `light` / `accent` variant). Order is light · accent · light.
- `ProgramCard.tsx` renders two treatments. Light cards are white, bordered and
  use `MediaFrame` at a 4:3 ratio; the accent card is a solid lime column whose
  photo is cropped by an inline SVG mask that flows into the card body. Both use
  a double `ArrowUpRight` that swaps diagonally on card hover.
- `Programs.tsx` centres the intro and lays the cards out in a three-column
  stretch grid (`lg`), collapsing to one column below it. Cards reveal with
  `fadeUpVariants` and a 0.1s stagger.
- Every card links to `/programs`. Assets: `/images/program-{therapy,retreats,balance}.webp`.

## Atmosphere

`src/sections/Atmosphere/` is the airy pause after the programs.

- `Atmosphere.tsx` centres the "Our Value" intro, then a full-bleed portrait
  frame whose top and bottom edges dissolve into the page with light gradient
  layers (plus film grain). The photo sits in a `motion.div` at `scale-[1.08]`
  with a ±24px scroll parallax over `['start end', 'end start']`.
- The frame is `min-h-[880px]` on phones and `sm:min-h-[920px]` while the cards
  are stacked, then `md:min-h-[640px]` / `lg:min-h-[700px]` once they sit side
  by side — this keeps visible portrait air above the card stack.
- `GlassCards.tsx` renders the two light frosted cards (`Weekly Stillness`
  chart, `Today's Grounding` rituals) from `atmosphereData.ts`. Each drifts at
  its own rate (20→-16 / 38→-26) on `md+` and stays still for
  `prefers-reduced-motion`. The fade-in runs on an outer wrapper so it never
  fights the parallax `y`.
- Chart bars grow from `origin-bottom` with `VIEWPORT_ONCE` + `EASE_CALM`.
- Asset: `/images/atmosphere-portrait.webp` (placeholder until added).

## Approach

`src/sections/Approach/` is the pure typographic information block after the
atmosphere pause. No cards, fills, shadows or images — only type, air and
hairlines.

- `approachData.ts` holds the three steps (`marker`, `title`, `description`) and
  the five FAQ entries.
- `Approach.tsx` renders a left-aligned "How It Works" intro, then three open
  columns separated by top hairlines. Markers are calm words (`First`,
  `Second`, `Third`) with a lime dot — never numeric indices.
- `FaqAccordion.tsx` is a single-open accordion. The first question is open by
  default; rows are separated by `--color-border-subtle` hairlines. The answer
  animates `height: 0 → auto` plus opacity over 0.38s with `EASE_CALM` inside
  `AnimatePresence initial={false}`. The round `Plus` indicator gains a lime
  fill and rotates 45° when open; `transition-all` is required for the rotation
  under Tailwind v4.

## Invitation

`src/sections/Invitation/` closes the homepage with a dark rounded invitation.

- A `Container` holds the charcoal island (`rounded-[28px]` → `36px`) with two
  diffuse glows (white above, lime below), a `.film-grain` layer and the
  four-petal Solene mark reused as a large watermark at `text-white/[0.035]`.
- The watermark rotates `-12° → 18°` across
  `useScroll({ target: sectionRef, offset: ['start end', 'end start'] })`; the
  rotation is `0` under `useReducedMotion`. The rotation lives on the SVG only,
  never on the fade-up wrapper.
- Content staggers in at 0.08s via `fadeUpVariants` + `VIEWPORT_ONCE`:
  `Begin Gently` label, `Start at your own pace`, one supporting line, the
  accent `Book Intro Session` button (`/book`), the ghost `Explore Programs`
  link (`/programs`) and three lime-dot guarantees under a hairline.
- No photography and no urgency: light, type and the brand mark only.

## About page

`/about` is a compact editorial spread composed in `src/pages/AboutPage.tsx`
from three blocks in `src/sections/About/`. Copy lives in `aboutData.ts`.

- `AboutHero.tsx` opens with `pt-32 sm:pt-40` below the fixed navbar: label,
  64px accent headline and a short subtitle, then a wide 16:10 → 21:10 studio
  frame (`/images/about-space.webp`). The inner photo layer is `scale-[1.08]`
  with a ±20px parallax over `['start end', 'end start']`; the fade-up lives on
  the outer wrapper so transforms never share a `motion.div` with variants.
  Below it, the philosophy splits 5/7: one large thesis and two paragraphs.
- `AboutPrinciples.tsx` is hairline-only typography. The left column states
  "What Guides Us"; the right lists the three principles as open rows with lime
  dots. A quiet three-marker row (`45 min`, `1 : 1`, `Studio & Online`) closes
  the block above a top hairline.
- `FounderNote.tsx` is the compact dark island: two diffuse glows, film grain,
  Dr. Clara Vance's quote (`/images/specialist-avatar.webp`), then the accent
  `Book Intro Session` button and the ghost `Explore Programs` link.

## Programs page

`/programs` is a compact interactive overview composed in
`src/pages/ProgramsPage.tsx` from `src/sections/ProgramsPage/`. Copy and asset
paths for the three directions and three format assurances live in
`programsPageData.ts`.

- `ProgramExplorer.tsx` opens with `pt-32 sm:pt-40` below the fixed navbar:
  left-aligned 62px headline and a quiet supporting paragraph on the right.
  Below it, a segmented tab strip (`role="tablist"`) switches Personal Therapy /
  Guided Retreats / Everyday Balance. The active pill is a `motion.span` with
  `layoutId="programs-active-tab"` and `SPRING_PILL`; tabs use roving focus and
  Arrow/Home/End keys.
- Each panel is a keyed `motion.div` inside `AnimatePresence mode="wait"`
  (opacity + 10px rise, 0.32s `EASE_CALM`). It splits 6/6: a 4:3 `MediaFrame`
  with a `.glass-light` rhythm pill, then tag, title, description, three
  lime-dot inclusions and a Format / Pace row with a dark
  `Start This Path` button (`/book`).
- `ProgramsClosing.tsx` renders three hairline-only assurances
  (`No rigid lock-ins`, `Thoughtful matching`, `Transparent pricing`) and the
  compact dark island with a soft glow, film grain and the accent
  `Book Intro Session` action.
- Assets: `/images/program-{therapy,retreats,balance}.webp`; the shared home
  section in `src/sections/Programs/` is untouched.

## Journal page

`/journal` is a compact editorial index composed in `src/pages/JournalPage.tsx`
from `src/sections/JournalPage/`. Five essays, their dates and reading times
live in `journalData.ts`; the page stays layout-only.

- `JournalIndex.tsx` opens with `pt-32 sm:pt-40` below the fixed navbar:
  `Journal` label, a 62px accent headline and a short supporting paragraph on
  the right. A pill filter (`All / Rest / Clarity / Rituals`) uses a
  `layoutId="journal-filter-pill"` motion fill with `SPRING_PILL`; inactive
  pills are hairline outlines, the active one is charcoal with a lime dot and
  an always-reserved dot slot so widths stay stable.
- The featured essay is one 6/6 split: a 16:10 `MediaFrame`
  (`/images/about-space.webp`) with a slow hover zoom and film grain, then
  metadata, title, excerpt and a `Read Essay` circle. It is shown for `All`
  and when the filter matches its `Clarity` topic.
- The remaining essays are plain full-width rows on hairlines (no cards):
  topic + date (3 cols), title + one-line excerpt (7 cols), reading time +
  arrow (2 cols). Rows filter through `AnimatePresence mode="popLayout"`;
  titles ease right on hover.
- `ArticleReaderSheet.tsx` is a right slide-over (`max-w-[660px]`): backdrop,
  0.45s `EASE_CALM` x-slide, sticky meta header, scrollable article body with
  `data-lenis-prevent`, and a quiet `Book Intro Session` CTA. It locks body
  overflow, closes on Escape and backdrop click, traps initial focus on the
  close button and restores the trigger on exit.

## Book page

`/book` is the site's single booking screen, composed in
`src/pages/BookPage.tsx` from `src/sections/BookPage/`. Options, the four
weekday dates, the four time slots and the practitioner card live in
`bookData.ts`.

- `BookingInfo.tsx` is the left column (`lg:col-span-5 lg:sticky lg:top-32`):
  `Begin Gently` label, 54px accent headline, three lime-dot orientation notes
  on a hairline and the compact Dr. Clara Vance card using
  `/images/specialist-avatar.webp`.
- `BookingForm.tsx` is the only interactive surface: one white
  `rounded-[32px]` card with a `layoutId="book-format-pill"` format switch
  (`SPRING_PILL`), charcoal path pills, weekday and time grids, two short
  contact fields and an optional note.
- Validation is client-side and quiet (`noValidate`): a small warm note under
  the field and a softened `#9A4B3C` border, never a native browser bubble.
  Errors clear as soon as the visitor types.
- On submit, `AnimatePresence mode="wait"` swaps the form for an in-place
  confirmation (0.35s `EASE_CALM`): lime check, booking summary in a light
  `dl`, `Return Home` and a quiet `Change details` that restores every choice
  and field. Focus moves to the confirmation region.
- Numerals use `tabular-nums`; dates read `Tue, Dec 1` and slots `09:30`.

## Assets

Hero photo: `public/images/hero-main.webp` (referenced as
`/images/hero-main.webp`). `MediaFrame` shows a gradient placeholder when an
image is missing.

## Commands

```bash
npm run dev
npm run lint
npm run build
```
