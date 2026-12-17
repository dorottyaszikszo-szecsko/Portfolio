# dorottya. — Portfolio

A responsive React + TypeScript portfolio based on the Figma design. Four static, prerendered pages are available without JavaScript; React hydrates the pages for future interactive features. The design uses DM Sans and Frank Ruhl Libre, self-hosted fonts, and reusable CSS design tokens.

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

Homepage, About and Experience & Education implement the existing Figma layouts. My Work is a temporary project overview until the detailed cases are designed. No personal family images are included. Contact uses the existing LinkedIn profile.
