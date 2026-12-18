# dorottya. — Portfolio

Responsive React 19 + TypeScript portfolio based on the Figma design. React Router manages browser navigation. Vite builds the app and a React server-rendering script prerenders each route to its own directory, so GitHub Pages supports direct links, refreshes and navigation without JavaScript.

## Local development

- Node.js 22+ and npm
- `npm ci`
- `npm run dev` — open the printed /portfolio/ URL
- `npm run build` — type-check, bundle and prerender each route
- `npm test` — verify production output
- `npm run preview` — preview the production build

## GitHub Pages

The default base is lowercase `/portfolio/`. Set `PORTFOLIO_BASE=/` at build time for a custom root domain. The deployable artifact is `dist/`. Legacy .html links remain available. No separate running backend is required for this portfolio; external contact links do not collect personal data.

## Pages

Home, About, Experience & Education, My Work, MealThinker, Bachelor’s thesis, Creative Corner, four creative libraries, and Contact. MealThinker describes personal contributions and the team process with three credited screenshots from the portfolio design. The interactive team prototype and source files are not published. The thesis summary uses only confirmed facts.

## Internationalization

English is the default at existing URLs; Finnish and Hungarian use /fi/ and /hu/ under the portfolio base. The language switcher stays on the current page and all versions are prerendered, including translated titles, descriptions, document language and hreflang links. Edit src/translations.json for Finnish and Hungarian translations when changing visible text. Image captions and alternative text are translated; the original visual assets retain their source language.

## Creative collections

Place approved original images in `public/assets/` and add entries to the relevant `images` array in `src/collections.json` with `src` (filename), descriptive `alt` and optional `caption`. The Canva portfolio supplied 17 creative and professional visuals, optimized into local WebP files; the everyday moments collection retains its empty state because the Canva site did not contain personal everyday photos. Each image links to a full-size version and has translated alternative text and contextual captions. Never add unapproved team or private materials.

## Browser accessibility and responsive regression checks

After building:

```sh
npx playwright install chromium
npm run test:browser
```

The browser suite serves the build beneath `/portfolio/`. It verifies six widths (320–1440 CSS pixels), images, keyboard order, visible focus, skip links, semantic landmarks, reduced motion, enlarged text, axe WCAG A/AA scans, React Router navigation, direct reloads and navigation without JavaScript. Automated checks do not replace manual assistive-technology testing. Use `CHROMIUM_EXECUTABLE` for an installed compatible Chromium.

## Code organisation

- `src/App.tsx` — route registration and the translation provider; no page content.
- `src/pages/` — one named component per page; shared gallery component for creative folders.
- `src/components/` — reusable site layout, localized links, buttons, project cards and statistics.
- `src/content/` — reusable project, experience, about, gallery and contact content. Individual page copy lives alongside its page, with translations in `src/translations.json`.
- `src/routes.ts` and `src/i18n.ts` — route definitions and language utilities. `src/siteMetadata.ts` defines the shared site title and description.
- `src/hooks/usePageNavigation.ts` — document language, metadata and keyboard focus when navigating.
- `src/styles/` — design tokens, shared layout, responsive rules, reflow, collections, project screens and language controls. `src/style.css` imports them in cascade order.
- `scripts/prerender.mjs` — generates complete static HTML for all three languages.
- `tests/` and `scripts/browser-qa.mjs` — build and browser regression checks.

Use `npm run format` to apply the shared Prettier configuration, and `npm run format:check` to check formatting without modifying files. Use the existing design tokens and components for new pages. When adding a page, register its route and title, add the page component to `App.tsx`, update the tests and add translations for new text.
