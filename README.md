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

Home, About, Experience & Education, My Work, MealThinker, Bachelor’s thesis, Creative Corner, three creative libraries, and Contact. MealThinker describes personal contributions and the team process with three credited screenshots from the portfolio design. The interactive team prototype and source files are not published. The thesis summary uses only confirmed facts.

## Creative collections

Place approved original images in `public/assets/` and add entries to the relevant `images` array in `src/collections.json` with `src` (filename), descriptive `alt` and optional `caption`. The galleries are already accessible, using a clear empty state until images are available. Never add unapproved team or private materials.

## Browser accessibility and responsive regression checks

After building:

```sh
npx playwright install chromium
npm run test:browser
```

The browser suite serves the build beneath `/portfolio/`. It verifies six widths (320–1440 CSS pixels), images, keyboard order, visible focus, skip links, semantic landmarks, reduced motion, enlarged text, axe WCAG A/AA scans, React Router navigation, direct reloads and navigation without JavaScript. Automated checks do not replace manual assistive-technology testing. Use `CHROMIUM_EXECUTABLE` for an installed compatible Chromium.
