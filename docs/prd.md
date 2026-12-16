# Product Requirements Document: The Gilded Hour Cocktail Bar

- Repository: `w0018-craft-cocktail-bar`
- Concept: Craft cocktail bar menu and recipe archive
- Owner: gtkrshnaaa
- Status: Implemented (v1)
- Design direction: Art Deco emerald and brass symmetric menu design

## 1. Product Summary
The Gilded Hour is a design stock craft cocktail bar site with a seasonal menu, recipe notes, tasting flight tray, private event inquiries, and visit guide.

## 2. Goals
- Present each cocktail with clear base spirit, glass, and balance note.
- Make menu browsing and tasting flight planning simple.
- Explain bar craft and hosting options.
- Deliver an Art Deco emerald and brass design distinct from all other stock sites.

## 3. Non-Goals
- No user accounts, payments, or backend service in v1.
- No third-party booking, ticketing, or e-commerce API integrations.

## 4. Target Audience
Local diners, cocktail enthusiasts, and visitors planning a quiet evening or private celebration.

## 5. Brand and Visual Direction
Deep emerald canvas with brass gold lines, cream typography, Poiret One geometric headings, Karla body copy, symmetric ornaments, and deco sunburst details. This repository ships a bespoke `src/styles/site.css` with no shared stock template stylesheet.

## 6. Routes and Information Architecture
| Route | Purpose |
| --- | --- |
| `index.html` | Home with hero, featured items, story band, journal preview, and visit call to action |
| `pages/cocktails.html` | The evening menu catalog with search, filters, and flight |
| `pages/cocktails/<slug>.html` | Eight detail pages with facts, notes, and related items |
| `pages/journal.html` | Journal index |
| `pages/journal/<slug>.html` | Four full journal articles |
| `pages/visit.html` | Visit |
| `pages/events.html` | Private Bar |

## 7. Content Model
- Catalog item: id, name, category, price, unit, badge, short copy, description, notes, story, four fact pairs (Base, Glass, Strength, Garnish), three detail sections, tint, and Three.js model metadata.

## 8. MVP Features
- Home, catalog, eight detail pages, journal index and four articles, and 2 info pages.
- Live search, category filters, empty state reset, quick look modal with focus trap, favorites, and persistent tasting flight drawer.
- Eight procedural Three.js renders screenshotted through headless Chromium and optimized to 720px PNGs.
- Automated Playwright coverage and sealed 100/100 visual verification evidence.

## 9. Interaction and State
- Storage prefix: `craft-cocktail-bar` for favorites and tasting flight state in localStorage.
- Modal and drawer trap focus, close on Escape, and restore focus on close.

## 10. Accessibility and Performance
- Semantic landmarks, skip link, visible focus rings, live status region, and zero automated axe violations.
- Images use intrinsic dimensions, lazy loading below the fold, and compressed optimized PNG renders.

## 11. Technical Constraints
- Static HTML, modular CSS, and classic deferred JavaScript through `window.GildedHourApp`.
- Works from `file://` and from an unprivileged nginx container with dynamic 50% host resource caps.
- Pinned dependencies: `@axe-core/playwright` 4.14.1, `@playwright/test` 1.65.2, `three` 0.187.0.

## 12. Implementation Status
All PRD routes, data models, interactions, Three.js item renders, automated checks, and sealed verification evidence are implemented in v1. Verification package: `tests/verifications/tasks/task-002-craft-cocktail-bar/VERIFICATION.md`.
