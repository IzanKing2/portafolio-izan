# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Language

Respond to the user in Spanish (español). Code, identifiers, and comments stay in English as the rest of the codebase does.

## Commands

```bash
npm run dev       # Vite dev server
npm run build     # vite-react-ssg build (SSG, prerenders es/en) + scripts/gen-sitemap.mjs
npm run preview   # Serve the built dist/ locally
npm run test      # Vitest (watch mode)
npm run test -- --run             # Vitest single run (what CI uses)
npm run test -- --run Navbar      # Run a single test file/pattern
npm run lint       # Oxlint
```

CI (`.github/workflows/ci.yml`) runs on push/PR to `main`/`master`: `npm ci` → `npm run test -- --run` → `npm run build`. No lint step in CI.

## Architecture

This is a **statically pre-rendered** (SSG) bilingual portfolio, not a plain SPA — built with `vite-react-ssg`, not `react-dom` directly.

- `src/main.tsx` calls `ViteReactSSG({ routes })` from `src/App.tsx`.
- Routes (`src/App.tsx`): `/:lang` → `Home`, `/:lang/projects` → `ProjectsDetail` (technical write-ups per project) and `/:lang/evolution` → `Evolution` (history of this portfolio), all statically generated for each locale via `getStaticPaths`; `/` → `RootRedirect`, a client-only component that reads `localStorage('lang')` / `navigator.language` and redirects to `/es` or `/en`.
- `src/pages/Home.tsx` reads `lang` from the route, wraps everything in `I18nProvider`, and composes the page: `Navbar`, `Hero` are eager; everything below the fold (`Proyectos`, `BetweenStory`, `Method`, `Tecnologias`, `Experiencia`, `SobreMi`, `Contacto`) is `lazy()`-loaded inside one `Suspense`.
- `npm run build` outputs prerendered `dist/es/index.html` and `dist/en/index.html`, then `scripts/gen-sitemap.mjs` writes `dist/sitemap.xml` with hreflang alternates for both locales (`VITE_SITE_URL` env var overrides the canonical origin, default `https://izancarlo.dev`).

### i18n

- `src/i18n/config.ts` defines `locales = ['es', 'en']`, `defaultLocale = 'es'`, and derives `TranslationKey` from the keys of `locales/es/common.json` — so the two locale JSON files (`src/i18n/locales/{es,en}/common.json`) **must stay in sync key-for-key**, or TypeScript will flag missing keys when the dictionaries are typed against `TranslationKey`. `src/i18n/__tests__/translations.test.ts` also checks this.
- `I18nProvider` (`src/i18n/I18nProvider.tsx`) provides `{ locale, t }` via context; components call `useTranslation()` for simple string lookups.
- Larger, structured content (projects, experience, method steps, tech groups) is **not** stored as flat translation strings. Instead it follows a `*Base` / `*I18n` split merged by `mergeLocalized()` (`src/i18n/utils.ts`):
  - A locale-agnostic `Record<Id, Base>` (stack, links, flags, numbers — same across languages).
  - A `Record<Locale, Record<Id, Translated>>` (titles/descriptions per language).
  - `mergeLocalized` zips them into an ordered array keyed by `id`, using the **insertion order of the base record's keys** as the display order (e.g. `getProjects()` in `src/data/projects.ts` — the first key in `projectsBase` is the one that gets the "featured" card treatment in `Proyectos.tsx`, since that component styles `index === 0` specially).
  - This pattern is used in `src/data/projects.ts`, `src/data/technologies.ts`, `src/data/experience.ts`, `src/data/method.ts`, `src/data/betweenStory.ts`, `src/data/evolution.ts` and `src/data/projectDetails.ts` (content of the `/projects` page; keep es/en entries the same length, a test checks it). When adding an entry (e.g. a new project), add it to both the `*Base` record and every locale's `*I18n` record with matching `id`.

### Decorative and interactive components

