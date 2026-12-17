# Review findings — first implementation

Three independent reviews checked accessibility, build and GitHub Pages compatibility, and security/content.

## Fixed in the review branch

- **Mobile keyboard focus order:** The visible contact action appeared above the navigation on mobile but focus reached it afterward. The responsive header now exposes only the appropriate contact action for each breakpoint.
- **Image MIME type:** The casual portrait was JPEG bytes with a PNG filename. The asset is now correctly named and referenced as JPEG, without embedded metadata.
- **Regression coverage:** Production tests now resolve all same-origin HTML links and assets under a simulated repository subpath, and verify fragment targets.

## Remaining verification / follow-up

- Perform real browser keyboard, screen reader, zoom and 320px reflow testing. Browser automation could not launch because the local Chromium executable was unavailable; static checks are not a full WCAG conformance audit.
- Finish project case studies and review their content with Dorottya.
- Consider replacing remaining fixed pixel typography with rem units to respect user font preferences.
- Configure GitHub Pages only after the user approves the review PR.

All four production build tests passed after the fixes. No embedded credentials, unexpected tracking, or unresolved local URLs were identified.
