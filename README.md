# Personal IT Consultant Website

A modern, multi-page personal website for an IT consultant with 15 years of experience. Built with Next.js, Tailwind CSS, Framer Motion, and Three.js.

## Pages

| Route | Description |
|-------|-------------|
| `/` | Home — hero with Three.js particle scene, stats, service/project/use-case previews |
| `/services` | Consulting services with capabilities and deliverables |
| `/projects` | Portfolio with industry filtering |
| `/use-cases` | Business problem → approach → outcome scenarios |
| `/products` | Digital products and advisory packages |
| `/resources` | Free and premium guides, templates, tools |
| `/publications` | Articles, talks, whitepapers, podcasts |

## Customize Your Content

All placeholder content lives in `src/data/`:

- **`site.ts`** — Name, tagline, email, location, social links, navigation, stats
- **`services.ts`** — Service offerings
- **`projects.ts`** — Portfolio projects
- **`use-cases.ts`** — Use case scenarios
- **`products.ts`** — Digital products
- **`resources.ts`** — Downloadable resources
- **`publications.ts`** — Articles and talks

Replace placeholder values in these files with your real data.

## Development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Build

```bash
npm run build
npm start
```

## Tech Stack

- **Next.js 16** — App Router, static generation
- **Tailwind CSS 4** — Dark theme, glass morphism, gradient accents
- **Three.js / React Three Fiber** — Animated hero particle field and page backgrounds
- **Framer Motion** — Page and scroll animations
- **Lucide React** — Icons

## Design

- Dark theme with cyan → indigo → purple gradients
- Glass-card UI with backdrop blur
- Three.js particle network on the home hero
- Subtle floating orbs on inner pages
- Fully responsive with mobile navigation