- `Companion.tsx` (Home only) is a pixel-art mascot that comments on the section being read. Its lines are pre-written `companion.*` translation keys, not a live AI. It finds sections by DOM id (`hero`, `projects`, `method`, `tech`, `experience`, `about`, `contact`), so adding or renaming a section means updating its `comments` map and both locale files. It persists `companion-muted` and `companion-welcomed` in `localStorage`.
- `NeuralBrainCanvas.tsx` (rendered by `Hero`) is a canvas particle network that forms a brain; target points come from `brainShape.ts`. As the hero scrolls away the particles flow to `--thread-x`, the vertical line defined in `index.css`: the canvas repeats that formula, so change both together. It only animates while on screen, is `aria-hidden`, draws a static frame under `prefers-reduced-motion`, and hardcodes its accent color (`rgba(245, 196, 0, …)`) instead of reading the CSS tokens.

### Motion

- Shared values live in `--ease-*` / `--dur-*` (`index.css`) and `src/motion.ts` (`reveal` is the one entrance used by every section). Use them instead of new curves.
- Scroll-linked pieces use Framer Motion's `useScroll`: `BetweenStory` (pinned with CSS `sticky`; the media query in its CSS module turns it into a plain list on small screens and with reduced motion), `Pipeline` and `ExperienceItem`.
- `MotionConfig reducedMotion="user"` wraps Home and Evolution. Anything animated outside Framer Motion must check `prefers-reduced-motion` itself.
- Going from a project card to its write-up uses cross-document view transitions (enabled inline in `index.html`); the title pair is named in `Proyectos.tsx` and in the `pagereveal` listener of `index.html`. Test it on a real static host: `vite preview` serves the wrong page for `/es/projects` without a trailing slash.

### Evolution page

`src/data/evolution.ts` lists the stages of this portfolio, oldest first, with captures in `src/assets/evolution/` made by rebuilding each version from git. After a major redesign, add a stage and refresh `v6-hero.jpg` (the "after" side of the slider).

### Between project page (media and PDF sheet)

- The `betweengame` entry in `src/data/projectDetails.ts` has extra blocks rendered by `ProjectsDetail`: `media` (from `src/data/betweenMedia.ts`, assets in `src/assets/between/`), `architecture` (`BetweenArchitecture.tsx`) and `pdf` (one download per locale).
- `mediaCaptions` (per locale) is matched to media by position: videos first, then gallery images.
- `public/ficha-between-{es,en}.pdf` are committed build artifacts generated by hand, not by `npm run build`: `npm i --no-save playwright-core`, then `node scripts/gen-ficha-pdf.mjs` (needs an installed Chrome or Edge; `BROWSER_PATH` overrides it). The script has **its own copy** of the text, metrics and stack, so update it together with `projectDetails.ts` and regenerate. It also hardcodes `SITE` (`https://portafolio-izan.vercel.app`), independently of `VITE_SITE_URL`.

### Styling

- One global stylesheet (`src/index.css`) defines CSS custom properties as the design-token source of truth: `--color-*` (dark theme by default, `[data-theme='light']` override), `--font-main`/`--font-mono`, `--radius`, `--shadow-card`, `--max-width`. See `DESIGN.md` for the fuller rationale.
- Styled components have a matching CSS Module in `src/styles/<Component>.module.css` — no UI framework/library is used.
- `ProjectPreview.tsx` renders a fake "browser chrome" mockup whose inner content shape is driven by a `variant` prop (`grid` | `list` | `api` | `mobile`) declared per-project in `src/data/projects.ts`; used for projects without a real screenshot (`project.imagen` takes priority when present and is imported as a bundled asset, not a path string).

### Navigation across pages

Navbar/Footer anchors go through `useSectionHref()` so `#projects` stays local on Home but becomes `/es#projects` on other pages. Adding a new page also means adding it to `ROUTES` in `scripts/gen-sitemap.mjs`.

### SEO

`src/components/SEO.tsx` + `src/i18n/site.ts` build per-locale `<title>`, meta description, canonical URL, hreflang alternates, and `og:image`/`twitter:image` from `SITE_URL`/`OG_IMAGE_URL`/`ogLocaleMap`.
