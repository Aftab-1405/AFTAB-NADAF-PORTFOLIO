# Aftab Nadaf — Portfolio

A personal portfolio website built with **Next.js**, **TypeScript**, and **Tailwind CSS v4**. Designed and developed by **me**. I'm an SDET & Automation Engineer with 2 years of experience building test automation frameworks, REST API test suites, and delivering E2E quality for banking platforms.

🌐 **Live:** [https://aftab-nadaf-portfolio-8dxx.vercel.app](https://aftab-nadaf-portfolio-8dxx.vercel.app)

---

## About

This portfolio showcases my:

- **Professional experience** at **Quality Kiosk Technologies** and **CodeMind Technologies**
- **Projects** spanning Selenium-Python automation frameworks, AI agents, and backend APIs
- **Skills** in SDET tooling: Selenium, Playwright, pytest, Postman, REST API testing, and more
- **Tech stack**: Selenium, Python, Pytest, Playwright, Java, Postman, Git, Jira, SQL, and AI-native tools (Claude Code, Cursor, Codex)

---

## Tech Stack

| Layer         | Technology                                                       |
| ------------- | ---------------------------------------------------------------- |
| Framework     | Next.js 16+ (App Router)                                         |
| Language      | TypeScript (strict mode)                                         |
| Styling       | Tailwind CSS v4 (token-driven, class-based dark mode)            |
| Animations    | motion/react (Motion v12) with`prefers-reduced-motion` support |
| Physics       | Matter.js (dynamic-imported, powers the Stack section)           |
| Smooth Scroll | Lenis v1                                                         |
| WebGL         | OGL v1 (raw, no Three.js)                                        |
| Theme         | next-themes with view-transition reveal                          |
| Icons         | lucide-react                                                     |
| Fonts         | Geist Sans, Geist Mono, Fraunces (Google Fonts)                  |

---

## Features

- ✅ **Next.js 16+** with App Router and TypeScript strict mode
- ✅ **Tailwind CSS v4** with a strict black-and-white token-driven design system
- ✅ **Dark Mode** via next-themes with a smooth circular view-transition reveal animation
- ✅ **WebGL Flow Shader** — raw OGL, aspect-correct circular fade baked into the fragment shader, theme-aware background sync via `MutationObserver`
- ✅ **Lenis Smooth Scroll** with anchor-link integration on a single rAF loop
- ✅ **Portrait Morph** — magnetic cursor follow with spring physics on the hero portrait
- ✅ **Animated Pill Nav** — spring-animated active indicator, hydration-safe theme toggle
- ✅ **Matter.js Stack Section** — physics-driven, drag-interactive tech chip gravity simulation
- ✅ **Projects Grid** — masonry-style cards with hover lift and image zoom
- ✅ **Contact Button** — hover-to-reveal email with single-click clipboard copy
- ✅ **Polaroid Strip** — tilted polaroid cards with magnetic pointer follow on hover
- ✅ **Expandable Experience Timeline** — fade-mask collapse with animated expand/collapse
- ✅ **Site Frame** — fixed top/left/right rails with rounded inner corner cutouts (desktop only)
- ✅ **SEO Ready** — metadata, Open Graph, Twitter cards, dynamic sitemap, robots.txt
- ✅ **Accessibility** — skip links, visible focus rings, ARIA labels, `prefers-reduced-motion` guards
- ✅ **PWA Manifest** — `site.webmanifest` included in `/public`
- ✅ **Edge Compatible** — no Node-only APIs

---

## Pages & Sections

| Route         | Description                                                                      |
| ------------- | -------------------------------------------------------------------------------- |
| `/`         | Hero, Projects preview (4 cards), Contact Card                                   |
| `/projects` | Full projects grid (5 cards) with headline                                       |
| `/about`    | Polaroid strip, bio, Experience timeline, Education, Skills, Stack, Contact Card |

### Section Breakdown

- **Nav** — Fixed floating pill nav with spring-animated active indicator and theme toggle
- **Hero** — Two-line headline, portrait with magnetic follow, Contact + Resume CTAs
- **Projects** — Masonry grid of project cards linking to GitHub repos
- **About / Polaroid Strip** — Six tilted polaroid cards with magnetic pointer-follow animation
- **About / Bio** — Personal introduction and professional summary
- **About / Experience** — Expandable company timeline (Quality Kiosk, CodeMind)
- **About / Education** — Shivaji University, Kolhapur — B.Tech CSE (CGPA: 8.30)
- **About / Skills** — Tag cloud of SDET skills
- **About / Stack** — Physics-driven, draggable tech chip grid (Matter.js)
- **Contact Card** — Shader-backed contact section with copy-email button and social links

---

## Projects Showcased

| Project                             | Stack                                                                                                         | Description                                                                                    |
| ----------------------------------- | ------------------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **NopCommerce Automation**    | Selenium, pytest, Python, POM, X-Dist                                                                         | POM-structured UI automation framework with Excel DDT, screenshot-on-failure, and HTML reports |
| **Moonlit AI Agent**          | Python, LangGraph, FastAPI, ReactJS, Redis Stack, Qdrant, Firestore Authentication, Firebase, Amazon Bedrock | Agentic AI that queries relational databases in plain English using ReAct planning             |
| **DEMN Backend**              | Python, Flask, Celery, OCR, Gemini Multimodal                                                                | Social media backend with AI-powered fact-checking and content moderation pipeline             |
| **Journal Management System** | Java, Spring Boot, Spring Security, MongoDB                                                                 | Secure REST API with BCrypt auth, role-based access control, and per-user data isolation       |
| **Employee Payroll System**   | Java, OOPs                                                                                                    | Console-based OOP payroll manager modeling full-time and part-time employees                   |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm, pnpm, or yarn

### Install dependencies

```bash
npm install
# or
pnpm install
```

### Run development server

```bash
npm run dev
# or
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command                  | Description                               |
| ------------------------ | ----------------------------------------- |
| `npm run dev`          | Start development server                  |
| `npm run build`        | Build for production                      |
| `npm run start`        | Start production server                   |
| `npm run lint`         | Run ESLint                                |
| `npm run lint:fix`     | Fix ESLint errors automatically           |
| `npm run format`       | Format all files with Prettier            |
| `npm run format:check` | Check Prettier formatting without writing |
| `npm run typecheck`    | Run TypeScript type checking (no emit)    |

---

## Project Structure

```
aftab-nadaf-portfolio/
├── app/
│   ├── about/
│   │   └── page.tsx                   # About route (polaroid, bio, experience, education, skills, stack)
│   ├── projects/
│   │   └── page.tsx                   # Projects route (full 5-card grid)
│   ├── globals.css                    # Design tokens, site-frame, project-card styles
│   ├── layout.tsx                     # Root layout (fonts, providers, nav, backdrop, site-frame)
│   ├── page.tsx                       # Home page (hero, projects preview, contact)
│   ├── robots.ts                      # Dynamic robots.txt
│   ├── sitemap.ts                     # Dynamic XML sitemap
│   ├── icon.svg                       # Favicon (SVG)
│   ├── apple-icon.svg                 # Apple touch icon
│   └── favicon.ico                    # Favicon (ICO)
├── components/
│   ├── about/
│   │   ├── education.tsx              # Education list with logo squares (Shivaji University)
│   │   ├── experience.tsx             # Expandable timeline with fade-mask collapse
│   │   ├── polaroid-strip.tsx         # Tilted polaroid cards with magnetic pointer follow
│   │   ├── skills.tsx                 # SDET skills tag cloud
│   │   └── stack.tsx                  # Matter.js physics-driven tech chip simulation
│   ├── contact/
│   │   ├── contact-button.tsx         # Hover-to-reveal + click-to-copy email button
│   │   ├── contact-card.tsx           # Shader-backed contact card with social icons
│   │   └── contact-card-ctas.tsx      # Contact + See Projects CTAs
│   ├── hero/
│   │   ├── hero.tsx                   # Hero section layout and copy
│   │   ├── hero-ctas.tsx              # Contact + Resume CTAs with spring layout animation
│   │   └── portrait-morph.tsx         # Portrait with magnetic spring cursor follow
│   ├── layout/
│   │   ├── nav.tsx                    # Floating pill nav with spring-animated active indicator
│   │   ├── page-backdrop.tsx          # Site-wide WebGL flow shader backdrop
│   │   ├── providers.tsx              # ThemeProvider + Lenis smooth-scroll providers
│   │   ├── skip-to-content.tsx        # Keyboard accessibility skip link
│   │   └── smooth-scroll.tsx          # Lenis smooth-scroll wrapper component
│   ├── projects/
│   │   └── projects.tsx               # Projects masonry grid and ProjectCard component
│   ├── shaders/
│   │   └── shader-flow.tsx            # WebGL flow shader (raw OGL, no Three.js)
│   └── ui/
│       ├── dotted-pattern.tsx         # Shared SVG dotted texture primitive
│       └── motion-primitives.tsx      # FadeIn + ScaleUnblur entrance animation helpers
├── lib/
│   ├── config.ts                      # Feature flags (e.g. smoothScroll)
│   ├── metadata.ts                    # siteConfig, baseMetadata, createMetadata()
│   └── motion.tsx                     # Shared motion components and hooks
├── public/
│   ├── images/
│   │   ├── avatar/
│   │   │   └── aftab-nadaf.png        # Hero portrait
│   │   ├── companies/
│   │   │   ├── quality_kiosk_logo.svg
│   │   │   ├── code_mind_technologies.png
│   │   │   ├── code_mind_technologies_dark.png
│   │   │   ├── shivaji_university_logo.png
│   │   │   └── shivaji_university_logo_dark.png
│   │   ├── icons/
│   │   │   ├── github.svg
│   │   │   ├── java.svg
│   │   │   ├── linkedin.svg
│   │   │   ├── openai.svg
│   │   │   ├── playwright.svg
│   │   │   └── x.svg
│   │   └── projects/
│   │       ├── pytest-selenium-pom-project.png
│   │       ├── moonlit-ai-agent-project.png
│   │       ├── demn-back-end-project.png
│   │       ├── journal-management-system-project.png
│   │       └── employee-payroll-management-system-project.png
│   └── site.webmanifest               # PWA manifest
├── next.config.ts                     # Next.js config (source maps disabled for prod)
├── package.json
├── tsconfig.json
├── eslint.config.mjs
├── .prettierrc
└── .gitignore
```

---

## Customization Guide

### 1. Update Site Config & SEO

Edit [`lib/metadata.ts`](lib/metadata.ts):

- **`siteConfig.name`** — your full name
- **`siteConfig.description`** — your professional tagline (used in Open Graph and meta)
- **`siteConfig.url`** — your production domain (e.g. `https://aftabnadaf.dev`). Must be updated before deploying so the sitemap and OG images emit correct absolute URLs.
- **`siteConfig.keywords`** — keywords for SEO

### 2. Replace Portrait

Swap [`public/images/avatar/aftab-nadaf.png`](public/images/avatar/aftab-nadaf.png) with your own portrait. The image is rendered square (`aspect-square`) inside a rounded card. Recommended size: **800×800px** or larger.

Update the image path in [`components/hero/hero.tsx`](components/hero/hero.tsx):

```tsx
const PORTRAIT_SRC = "/images/avatar/your-portrait.png";
```

### 3. Update Hero Copy

Edit [`components/hero/hero.tsx`](components/hero/hero.tsx) to change the headline, eyebrow text, and subtitle. Edit [`components/hero/hero-ctas.tsx`](components/hero/hero-ctas.tsx) to update the Resume link (currently pointing to Google Drive).

### 4. Update Contact Info

- **Email:** Change the `EMAIL` constant in [`components/contact/contact-button.tsx`](components/contact/contact-button.tsx).
- **LinkedIn / GitHub:** Update the `href` values in [`components/contact/contact-card.tsx`](components/contact/contact-card.tsx).

### 5. Update Experience

Edit the `ENTRIES` array in [`components/about/experience.tsx`](components/about/experience.tsx). Each entry takes:

```ts
{
  company: string;      // Company display name
  role: string;         // Job title
  period: string;       // e.g. "Mar 2025 – Feb 2026"
  logoSrc?: string;     // Path to local logo in /public
  logoDarkSrc?: string; // Optional dark-mode variant logo
  logoBg?: string;      // Optional background color for logo box
  slug?: string;        // SimpleIcons CDN slug (fallback if no logoSrc)
}
```

Consecutive entries with the same `company` name are automatically grouped into a single card with a vertical role timeline.

### 6. Update Education

Edit the `ENTRIES` array in [`components/about/education.tsx`](components/about/education.tsx). Same logo-handling pattern as experience.

### 7. Update Skills

Edit the `SKILLS` array in [`components/about/skills.tsx`](components/about/skills.tsx) — it's a simple `string[]`.

### 8. Update Stack (Tech Chips)

Edit the `CHIPS` array in [`components/about/stack.tsx`](components/about/stack.tsx). Each chip takes:

```ts
{
  label: string;    // Display name
  slug: string;     // SimpleIcons CDN slug (used as fallback icon)
  bg: string;       // Brand background color (hex)
  fg: string;       // Text/icon foreground color
  iconUrl?: string; // Path to local icon in /public/images/icons (overrides CDN)
}
```

Matter.js is dynamic-imported, so the physics engine is only loaded when the Stack section is in view.

### 9. Update Projects

Edit the `PROJECTS` array in [`components/projects/projects.tsx`](components/projects/projects.tsx):

```ts
{
  id: string;          // Unique ID (used as React key + URL slug)
  icon: LucideIcon;    // Fallback icon shown when no image
  iconLabel: string;   // Card header label
  title: string;       // Card headline
  description: string; // Card body copy
  meta: string;        // e.g. "Test Automation Framework, Jul 2026"
  link: string;        // External link (GitHub, live demo, etc.)
  image?: string;      // Path to project screenshot in /public/images/projects/
}
```

The home page shows the first 4 projects; `/projects` shows all.

### 10. Add a New Route

```tsx
// app/blog/page.tsx
import { createMetadata } from "@/lib/metadata";
import type { Metadata } from "next";

export const metadata: Metadata = createMetadata({
  title: "Blog",
  description: "Thoughts on test automation and software quality.",
  path: "/blog",
});

export default function BlogPage() {
  return <main id="main-content">...</main>;
}
```

Then add the route to `NAV_ITEMS` in [`components/layout/nav.tsx`](components/layout/nav.tsx).

---

## Design System

### Colors

The palette is a strict black-and-white design — no accent hues:

| Token                  | Light       | Dark        | Usage                                 |
| ---------------------- | ----------- | ----------- | ------------------------------------- |
| `--background`       | `#ffffff` | `#0a0a0a` | Page background                       |
| `--foreground`       | `#0a0a0a` | `#fafafa` | Body text and primary UI              |
| `--muted`            | `#f5f5f5` | `#171717` | Subtle surfaces                       |
| `--muted-foreground` | `#737373` | `#a3a3a3` | Secondary text                        |
| `--border`           | `#e5e5e5` | `#262626` | Hairlines and dividers                |
| `--ring`             | `#0066ff` | `#3b82f6` | Focus rings                           |
| `--frame`            | `#ffffff` | `#0a0a0a` | Site-frame rails (matches background) |

### Typography

| Role                      | Font       |
| ------------------------- | ---------- |
| Sans (body, UI)           | Geist Sans |
| Mono                      | Geist Mono |
| Serif (display headlines) | Fraunces   |

### Layout Conventions

- **Max content width:** `max-w-275` (≈ 68.75rem) for full-width sections, `max-w-160` (≈ 40rem) for the about bio
- **Site frame:** Fixed 10px top + left + right rails with SVG corner cutouts (hidden on screens < 850px)
- **Card hovers:** Single resting + single hover shadow tier with `-translate-y-1` lift at 400ms cubic ease
- **No `backdrop-blur`** (except the experience fade-mask collapse)
- All interactive elements use `cursor: pointer`

---

## WebGL Shader Details

The `ShaderFlow` component ([`components/shaders/shader-flow.tsx`](components/shaders/shader-flow.tsx)) is used by both the **page backdrop** and the **contact card**. Key configurable props:

| Prop              | Default | Description                          |
| ----------------- | ------- | ------------------------------------ |
| `colorLowA`     | —      | Low-end palette stop (linear RGB)    |
| `colorHighA`    | —      | High-end palette stop (linear RGB)   |
| `flowSpeed`     | —      | `[x, y]` flow vector               |
| `iterations`    | —      | Domain-warp iteration count (max 24) |
| `scale`         | —      | Domain scale                         |
| `brightness`    | —      | Output multiplier                    |
| `fadeCx/fadeCy` | —      | Elliptical fade center coordinates   |
| `fadeRx/fadeRy` | —      | Elliptical fade radii                |

Shader behavior:

- Caps DPR at `min(devicePixelRatio, 1.25)` to bound shading cost on retina displays
- Sizes to host via `ResizeObserver`
- Pauses via `IntersectionObserver` when offscreen and on `visibilitychange`
- Uses `highp` precision; single opaque draw (no CSS mask layers)
- Reads `--background` CSS variable via `MutationObserver` on `<html>` for theme-aware sync
- Cleans up WebGL context on unmount via `WEBGL_lose_context`

---

## Accessibility

- Skip-to-content link (keyboard first entry point)
- Visible focus rings on all interactive elements (`:focus-visible` via `.focus-ring`)
- ARIA labels on the theme toggle, social links, contact button, and stack reset button
- `prefers-reduced-motion` guards on the theme view-transition and all CSS animations
- Shaders pause when offscreen and on tab hide
- Single `<h1>` per page, proper heading hierarchy
- `aria-current="page"` on the active nav link

---

## Performance

- WebGL context cleanup on unmount via `WEBGL_lose_context`
- Single mount-once shader effect; uniforms updated via refs without re-renders
- Shaders pause when offscreen (`IntersectionObserver`) and on tab hide (`visibilitychange`)
- DPR capped at 1.25 to bound GPU cost on retina displays
- Page-backdrop fade baked into the fragment shader (single opaque draw, no mask layers)
- Matter.js dynamically imported inside the Stack section only
- Lenis smooth scroll runs on a single shared rAF loop
- `productionBrowserSourceMaps: false` in `next.config.ts`
- Edge-compatible runtime — no Node-only APIs

---

## Contact

| Channel  | Link                                                                                              |
| -------- | ------------------------------------------------------------------------------------------------- |
| Email    | an713374@gmail.com                                                                                |
| LinkedIn | [linkedin.com/in/aftab-nadaf](https://www.linkedin.com/in/aftab-nadaf/)                            |
| GitHub   | [github.com/Aftab-1405](https://github.com/Aftab-1405)                                             |
| Resume   | [Google Drive](https://drive.google.com/file/d/1cbebScFYSpSBmhGS9FKq87mkUKdldysm/view?usp=sharing) |

---

## License

Personal portfolio — all rights reserved. Code structure and component patterns are available for personal inspiration and learning, but the design, copy, and assets are specific to **myself** and may not be redistributed or reused commercially.
