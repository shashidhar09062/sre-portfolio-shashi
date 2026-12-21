# Shashidhar Biradar — SRE Portfolio

A premium, production-ready portfolio website for Shashidhar Biradar, Site Reliability Engineer. Built with an **isometric industrial** design language featuring scroll-driven 3D storytelling.

## 🎯 Design Philosophy

**ISOMETRIC — Reliability in Motion**

The portfolio presents an interactive architectural model of modern technology infrastructure. An electric-orange signal path travels through the infrastructure environment, connecting sections and revealing professional experience at each stage.

### Visual Identity

- **Graphite**: `#17191C` — Primary background
- **Deep Graphite**: `#202428` — Section backgrounds
- **Industrial Steel**: `#343A40` — Structural elements
- **Secondary Steel**: `#555D64` — Subtle borders
- **Silver**: `#B9BEC3` — Secondary text
- **Warm Off-White**: `#F0F0EC` — Primary text
- **Electric Orange**: `#FF6B1A` — Active signals, CTAs, highlights
- **Muted Orange**: `#C84E16` — Secondary accents

No blue/cyan dominant themes. No generic floating cards. Industrial, architectural, geometric, cinematic.

---

## 🏗️ Architecture

### Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **3D Engine**: Three.js + React Three Fiber + Drei
- **Animation**: GSAP + ScrollTrigger
- **Motion**: Framer Motion
- **Icons**: Lucide React

### Project Structure

```
src/
├── app/
│   ├── globals.css          # Design system (CSS variables + Tailwind @layer)
│   ├── layout.tsx           # Root layout, fonts, metadata
│   └── page.tsx             # Home page composition
├── components/
│   ├── sections/            # Page sections (Hero, About, Skills, etc.)
│   ├── ui/                  # Reusable UI components (Motion, Reveal)
│   └── 3d/
│       ├── isometric/       # Isometric infrastructure scenes
│       │   ├── IsometricPrimitives.tsx  # Building blocks (racks, containers, etc.)
│       │   ├── IsometricScene.tsx       # Base canvas + infrastructure world
│       │   └── sections/                # Section-specific 3D scenes
│       └── shared/          # Shared 3D utilities (SceneCanvas, lighting)
├── data/
│   └── profile.ts           # Centralized content (profile, skills, experience, projects)
├── lib/
│   └── ScrollContext.tsx    # GSAP ScrollTrigger context provider
└── scripts/
    └── sanitize-resume.ts   # PDF sanitization utility

public/
├── images/
│   └── profile.jpg          # Genuine profile photograph
└── resume/
    ├── Shashidhar_Biradar_Resume.pdf        # Original (private)
    └── Shashidhar_Biradar_Resume_Public.pdf # Sanitized (public)
```

---

## 📖 Sections Overview

| Section | ID | 3D Scene | Key Features |
|---------|-----|----------|--------------|
| Hero | `#home` | `HeroScene` | Cinematic infrastructure world, genuine photo orbit |
| About | `#about` | — | Editorial layout, real photo, disciplines |
| Skills | `#skills` | `SkillsScene` | 6 interactive isometric districts |
| Experience | `#experience` | `ExperienceScene` | 6-step career staircase with timeline |
| Projects | `#projects` | `ProjectsScene` | 5 dioramas on pedestals |
| Principles | `#principles` | `PrinciplesScene` | Central core + 7 unique pillars |
| Education | `#education` | `EducationScene` | Floating diploma, training cards, learning platforms |
| Contact | `#contact` | `ContactScene` | Flowing conduit, `200 OK` status display |

Each section has a **unique 3D composition** — no reused orbital rings, particle fields, or generic geometries.

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- npm 9+

### Installation

```bash
cd shashidhar-sre-portfolio
npm install
```

### Development

```bash
npm run dev
# Opens http://localhost:3000
```

### Production Build

```bash
npm run build
npm run start
```

### Type Checking

```bash
npm run typecheck
```

### Linting

```bash
npm run lint
```

---

## 🖼️ Profile Photograph

**Selected**: `/public/images/profile.jpg` (original: `images/20251020_124851(1).jpg`)

- Used in: Hero section (orbiting card), About section (editorial portrait)
- Open Graph / social sharing: `/images/profile.jpg`
- **No modifications** to facial identity — only non-destructive cropping/positioning

---

## 📄 Resume Privacy

