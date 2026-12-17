# Review findings — first implementation

Three independent reviews checked accessibility, build and GitHub Pages compatibility, and security/content.

## Fixed in the review branch

- **Mobile keyboard focus order:** The visible contact action appeared above the navigation on mobile but focus reached it afterward. The responsive header now exposes only the appropriate contact action for each breakpoint.
- **Image MIME type:** The casual portrait was JPEG bytes with a PNG filename. The asset format was corrected, then both portraits were optimized and referenced as WebP, without location metadata.
- **Regression coverage:** Production tests now resolve all same-origin HTML links and assets under a simulated repository subpath, and verify fragment targets.

## Remaining verification / follow-up

- Complete manual screen-reader testing and actual browser-zoom testing on representative devices. Automated Chromium testing and a 200% root text-size simulation have now passed; these do not constitute a complete WCAG conformance audit.
- Finish project case studies and review their content with Dorottya.
- Configure GitHub Pages only after the user approves the review PR.

All four production build tests passed after the fixes. No embedded credentials, unexpected tracking, or unresolved local URLs were identified.

## Browser QA — 17 December 2026

- Found and reproduced horizontal overflow at 320px when text was enlarged to 200% on Home (403px document width) and About (436px). Fixed shrinkable grids, wrapping controls, scalable typography, and adaptive stat columns. Tracked in issue #6.
- Passed 24 Chromium page/viewport combinations (four pages, six widths: 320, 390, 680, 768, 1024, 1440 CSS pixels), including normal and 200% root font sizing.
- Passed 8 axe automated WCAG 2.0/2.1 A/AA scans across all pages at 320px and 1440px with zero reported violations.
- Checked image decoding, local subpath loads, visible keyboard focus, tab order, skip-link activation, semantic landmarks, reduced-motion settings, JavaScript runtime errors and navigation without JavaScript.
- Reproducible command: `npm run test:browser` after building and installing the Playwright Chromium runtime.
- Remaining: manual assistive-technology/device checks and real browser zoom validation before claiming full accessibility conformance.
