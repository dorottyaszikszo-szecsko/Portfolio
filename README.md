# dorottya. — Portfolio

A responsive React + TypeScript portfolio based on the Figma design. Six static, prerendered pages are available without JavaScript; React hydrates the pages for future interactive features. The design uses DM Sans and Frank Ruhl Libre, self-hosted fonts, and reusable CSS design tokens.

## Local development

- Node.js 22+ and npm
- `npm ci`
- `npm run dev`
- `npm run build` — type-check, build and prerender each page
- `npm test` — verify the production output after building
- `npm run preview` — preview the production build

## GitHub Pages

The build uses relative asset and page links and is intended for a GitHub Pages repository subpath or custom domain. The `dist/` directory is the deployable artifact. Once the review PR is approved, configure GitHub Pages to use GitHub Actions and add a Pages deployment workflow; do not deploy this review branch directly. Static hosting does not require a separate running backend. A server-backed contact form or other dynamic feature can be added later if needed.

## Status

Homepage, About, Experience & Education, My Work, Creative Corner and Contact are implemented. Team projects are described through text-only summaries of individual contributions; no team deliverables or family images are included. The header opens Contact, and the footer links directly to LinkedIn.

## Creative collections

The creative corner lists three collections. To enable a gallery, place approved original images in `public/assets/` and add entries to the corresponding `images` array in `src/collections.json` with `src` (filename), descriptive `alt` and optional `caption`. The build automatically publishes the gallery and makes its collection card clickable only once it has images. Never add unapproved team or private materials.

## Browser accessibility and responsive regression checks

After building, run:

```sh
npx playwright install chromium
npm run test:browser
```

The browser suite serves the built files beneath `/Portfolio/` to mimic GitHub Pages. It checks all published pages at six widths (320–1440 CSS pixels), images, keyboard order, visible focus, skip links, semantic landmarks, reduced motion, enlarged text, axe WCAG A/AA scans, and navigation with JavaScript disabled. These automated checks do not replace manual assistive-technology testing. An existing compatible Chromium may be supplied via the optional `CHROMIUM_EXECUTABLE` environment variable.
