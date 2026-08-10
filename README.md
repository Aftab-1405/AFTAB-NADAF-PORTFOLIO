# Aftab Nadaf — Portfolio

A personal portfolio website built with **Next.js**, **TypeScript**, and **Tailwind CSS v4**. Designed and developed by **me**. I'm an Associate Consultant at NuSummit Cybersecurity with 2 years of experience building test automation frameworks, REST API test suites, and delivering E2E quality for banking platforms.

🌐 **Live:** [https://aftab-nadaf-portfolio-8dxx.vercel.app](https://aftab-nadaf-portfolio-8dxx.vercel.app)

---

## About

This portfolio showcases my:

- **Professional experience** at **NuSummit Cybersecurity**, **Quality Kiosk Technologies**, and **CodeMind Technologies**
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
| Animations    | Native CSS transitions and keyframes with reduced-motion support |
| Smooth Scroll | Lenis v1                                                         |
| Theme         | next-themes with view-transition reveal                          |
| Icons         | lucide-react                                                     |
| Fonts         | Geist Sans, Geist Mono, Fraunces (Google Fonts)                  |

---

## Features

- ✅ **Next.js 16+** with App Router and TypeScript strict mode
- ✅ **Tailwind CSS v4** with a token-driven editorial design system and blue accent
- ✅ **Dark Mode** via next-themes with a smooth circular view-transition reveal animation
- ✅ **Lenis Smooth Scroll** with anchor-link integration on a single rAF loop
- ✅ **Animated Pill Nav** — CSS-animated active indicator, hydration-safe theme toggle
- ✅ **Outcome-led Hero** — role availability, measurable impact, and optimized portrait
- ✅ **Projects Grid** — featured automation case study with structured proof points
- ✅ **Categorized Toolkit** — skills grouped by how they are used in delivery
- ✅ **Direct Contact CTA** — predictable email action with résumé and social links
- ✅ **Experience Timeline** — grouped roles with local, theme-aware company logos
- ✅ **Site Frame** — fixed top/left/right rails with rounded inner corner cutouts (desktop only)
- ✅ **SEO Ready** — metadata, Open Graph, Twitter cards, dynamic sitemap, robots.txt
- ✅ **Accessibility** — skip links, visible focus rings, ARIA labels, `prefers-reduced-motion` guards
- ✅ **PWA Manifest** — valid SVG app icon and repaired metadata references
- ✅ **Social Preview** — generated Open Graph image at build time
- ✅ **Edge Compatible** — no Node-only APIs

---

## Pages & Sections

| Route       | Description                                                                |
| ----------- | -------------------------------------------------------------------------- |
| `/`         | Outcome-led hero, Projects preview (3 cards), Contact Card                 |
| `/projects` | Full projects grid (5 cards) with headline                                 |
| `/about`    | Professional story, outcomes, Experience, Capabilities, Toolkit, Education |

### Section Breakdown

- **Nav** — Fixed floating pill nav with animated active indicator and theme toggle
- **Hero** — Outcome-led headline, optimized portrait, proof metrics, and clear CTAs
- **Projects** — Intentional grid with a featured automation case study and evidence points
- **About / Bio** — Professional introduction, banking context, and measurable outcomes
- **About / Experience** — Grouped company timeline (NuSummit Cybersecurity, Quality Kiosk, CodeMind)
- **About / Education** — Shivaji University, Kolhapur — B.Tech CSE (CGPA: 8.30)
- **About / Skills** — Core SDET capabilities and categorized technical toolkit
- **Contact Card** — Recruiter-focused email, résumé, and social links

---

## Projects Showcased

| Project                       | Stack                                                                                                        | Description                                                                                    |
| ----------------------------- | ------------------------------------------------------------------------------------------------------------ | ---------------------------------------------------------------------------------------------- |
| **NopCommerce Automation**    | Selenium, pytest, Python, POM, X-Dist                                                                        | POM-structured UI automation framework with Excel DDT, screenshot-on-failure, and HTML reports |
| **Moonlit AI Agent**          | Python, LangGraph, FastAPI, ReactJS, Redis Stack, Qdrant, Firestore Authentication, Firebase, Amazon Bedrock | Agentic AI that queries relational databases in plain English using ReAct planning             |
| **DEMN Backend**              | Python, Flask, Celery, OCR, Gemini Multimodal                                                                | Social media backend with AI-powered fact-checking and content moderation pipeline             |
| **Journal Management System** | Java, Spring Boot, Spring Security, MongoDB                                                                  | Secure REST API with BCrypt auth, role-based access control, and per-user data isolation       |
| **Employee Payroll System**   | Java, OOPs                                                                                                   | Console-based OOP payroll manager modeling full-time and part-time employees                   |

---

## Getting Started

### Prerequisites

- Node.js 18+
- npm

### Install dependencies

```bash
npm install
```

### Run development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Scripts

| Command                | Description                               |
| ---------------------- | ----------------------------------------- |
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
│   │   └── page.tsx                   # About route (story, outcomes, experience, skills, education)
│   ├── projects/
│   │   ├── nopcommerce-automation/
│   │   │   └── page.tsx               # Featured automation case study
│   │   └── page.tsx                   # Projects route (full 5-card grid)
│   ├── globals.css                    # Design tokens, site-frame, project-card styles
│   ├── layout.tsx                     # Root layout (fonts, providers, nav, backdrop, site-frame)
│   ├── page.tsx                       # Home page (hero, projects preview, contact)
│   ├── robots.ts                      # Dynamic robots.txt
│   ├── sitemap.ts                     # Dynamic XML sitemap
│   ├── opengraph-image.tsx            # Generated social preview image
│   ├── icon.svg                       # Favicon (SVG)
│   ├── apple-icon.png                 # Apple touch icon
│   └── favicon.ico                    # Favicon (ICO)
├── components/
│   ├── about/
│   │   ├── education.tsx              # Education list with logo squares (Shivaji University)
│   │   ├── experience.tsx             # Grouped professional experience timeline
│   │   ├── skills.tsx                 # Core SDET capability cards
│   │   └── stack.tsx                  # Categorized technical toolkit
│   ├── contact/
│   │   ├── contact-button.tsx         # Direct email CTA
│   │   ├── contact-card.tsx           # Recruiter-focused contact card and social icons
│   │   └── contact-card-ctas.tsx      # Email + résumé CTAs
│   ├── hero/
│   │   ├── hero.tsx                   # Hero section layout and copy
│   │   └── hero-ctas.tsx              # Projects + email + résumé CTAs
│   ├── layout/
│   │   ├── nav.tsx                    # Floating pill nav with CSS-animated active indicator
│   │   ├── page-backdrop.tsx          # Lightweight technical-grid backdrop
│   │   ├── providers.tsx              # ThemeProvider + Lenis smooth-scroll providers
│   │   ├── skip-to-content.tsx        # Keyboard accessibility skip link
│   │   └── smooth-scroll.tsx          # Lenis smooth-scroll wrapper component
│   ├── projects/
│   │   └── projects.tsx               # Featured project grid and ProjectCard component
├── lib/
│   ├── config.ts                      # Feature flags (e.g. smoothScroll)
│   └── metadata.ts                    # siteConfig, baseMetadata, createMetadata()
├── public/
│   ├── images/
│   │   ├── avatar/
│   │   │   └── aftab-nadaf-portrait.webp # Optimized hero portrait
│   │   ├── companies/
│   │   │   ├── quality_kiosk_logo.png
│   │   │   ├── code_mind_technologies.png
│   │   │   ├── code_mind_technologies_dark.png
│   │   │   ├── shivaji_university_logo.png
│   │   │   └── shivaji_university_logo_dark.png
│   │   ├── icons/
│   │   │   ├── github.svg
│   │   │   ├── java.svg
│   │   │   ├── linkedin.svg
│   │   │   ├── openai.svg
│   │   │   └── playwright.svg
│   │   └── projects/
│   │       ├── pytest-selenium-pom-project.webp
│   │       ├── moonlit-ai-agent-project.webp
│   │       ├── demn-back-end-project.webp
│   │       ├── journal-management-system-project.webp
│   │       └── employee-payroll-management-system-project.webp
│   └── site.webmanifest               # PWA manifest
├── package.json
├── package-lock.json                  # Canonical npm lockfile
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

Swap [`public/images/avatar/aftab-nadaf-portrait.webp`](public/images/avatar/aftab-nadaf-portrait.webp) with your own portrait. The image is rendered at a **4:5** ratio inside a rounded frame. Use an optimized WebP or AVIF image.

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
  roles: {              // One or more roles at the company
    role: string;
    period: string;     // e.g. "Mar 2025 – Feb 2026"
  }[];
  logoSrc?: string;     // Path to local logo in /public
  logoText?: string;    // Short text fallback when no logo asset is available
  logoDarkSrc?: string; // Optional dark-mode variant logo
  logoBg?: string;      // Optional background color for logo box
}
```

Each company renders as one card, and multiple roles appear as a vertical timeline.

### 6. Update Education

Edit the `ENTRIES` array in [`components/about/education.tsx`](components/about/education.tsx). Each education entry uses a required local logo and can provide an optional dark-mode variant.

### 7. Update Skills

Edit the `RESPONSIBILITIES` array in [`components/about/skills.tsx`](components/about/skills.tsx). Each capability has a title and a short evidence-focused description.

### 8. Update the Technical Toolkit

Edit the `GROUPS` array in [`components/about/stack.tsx`](components/about/stack.tsx). Each group takes:

```ts
{
  title: string;
  description: string;
  tools: {
    label: string;
    icon: string;
  }
  [];
}
```

### 9. Update Projects

Edit the `PROJECTS` array in [`components/projects/projects.tsx`](components/projects/projects.tsx):

```ts
{
  id: string;
  name: string;
  category: string;
  headline: string;
  description: string;
  date: string;
  link: string;
  caseStudy?: string;
  image: string;
  stack: string[];
  proof: string[];
}
```

The home page shows the first 3 projects, with the first project featured; `/projects` shows all.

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

The palette uses an editorial monochrome base with a focused blue accent:

| Token           | Light     | Dark      | Usage                                 |
| --------------- | --------- | --------- | ------------------------------------- |
| `--background`  | `#ffffff` | `#0a0a0a` | Page background                       |
| `--foreground`  | `#0a0a0a` | `#fafafa` | Body text and primary UI              |
| `--muted`       | `#f5f5f5` | `#171717` | Subtle surfaces                       |
| `--ring`        | `#0066ff` | `#3b82f6` | Focus rings                           |
| `--accent`      | `#1463ff` | `#6ea1ff` | Metrics, status, labels, hover states |
| `--accent-soft` | `#eaf1ff` | `#101d35` | Quiet accent surfaces                 |
| `--frame`       | `#ffffff` | `#0a0a0a` | Site-frame rails (matches background) |

