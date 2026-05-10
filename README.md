# Forgee — MVP Studio Frontend

Production-ready Next.js 14 App Router frontend for Forgee, a full-stack design and engineering studio.

## Stack

- **Next.js 14** — App Router, server components, static generation
- **TypeScript** — strict mode throughout
- **Tailwind CSS** — custom design tokens, utility-first
- **Lucide React** — icon system

## Design System

| Token         | Value           |
| ------------- | --------------- |
| Background    | `#0a0a0a`       |
| Accent / Lime | `#d4ff00`       |
| Border        | `#1e1e1e`       |
| Muted text    | `#888888`       |
| Font          | Inter (400–900) |

Typography scale: `.text-display-hero`, `.text-display-lg`, `.text-display-md`, `.text-display-sm` — all defined in `globals.css` as fluid `clamp()` values.

## Project Structure

```
app/
  (site)/
    page.tsx           # Home — hero, metrics, services, work, testimonials, process
    services/          # Full service cards (8 services) + pricing table
    work/              # Project grid
      [slug]/          # Case study detail — challenge, approach, stack, results
    about/             # Story, how we operate, team
    journal/           # Post list (date | tag | title | excerpt | read time)
      [slug]/          # Post detail
    careers/           # Open roles + how we treat people (6-cell grid)
    contact/           # Form + contact info panels
  layout.tsx           # Root layout with SEO metadata
  globals.css          # Design tokens, animation classes, base styles

components/
  ui/
    Button.tsx         # primary | outline | dark variants
    Logo.tsx           # F-mark + wordmark
    SectionLabel.tsx   # / LABEL pattern
    ServiceIcon.tsx    # Lucide icon switcher by service id
  layout/
    Header.tsx         # Fixed nav, active states, mobile full-screen menu
    Footer.tsx         # CTA + nav columns + bottom bar
  sections/
    CTASection.tsx     # Reusable lime CTA banner
    ClientTicker.tsx   # Infinite marquee
    ContactForm.tsx    # Validated multi-field form with success state
  common/
    AnimateOnScroll.tsx # IntersectionObserver fade-up / stagger

data/index.ts          # All site content (services, projects, posts, team, jobs)
types/index.ts         # TypeScript interfaces
```

## Getting Started

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Key Design Decisions

- **Border-grid layouts** — all section content lives inside `border border-[#1e1e1e]` grids with no gap, only internal borders for dividers
- **Lime highlights** — key words in display headings are wrapped in `text-[#d4ff00]`
- **AnimateOnScroll** — every major section fades up on scroll via IntersectionObserver; grid children stagger with 70ms delays
- **ClientTicker** — pure CSS infinite marquee with fade masks
- **Mobile nav** — full-screen overlay with giant stacked links, same lime active state

## Pages

| Route             | Title                                            |
| ----------------- | ------------------------------------------------ |
| `/`               | We build the product your deck promised          |
| `/services`       | From discovery to live in production             |
| `/work`           | Receipts from the last 24 months                 |
| `/work/[slug]`    | Case study — challenge, approach, stack, results |
| `/about`          | A small studio with a narrow opinion             |
| `/journal`        | Notes from the build floor                       |
| `/journal/[slug]` | Article detail                                   |
| `/careers`        | Build with people who give a damn                |
| `/contact`        | Tell us about the thing you're trying to ship    |

## Content

All content lives in `data/index.ts` as typed arrays — no CMS dependency. Swap in Sanity, Contentful, or any headless CMS by replacing the imports in each page.
