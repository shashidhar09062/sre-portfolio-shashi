# Portfolio Redesign — Final Report

## 1. What was wrong with the old design

- **The About section had lost its subject.** The genuine portrait at
  `public/images/profile.jpg` was not rendered at all; the section was a wall of
  eight identical icon cards behind a 3D portrait frame. It read like a template,
  not like a person.
- **Every section used the same recipe**: centred heading, radial glow, grid
  background, a unique 3D sculpture behind the content, and repeated glass cards.
  Seven different 3D scenes competed with the content instead of supporting it.
- **No shared editorial system.** Type sizes, radii, spacing, borders and accent
  colours varied section by section. The accent palette (cyan, purple, green,
  amber, pink, red, orange) was used without hierarchy.
- **Weak content hierarchy.** Skills were 30+ cards with equal weight; projects
  used "screenshot placeholder" panels and identical card layouts; principles
  used eight cards plus a second card grid.
- **Typography did the least work.** Everything was Inter; no display face carried
  the section headlines, so nothing felt art-directed.
- **Duplicated font loading.** `globals.css` imported Google Fonts while
  `next/font` already self-hosted Inter and JetBrains Mono, causing a second,
  render-blocking request and a font-loading stall in automated browsers.
- **Mobile risk.** The Skills list had no break opportunities between skill names,
  which expanded the grid track to **604 px at a 390 px viewport** (real
  horizontal overflow).

## 2. What was changed

A single editorial design system now drives every section below the hero:

- Near-black paper (`#05070a`), warm off-white ink, one restrained cyan accent,
  hairline borders, no decorative glows.
- **Instrument Serif** display type with Inter for UI/body and JetBrains Mono for
  labels and numerals. Fonts are fully self-hosted through `next/font`.
- Shared primitives: `.ed-section`, `.ed-shell` (max 1280 px), `.ed-eyebrow`,
  `.ed-display`, `.ed-lede`, `.ed-label`, `.ed-tag`, `.ed-btn`,
  `.ed-btn-ghost`, `.ed-link`, `.ed-photo`.
- Alternating, content-led compositions instead of one repeated card layout.

Section by section:

| Section | Composition |
|---|---|
| **About** | Editorial masthead, large genuine portrait (4:5, neutral grade, name overlay), four-row fact table, three-paragraph biography, six "What I work on" disciplines, resume + email actions. No 3D. |
| **Skills** | Sticky section intro beside ten grouped rows with explainable context, lucide icons, no skill cards, no invented proficiency levels. |
| **Experience** | Sticky role/period/stack column beside six grouped workstreams with real responsibilities and technology tags. No invented metrics. |
| **Projects** | Two featured projects in alternating image/content layouts using honest CSS "system sketches" (explicitly labelled **not a screenshot**), plus three supporting rows. Statuses: Production experience, Planned · in design, Exploratory prototype. NEXUS is never presented as shipped. |
| **Principles** | Six numbered typographic principles and one closing quote. No sculpture. |
| **Education & training** | Degree block with SPPU, 2025, CGPA 7.0/10; three training programmes; explicit note that no certification exams are claimed. |
| **Contact** | Large serif closing statement, oversized email link, three contact channels with live URLs, availability line, resume action. |
| **Footer** | Minimal identity, navigation, social links, copyright. |

Animation is limited to a single reduced-motion-aware `Reveal` primitive
(fade + 18 px rise, once, 650 ms). All mouse-move listeners and 3D canvases were
removed from the sections, so scrolling is quiet.

The Home page was not redesigned: `Hero.tsx`, `Navigation.tsx`, the 3D scenes,
`page.tsx` composition and all Home colour/animation classes are untouched.
Only global font wiring changed, using the same Inter/JetBrains Mono families.

## 3. How the previous About section was recovered

- The project directory is **not tracked by Git**: `git rev-parse --show-toplevel`
  resolves to `/home/eazyway`, and `git ls-files` returns nothing for this
  project. There is no earlier commit of `About.tsx` to restore.
- The intended previous direction was recoverable from the project's own design
  record: `DESIGN_SPECIFICATION.md` and `IMPLEMENTATION_REPORT.md` describe the
  About section as a **premium portrait frame built around the actual photograph**.
- That direction is restored — the real `public/images/profile.jpg` is now the
  visual anchor, presented as an editorial portrait rather than inside a 3D
  sculpture. No generated or substitute photograph is used, and the genuine
  resume at `public/resume/Shashidhar_Biradar_Resume.pdf` is linked in About,
  Experience, Education and Contact.

## 4. Files modified

