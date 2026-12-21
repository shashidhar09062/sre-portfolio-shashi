# Final visual review — Shashidhar Biradar portfolio

Date: 2026-12-11
Scope: final refinement only. No redesign, no deployment, no commit, no push.

## 1. What was inspected

Live production build (`next start`) at 1440, 1280, 768 and 390 px, with captured
screenshots of Home, About, Skills, Experience, Projects, Principles, Education,
Contact, the footer and the open mobile navigation.

## 2. Findings and fixes

### 2.1 Skills separators (fixed)
The skill lists were a single flex row of `skill + inline "·"` groups. Because the
separator lived inside the wrapped unit, a line could end on a `·`
(`Linux · Ubuntu · systemd · Shell scripting ·` / `Performance tuning`).

Now each group renders a semantic `<ul>` / `<li>` list. Separation comes from
controlled spacing (`gap-x-5`, `gap-y-1`) instead of inline characters, so no
separator can ever be orphaned at the start or end of a line at any width.
The summary label was also changed from `10 groups · hands-on practice` to
`10 groups, hands-on practice` for the same reason.

### 2.2 Project article order on mobile (fixed)
In the featured project articles the architecture sketch came first in the DOM,
so on phones a system sketch appeared before the project title and status — the
reader met a diagram with no context. The text column now comes first in the DOM
and the two columns are ordered explicitly at `lg`:

- even entries: text right, sketch left (desktop composition unchanged)
- odd entries: text left, sketch right (unchanged)

On mobile the order is now status → title → problem → what was built → stack →
system sketch.

### 2.3 Architecture sketches (polished)
Both sketches keep the explicit `SYSTEM SKETCH` / `NOT A SCREENSHOT` labelling.
The supporting-work entries previously printed the pipeline as one monospace string
(`source → process → output`) that wrapped mid-chain (“… · local / model”). It is
now a three-row stack with a hairline rule and `↳` continuation marks, which reads
as an architecture path at every width and cannot orphan a separator.

### 2.4 Mobile navigation panel (fixed)
The open menu used `bg-background/95`, and the hero headline was legible through
the panel. It is now an opaque `bg-background` sheet with a border, drop shadow,
`max-h-[calc(100vh-4rem)]` and `overflow-y-auto`. Measured open state:
`background-color: rgb(3, 7, 18)`, `opacity: 1`, 390 × 530 px. Desktop navigation
is untouched.

### 2.5 About Me (verified, not changed)
- Real photograph served from `public/images/profile.jpg` — HTTP 200,
  `image/jpeg`, intrinsic 2584 × 5604, rendered via `next/image`.
- Crop simulated against the source at the displayed 4:5 frame with
  `object-position: 50% 24%`: full head with headroom, shoulders and chest in
  frame, face centred, nothing clipped at the top.
- Biography: 1.02 rem body at 1.85 line height, `#a2aab4` on `#05070a`
  (≈ 7:1 contrast), paragraph measure ≈ 60 characters.
- Facts table, six disciplines and both resume actions (caption link + primary
  button) render on mobile and desktop; resume is HTTP 200 `application/pdf`.

### 2.6 Home page (preserved)
Before/after comparison at 1440 × 900: navigation, eyebrow pill, headline wrap,
gradient treatment, paragraph, both buttons, contact chips, social icons and the
scroll cue are pixel-identical in position and colour. The only differences are
the animated 3D starfield frame and the floating portrait card's rotation/offset,
which are the same elements at a different animation phase.

## 3. Files modified in this pass

- `src/components/sections/Skills.tsx` — semantic skill lists, spacing instead of `·`.
- `src/components/sections/Projects.tsx` — mobile DOM order, stacked pipeline diagrams.
- `src/components/sections/Navigation.tsx` — opaque mobile menu panel, scroll cap.

No other file was changed; Home, Hero, the 3D scenes, colours and typography are
untouched.

## 4. Verification results

| Check | Result |
| --- | --- |
| `npx tsc --noEmit` | exit 0 |
| `npx next lint` | exit 0 (warnings only, pre-existing, in unused `3d/shared` files) |
| `npm run build` | exit 0, route `/` static, 367 kB first-load JS |
| Horizontal overflow at 1440 / 1280 / 768 / 390 | 0 px at every width |
| Console / page errors at each width | 0 / 0 |
| Nav + footer anchors | 8 of 8 resolve |
| Display font (Instrument Serif) | loaded at every width |
| Profile image | 200, `image/jpeg` |
| Resume PDF | 200, `application/pdf` |
| Mobile menu open state | opaque `rgb(3,7,18)`, opacity 1 |

Raw output: `screenshots/layout-report.json`,
`screenshots/verification-desktop.json`, `screenshots/verification-mobile.json`.

## 5. Screenshots saved

- `screenshots/desktop/` — `home`, `about`, `skills`, `experience`, `projects`,
  `principles`, `training`, `contact`, `footer`, `about-desktop-reduced`
- `screenshots/mobile/` — same sections plus `navigation-mobile`
- `screenshots/tablet/` — `skills-tablet`, `projects-tablet` (768 px)

## 6. Remaining issues (honest)

- There are still no genuine project screenshots; every project visual is a
  labelled schematic, which is deliberate rather than a placeholder for one.
- The portrait is a real outdoor photograph, not studio photography; the crop is
  correct but the background (vehicle mirrors) is part of the source image.
- `screenshots/desktop/about-desktop.png` is a stitched capture with sticky
  positioning disabled, so it shows empty space under the portrait that does not
  appear when scrolling the live page (the figure is sticky from `lg`).
- No light theme exists; the design is dark-only by decision.
- Hover and focus states were verified in the DOM/CSS but not photographed;
  real-device checks on physical phones were not performed.
- Pre-existing ESLint warnings remain in unused `3d/shared` components that the
  Home page no longer imports.
