# Forge Studio — Digital Agency Website

## Project Overview

**Forge Studio** is a fully-featured digital agency website built as a React + Vite SPA inside a pnpm monorepo. It targets ambitious companies in India (based in Bengaluru) offering custom software design and engineering.

The project has two active artifacts:
- `artifacts/agency-site` — the public-facing website (React + Vite, Tailwind CSS v4)
- `artifacts/api-server` — an Express 5 API server (handles the OG image generator)

---

## Tech Stack

### Frontend (`@workspace/agency-site`)
| Layer | Choice |
|---|---|
| Framework | React 19 + Vite 7 |
| Routing | Wouter 3 |
| Animations | Framer Motion 12 |
| Styling | Tailwind CSS v4 + shadcn/ui |
| Language | TypeScript 5.9 |
| SEO | react-helmet-async |
| Icons | Lucide React |

### Backend (`@workspace/api-server`)
| Layer | Choice |
|---|---|
| Framework | Express 5 |
| Image processing | sharp (SVG → JPEG) |
| Logging | Pino + pino-http |
| Build | esbuild (ESM bundle) |
| Validation | Zod |

### Monorepo
- **Package manager**: pnpm workspaces
- **Node.js**: 24
- **Shared libs**: `@workspace/db` (Drizzle ORM + PostgreSQL), `@workspace/api-zod`

---

## Pages (17 total)

| Route | File | Description |
|---|---|---|
| `/` | `Home.tsx` | Hero, services preview, stats, blog preview, testimonials, video modal |
| `/services` | `Services.tsx` | Full service listings with pricing tiers |
| `/portfolio` | `Portfolio.tsx` | Filterable case studies grid |
| `/blog` | `Blog.tsx` | Article listing with category filter |
| `/blog/:slug` | `Article.tsx` | Full article with TOC sidebar |
| `/contact` | `Contact.tsx` | Project estimator + meeting scheduler + contact form |
| `/about` | `About.tsx` | Team, timeline, culture, video testimonials |
| `/faq` | `FAQ.tsx` | Searchable FAQ with category sidebar (28 questions) |
| `/roi-calculator` | `ROICalculator.tsx` | Interactive savings estimator (INR) |
| `/compare` | `Compare.tsx` | Forge Studio vs in-house vs freelancers comparison table |
| `/tech-stack` | `TechStack.tsx` | Interactive tech diagram with category layers |
| `/transformations` | `Transformations.tsx` | Before/after slider showcases |
| `/availability` | `Availability.tsx` | Live availability calendar |
| `/process` | `Process.tsx` | 6-phase delivery process with FAQ |
| `/privacy` | `Privacy.tsx` | Privacy policy with sticky TOC |
| `/terms` | `Terms.tsx` | Terms of service with sticky TOC |
| `*` | `not-found.tsx` | Branded 404 page |

---

## Key Components

| Component | Purpose |
|---|---|
| `Navbar.tsx` | Sticky nav with announcement bar (sessionStorage dismiss), dark/light toggle, "More" dropdown |
| `Footer.tsx` | Site map columns, contact info, Privacy/Terms links |
| `Seo.tsx` | Per-page `<title>`, meta, OG, Twitter Card, JSON-LD via react-helmet-async |
| `ChatWidget.tsx` | Fixed chat bubble (bottom-right) |
| `VisitorCounter.tsx` | Live visitor counter with animated count |
| `VideoTestimonialModal.tsx` | Modal video testimonial player |
| `BeforeAfterSlider.tsx` | Drag slider for before/after comparisons |
| `AnnouncementBar.tsx` | Orange top bar with sessionStorage dismiss |

---

## SEO Architecture

### Per-page metadata
Every page uses `<Seo>` with a unique title, description, canonical URL, OG tags, and Twitter Card.

### Dynamic OG images
The API server exposes `GET /api/og?title=...&description=...` which:
1. Generates a branded SVG (1200×630) with word-wrapped title, description, logo, and decorative elements
2. Converts SVG → JPEG via `sharp`
3. Returns with `Cache-Control: public, max-age=86400`