### Original (Private)
`resume/Shashidhar_Biradar_Resume.pdf` — **Never published**

### Public Download
`public/resume/Shashidhar_Biradar_Resume_Public.pdf` — Sanitized version:
- Phone number redacted with dark header overlay
- All other professional information preserved
- Verified no phone number recoverable via text extraction

**Never commit the original resume to public repositories.**

---

## ♿ Accessibility

- ✅ Semantic HTML5 structure
- ✅ `prefers-reduced-motion` respected (all animations disabled)
- ✅ WebGL fallback (static gradient) when unavailable
- ✅ Keyboard-navigable navigation and interactive elements
- ✅ Visible focus states (`focus-visible`)
- ✅ WCAG AA contrast ratios
- ✅ ARIA labels on interactive 3D elements
- ✅ HTML fallbacks for all 3D interactive content
- ✅ Contact info in accessible HTML (not only 3D)

---

## ⚡ Performance

- **Lazy-loaded 3D scenes** — each section loads its scene on-demand
- **IntersectionObserver** — renders 3D only when near viewport
- **Reduced DPR on mobile** — `dpr: [1, 1.25]` vs desktop `[1, 1.75]`
- **`frameloop="demand"`** — pauses render loop when tab hidden or reduced motion
- **Optimized geometries** — instanced meshes, minimal draw calls
- **First Load JS**: ~422 kB (shared: 87 kB)

---

## 🔧 Customization

### Update Profile Content

Edit `src/data/profile.ts` — single source of truth for:
- Personal info (name, title, contact, links)
- About section (bio, facts, disciplines)
- Skills categories and technologies
- Experience roles and workstreams
- Projects (featured + supporting)
- Engineering principles
- Education and training
- AI tools and learning interests

### Replace Profile Photograph

1. Add new photo to `public/images/profile.jpg`
2. Ensure aspect ratio ~4:5 (portrait orientation)
3. No code changes needed — references use `/images/profile.jpg`

### Add/Modify Projects

Edit the `projects.featured` and `projects.supporting` arrays in `src/data/profile.ts`. Each project includes:
- Schematic (input → process → output)
- Technology stack
- Status label (Production / Planned / Exploratory)
- `isIllustrative` flag for conceptual work

### Modify 3D Scenes

Section-specific scenes in `src/components/3d/isometric/sections/`:
- `HeroScene.tsx` — Opening infrastructure world
- `SkillsScene.tsx` — 6 technology districts
- `ExperienceScene.tsx` — Career staircase
- `ProjectsScene.tsx` — 5 dioramas
- `PrinciplesScene.tsx` — Core + pillars
- `EducationScene.tsx` — Diploma + cards + platforms
- `ContactScene.tsx` — Conduit + status display

Shared primitives in `IsometricPrimitives.tsx`:
- `createRackGeometry()` — Server racks
- `createContainerCluster()` — Container groups
- `createKubernetesNode()` — K8s control/worker nodes
- `createNetworkBridge()` — Connection bridges
- `createLoadBalancerGateway()` — Ingress gateway
- `createMonitoringTower()` — Observability tower
- `createDeploymentPipeline()` — CI/CD pipeline
- `createSignalParticle()` — Animated signal particles

---

## 📦 Deployment

### Static Export (Recommended)

```bash
# next.config.mjs
output: 'export',
```

```bash
npm run build
# Output in ./out/
```

Deploy `out/` to Vercel, Netlify, Cloudflare Pages, or any static host.

### Node.js Server

```bash
npm run build && npm run start
```

---

## 🐛 Known Limitations

1. **Mobile 3D simplification** — Full geometry on all viewports; consider further reduction for <360px
2. **ESLint warnings** — Non-blocking `exhaustive-deps` and `no-img-element` warnings in shared 3D components
3. **No automated visual regression** — Manual QA required for 3D scenes
4. **GSAP ScrollTrigger** — Requires client-side JS; SSR renders initial state only

---

## 📝 License

MIT License — Feel free to use as inspiration for your own portfolio.

---

## 🙏 Acknowledgments

- **Three.js** / **React Three Fiber** / **Drei** — 3D rendering
- **GSAP** — Scroll-driven animations
- **Tailwind CSS** — Utility-first styling
- **Lucide** — Icon set
- **Next.js** — React framework
- **Inter** / **JetBrains Mono** / **Instrument Serif** — Typography (Google Fonts)