### Typography

| Role                      | Font       |
| ------------------------- | ---------- |
| Sans (body, UI)           | Geist Sans |
| Mono                      | Geist Mono |
| Serif (display headlines) | Fraunces   |

### Layout Conventions

- **Max content width:** `max-w-275` (≈ 68.75rem) for full-width sections and `max-w-225` for detailed About content
- **Site frame:** Fixed 10px top + left + right rails with SVG corner cutouts (hidden on screens < 850px)
- **Card hovers:** Single resting + single hover shadow tier with `-translate-y-1` lift at 400ms cubic ease
- All interactive elements use `cursor: pointer`

---

## Accessibility

- Skip-to-content link (keyboard first entry point)
- Visible focus rings on all interactive elements (`:focus-visible` via `.focus-ring`)
- ARIA labels on the theme toggle, social links, project cards, and toolkit groups
- `prefers-reduced-motion` guards on the theme view-transition and all CSS animations
- Primary content renders visibly on the server and never depends on animation or hydration
- Single `<h1>` per page, proper heading hierarchy
- `aria-current="page"` on the active nav link

---

## Performance

- Project and portrait artwork is served as optimized WebP through `next/image`
- Static CSS gradients replace continuous full-page WebGL rendering
- Primary content is server-rendered without opacity-gated entrance animations
- Lenis smooth scroll runs on a single shared rAF loop
- Edge-compatible runtime — no Node-only APIs

---

## Contact

| Channel  | Link                                                                                               |
| -------- | -------------------------------------------------------------------------------------------------- |
| Email    | an713374@gmail.com                                                                                 |
| LinkedIn | [linkedin.com/in/aftab-nadaf](https://www.linkedin.com/in/aftab-nadaf/)                            |
| GitHub   | [github.com/Aftab-1405](https://github.com/Aftab-1405)                                             |
| Resume   | [Google Drive](https://drive.google.com/file/d/1cbebScFYSpSBmhGS9FKq87mkUKdldysm/view?usp=sharing) |

---

## License

Personal portfolio — all rights reserved. Code structure and component patterns are available for personal inspiration and learning, but the design, copy, and assets are specific to **myself** and may not be redistributed or reused commercially.