`Seo.tsx` automatically builds the `og:image` URL from each page's title and description:
```typescript
const ogImage = `https://forgestudio.io/api/og?title=${encodeURIComponent(title)}&description=${encodeURIComponent(description)}`;
```

### JSON-LD structured data
- **Organization** + **WebSite** (with SearchAction) — every page
- **BreadcrumbList** — all inner pages
- **FAQPage** — `/faq` (28 Q&As)
- **BlogPosting** — each article
- **ServiceList** (ItemList) — `/services`

### Helper functions
Moved to `src/lib/seo-helpers.ts` (separate from the React component to support Vite Fast Refresh):
- `makeBreadcrumb(items)` — BreadcrumbList schema
- `makeFaqSchema(items)` — FAQPage schema
- `makeBlogPosting(article)` — BlogPosting schema
- `makeServiceSchema(services)` — Service ItemList schema

### Static SEO files
- `public/robots.txt` — `Allow: /`, sitemap pointer
- `public/sitemap.xml` — 22 URLs with priority, changefreq, lastmod

---

## Performance Optimisations

| Optimisation | Detail |
|---|---|
| Non-blocking fonts | `rel="preload" as="style"` with `onload` swap — eliminates render-blocking font request |
| Removed unused font | Inter was loaded but never used; removed |
| Reduced font weights | Outfit: 300;400;500;600;700;800 → 400;600;700;800 (2 fewer weight files) |
| `y: 40 → y: 20` | Smaller Framer Motion travel distance = smaller repaint area per frame |
| `scroll-behavior: smooth` | Smooth anchor navigation for TOC links |
| `text-rendering: optimizeSpeed` | Faster glyph layout (vs browser default `optimizeLegibility`) |
| `content-visibility` utility | `.cv-auto` class available for below-fold sections |
| OG image caching | `Cache-Control: public, max-age=86400` on every `/api/og` response |

---

## Blog Articles

Five articles in `src/data/articles.ts`. Valid slugs:
- `custom-software-vs-saas`
- `react-performance-patterns`
- `design-system-from-scratch`
- `api-design-principles`
- `client-communication-agency`

---

## Brand Constants

| Token | Value |
|---|---|
| Primary colour | `hsl(25, 95%, 53%)` — amber/orange |
| Background (dark) | `hsl(240, 10%, 4%)` — near-black navy |
| Font — headings | Outfit (weights 400/600/700/800) |
| Font — body | Plus Jakarta Sans (weights 400/500/600) |
| Contact email | `hello@forgestudio.io` |
| Contact phone | `+91 98765 43210` |
| Location | Bengaluru, India |
| Domain | `https://forgestudio.io` |
| Twitter | `@forgestudio` |

---

## API Endpoints

| Method | Path | Description |
|---|---|---|
| GET | `/api/healthz` | Health check → `{ status: "ok" }` |
| GET | `/api/og?title=&description=` | Dynamic OG image (JPEG, 1200×630) |

---

## Key Commands

```bash
# Start frontend dev server
pnpm --filter @workspace/agency-site run dev

# Start API server
pnpm --filter @workspace/api-server run dev

# Typecheck frontend
pnpm --filter @workspace/agency-site run typecheck

# Typecheck API server
pnpm --filter @workspace/api-server run typecheck

# Full monorepo typecheck
pnpm run typecheck

# Build API server
pnpm --filter @workspace/api-server run build
```

---

## Project Structure

```
artifacts/
  agency-site/
    public/
      robots.txt          — Allow: /, sitemap pointer
      sitemap.xml         — 22 URLs
      favicon.svg
    src/
      components/
        Navbar.tsx
        Footer.tsx
        Seo.tsx            — Core SEO component (react-helmet-async)
        ChatWidget.tsx
        VisitorCounter.tsx
        VideoTestimonialModal.tsx
        BeforeAfterSlider.tsx
        AnnouncementBar.tsx
        ui/               — shadcn/ui components
      lib/
        seo-helpers.ts    — JSON-LD schema builder functions
        utils.ts
      pages/              — 17 page components
      data/
        articles.ts       — Blog article data + 5 slugs
      App.tsx             — Wouter router (17 routes) + HelmetProvider
      index.css           — Tailwind v4 theme + CSS custom properties
      main.tsx

  api-server/
    src/
      routes/
        health.ts         — GET /api/healthz
        og.ts             — GET /api/og (dynamic OG image generator)
        index.ts          — Router assembly
      lib/
        logger.ts         — Pino logger singleton
      app.ts              — Express app setup
      index.ts            — Server entrypoint
    build.mjs             — esbuild config

index.html                — Base HTML: OG/Twitter meta, non-blocking font preload
```

---

## Monorepo

See the `pnpm-workspace` skill for full workspace structure, TypeScript setup, and package details.