Modified:
- `src/app/globals.css` — editorial tokens/utilities, local font variables,
  removed duplicate Google Fonts import, photo grade
- `src/app/layout.tsx` — Instrument Serif via `next/font`
- `tailwind.config.ts` — font families mapped to the self-hosted variables
- `src/components/sections/About.tsx`
- `src/components/sections/Skills.tsx`
- `src/components/sections/Experience.tsx`
- `src/components/sections/Projects.tsx`
- `src/components/sections/Principles.tsx`
- `src/components/sections/Training.tsx`
- `src/components/sections/Contact.tsx`
- `src/components/sections/Footer.tsx`

Added:
- `src/components/ui/Reveal.tsx` — reduced-motion-aware entrance primitive
- `scripts/capture-redesign.mjs` — Playwright section capture (desktop/mobile)
- `scripts/stitch-screenshots.py` — overlap-aware stitching
- `scripts/verify-layout.mjs` — responsive overflow/console/anchor audit
- `screenshots/desktop/*`, `screenshots/mobile/*`, `screenshots/layout-report.json`
- `REDESIGN_REPORT.md` (this file)

Unchanged: `src/app/page.tsx`, `Hero.tsx`, `Navigation.tsx`, all `src/components/3d/*`
(scene files remain for the Home experience but are no longer imported by the
section components), profile image, resume.

## 5. Screenshots

Desktop (1440 px, full sections):
`screenshots/desktop/` — `home-desktop.png`, `about-desktop.png`,
`about-desktop-reduced.png`, `skills-desktop.png`, `experience-desktop.png`,
`projects-desktop.png`, `principles-desktop.png`, `training-desktop.png`,
`contact-desktop.png`

Mobile (390 px, full sections):
`screenshots/mobile/` — `home-mobile.png`, `about-mobile.png`,
`skills-mobile.png`, `experience-mobile.png`, `projects-mobile.png`,
`principles-mobile.png`, `training-mobile.png`, `contact-mobile.png`,
`navigation-mobile.png`

Before/after Home comparison:
- Before: `reports/screenshots/home-desktop.png`
- After: `screenshots/desktop/home-desktop.png`

The Home layout, headline, profile orbit, navigation, colours and content are
identical; only the live 3D animation frame differs between captures.

## 6. Actual browser verification results

Verified with headless Chromium against the production build
(`next build` + `next start`), WebGL released only for section captures to keep
software rendering stable:

| Check | 1440 | 1280 | 768 | 390 |
|---|---|---|---|---|
| Horizontal overflow | 0 px | 0 px | 0 px | 0 px |
| Console errors | 0 | 0 | 0 | 0 |
| Uncaught page errors | 0 | 0 | 0 | 0 |
| Broken in-page anchors | 0 | 0 | 0 | 0 |
| Nav height | 64 px | 64 px | 64 px | 64 px |

Additional checks:
- `profile.jpg` serves **200 / image/jpeg** and renders (natural width 2584).
- `Shashidhar_Biradar_Resume.pdf` serves **200 / application/pdf**.
- All eight section anchor targets exist; navigation and footer links resolve.
- Reduced-motion About capture shows the same content and layout with no
  entrance animation (`about-desktop-reduced.png`).
- Desktop and mobile screenshots were inspected as a designer. A real mobile
  Skills overflow (604 px scroll width) was found in review, fixed, and re-verified
  at 0 px overflow and visually re-captured.

## 7. Build, lint and TypeScript results

- `npx tsc --noEmit` — **exit 0**, no errors.
- `npx next lint` — **exit 0**; only pre-existing warnings in unused 3D shared
  components (`PortraitFrame`, `RibbonConduit`, `TechBlock`).
- `npm run build` — **exit 0**; static route `/` generated, first-load JS 367 kB.
- No errors were suppressed to make checks pass.

## 8. Remaining issues / notes

- Git history recovery was impossible because the project is untracked; the
  recovered About direction comes from the project's design documentation plus
  the original photograph.
- Project entries use labelled architectural sketches because no genuine
  application screenshots exist in the repository. Real screenshots can replace
  them without changing the layout.
- On narrow widths a skill separator (`·`) can end a wrapped line in Skills; it is
  cosmetic.
- The 3D scene components for non-Home sections remain on disk (no longer
  imported). They can be deleted in a later cleanup if the Home-only 3D direction
  is final.
- The site intentionally has no light theme; the identity is dark editorial.
- Verification used headless Chromium. Manual checks of the mobile menu drawer,
  hover states and real-device Safari/Firefox were not performed.

Nothing was committed, pushed or deployed.
