# Motion Portfolio — Multi-Page Expansion Design

> **Goal:** Transform the single-page Atelier furniture portfolio into a full multi-page SPA with 7 routes, preserving all existing content while adding Collection Detail, Journal, Lookbook, Atelier, and Contact pages with GSAP page transitions.

**Architecture:** HashRouter hybrid — layout components persist across routes (nav, cursor, filmgrain, scrollprogress, backtotop, lenis), only page content swaps via React context. GSAP handles page transitions. No server-side config required.

**Tech Stack:** React 19 + TypeScript + Vite + Tailwind CSS 4 + GSAP + @gsap/react + lenis + react-router-dom (HashRouter) + Phosphor Icons

---

## 1. Architecture

### 1.1 Route Table

| Route | Page Component | Description |
|-------|---------------|-------------|
| `/#/` | `HomePage` | Current single-page content (unchanged) |
| `/#/collection/:slug` | `CollectionPage` | Individual product/collection showcase |
| `/#/journal` | `JournalIndex` | Blog article grid |
| `/#/journal/:slug` | `JournalArticle` | Individual article |
| `/#/lookbook` | `LookbookPage` | Full-screen visual catalog |
| `/#/atelier` | `AtelierPage` | Workshop story + process |
| `/#/contact` | `ContactPage` | Showroom locations + form |

### 1.2 Layout Architecture

Persistent components (rendered once in App layout, never remount on route change):
- `FloatingNav` (with HashRouter links, not anchor links)
- `CustomCursor`
- `FilmGrain`
- `ScrollProgress`
- `BackToTop`
- `ReactLenis` + `LenisProvider`
- `ErrorBoundary`
- `ThemeProvider`

Page content renders inside a `<main>` element that GSAP animates on route change (fade + translateY transition, 600ms, power3.out).

### 1.3 File Structure

```
src/
  pages/
    HomePage.tsx          (move current App.tsx content here)
    CollectionPage.tsx    (new)
    JournalIndex.tsx      (new)
    JournalArticle.tsx    (new)
    LookbookPage.tsx      (new)
    AtelierPage.tsx       (new)
    ContactPage.tsx       (new)
  components/
    layout/
      AppLayout.tsx       (new - HashRouter + layout wrapper)
      PageTransition.tsx  (new - GSAP route transition wrapper)
  App.tsx                 (simplified to just render AppLayout)
```

### 1.4 Page Transitions

- `PageTransition` wraps page content in a div
- On route change: old content fades out (opacity 0, y: -20, 300ms), new content fades in (opacity 1, y: 0, 500ms, stagger)
- Lenis scrollTo(0) before page transition starts
- ScrollTrigger.refresh() after transition completes
- Respects `prefers-reduced-motion` (instant swap)

### 1.5 Data Layer

Product data lives in `src/data/catalogue.ts`:
```typescript
export interface Product {
  slug: string
  title: string
  subtitle: string
  description: string
  images: string[]
  materials: { name: string; description: string; image: string }[]
  dimensions: { label: string; value: string }[]
  category: string
}
```

Journal data in `src/data/journal.ts`:
```typescript
export interface JournalEntry {
  slug: string
  title: string
  excerpt: string
  content: string // paragraphs separated by \n\n
  image: string
  category: string
  date: string
  author: string
}
```

---

## 2. HomePage (`/#/`)

**Status:** Content unchanged from current production. Only modification: replace anchor links (`#collections`) with HashRouter links (`/#/collections`).

**What stays identical:**
- CinematicHero, BentoShowcase, HorizontalGallery, ScaleFadeSequence
- ScrubbingText, CardStacking, HorizontalAccordion, InfiniteMarquee
- MonumentalFooter

**Changes:**
- FloatingNav anchor links → HashRouter `Link` components
- Lenis scrollTo targets adjusted for hash routes

---

## 3. CollectionPage (`/#/collection/:slug`)

### 3.1 Layout

1. **Back navigation** — "← Back to Collections" link at top, navigates to `/#/`
2. **Product Hero** — Two-column layout:
   - Left (flex: 2): Main product image with parallax (y: -80 on scroll, scrub: true)
   - Right (flex: 1): Product info — title (serif, 3xl), subtitle, description, "Inquire" ButtonInButton
3. **Materials Showcase** — 3-column grid of material cards with DoubleBezel
4. **Specifications** — Dimensions table with counter animation (animates from 0 to value on scroll)
5. **Related Pieces** — Horizontal scroll carousel of 3-4 related products (reuses HorizontalGallery pattern at smaller scale)

### 3.2 GSAP Animations
- Hero image: `fromTo({ scale: 1.1, opacity: 0 })` to `{ scale: 1, opacity: 1 }` on mount
- Parallax on hero image: `to({ y: -80, ease: 'none' })` with `scrollTrigger: { scrub: true }`
- Materials: stagger fade-up from `{ y: 40, opacity: 0 }`, stagger 0.1s
- Specs: `gsap.to(counter, { innerText: value, snap: { innerText: 1 }, duration: 1.5 })` on scroll enter
- Related: horizontal scroll with scrub (same pattern as HorizontalGallery)

### 3.3 Product Data (Catalogue)

| Slug | Title | Category |
|------|-------|----------|
| avant-chair | The Avant Chair | Seating |
| obsidian-lounge | Obsidian Lounge Chair | Seating |
| trapezoid-console | Trapezoid Console | Tables |
| arc-dining | Arc Dining Table | Tables |
| dining-chair-4 | Dining Chair No. 4 | Seating |
| lounge-ottoman | Lounge Ottoman | Seating |
| side-table-brass | Side Table Brass | Tables |
| floor-lamp-arc | Floor Lamp Arc | Lighting |
| coffee-table-nero | Coffee Table Nero | Tables |

All images use `https://picsum.photos/seed/{slug}-{n}/800/600` pattern. CSS filters applied: `brightness-90 contrast-110 saturate-75`.

---

## 4. JournalIndex (`/#/journal`)

### 4.1 Layout
1. **Journal Hero** — Full-width image with title overlay: "Stories from the Atelier" (serif, 5xl)
2. **Article Grid** — 2-column grid (`md:grid-cols-2`) of ArticleCards with gap-8
3. **Load More** — Centered button at bottom, loads next batch (initially 4 articles)

### 4.2 ArticleCard
- DoubleBezel wrapping
- Image with `aspect-[4/3]`, brightness-90 contrast-110
- Date (mono, gold, 10px uppercase)
- Title (serif, xl)
- Excerpt (sans, text-sm, text-espresso/60)
- Category tag (pill, gold bg/10)
- Entire card links to `/#/journal/{slug}`
- Hover: group-hover:scale-105, magnetic effect on card

### 4.3 GSAP Animations
- Hero: parallax on background image
- Grid cards: stagger fade-up (y: 40, opacity: 0 → 0, stagger: 0.1, start: 'top 80%')
- Load more: new cards animate in on insertion

### 4.4 Journal Data

| Slug | Title | Category | Date |
|------|-------|----------|------|
| art-of-joinery | The Art of Joinery | Craftsmanship | 2026-03-15 |
| carrara-marble | Material Stories: Carrara Marble | Materials | 2026-02-28 |
| twelve-coats | Twelve Coats | Process | 2026-02-10 |
| dialogue-with-wood | A Dialogue with Wood | Heritage | 2026-01-22 |

---

## 5. JournalArticle (`/#/journal/:slug`)

### 5.1 Layout
1. **Back link** — "← Journal" at top
2. **Hero Image** — Full-bleed image with parallax
3. **Article Header** — Date, category, title (serif, 4xl), author
4. **Article Body** — Prose text (serif, lg, leading-relaxed, max-w-3xl mx-auto) with:
   - Inline images at section breaks
   - Pull quotes styled as serif italic, text-2xl, warm-gold border-left
5. **Article Navigation** — Previous / Next article + "Back to Journal" link

### 5.2 GSAP Animations
- Hero parallax (same pattern as CinematicHero)
- Content paragraphs: fade-up reveal on scroll (y: 30, opacity: 0 → 0, stagger: 0.05)
- Inline images: scale 0.95 → 1, opacity 0 → 1 on scroll enter
- Pull quotes: slide-in from left (x: -40, opacity: 0 → 0)

---

## 6. LookbookPage (`/#/lookbook`)

### 6.1 Layout
1. **Cover Spread** — Two-panel layout:
   - Left (flex: 3): Feature image full-bleed
   - Right (flex: 2): Vertically stacked thumbnails
   - Overlaid: subtle page number + collection name
2. **Moodboard Grid** — CSS grid with varied spans (grid-flow-dense):
   - `col-span-2 row-span-2` for hero landscape images
   - `col-span-1 row-span-1` for portrait/square images
   - 12-16 images total, no labels, no CTAs
3. **Fullscreen Viewer** — Click any image:
   - Overlay with backdrop-blur-3xl bg-black/90
   - Image centered with max-w-[90vw] max-h-[90vh]
   - Left/right arrows for navigation
   - Close via Escape key or X button
   - GSAP: scale 0.9 + opacity 0 → 1

### 6.2 GSAP Animations
- Cover: zoom-out reveal (scale 1.1 → 1, 1.2s, power3.out)
- Grid: clip-path circle(0%) → circle(100%) reveal per image on scroll
- Fullscreen: scale + opacity transition (300ms power3.out)
- Image change in fullscreen: crossfade (old fades out, new fades in)
- No scrubbing text, no section headers — pure visual flow

---

## 7. AtelierPage (`/#/atelier`)

### 7.1 Layout
1. **Manifesto Hero** — Workshop image + philosophy statement in serif (similar to current ScrubbingText section but with workshop context)
2. **Stats Bar** — 3 stats in a row (Founded 1872, 24 Artisans, 1200+ Pieces) with counter animation
3. **Process Timeline** — Vertical timeline:
   - 5 steps: Design → Material Selection → Joinery → Finishing → Quality
   - Each step: dot on timeline line + card with image + description
   - Cards stack/reveal progressively (similar to CardStacking pattern)
4. **Workshop Gallery** — Horizontal scroll of workshop/process images (reuses HorizontalGallery pattern)
5. **Team Grid** (optional) — Grid of artisan cards if data available

### 7.2 GSAP Animations
- Stats: counter from 0 to final value, triggered on scroll enter
- Timeline: sequential reveal, each step pins briefly before next enters (CardStacking pattern)
- Gallery: horizontal scroll with scrub
- Manifesto text: scrubbing word reveal (reuses ScrubbingText)

### 7.3 Data

Stats: `{ label: 'Founded', value: '1872' }`, `{ label: 'Artisans', value: '24' }`, `{ label: 'Pieces', value: '1200+' }`

Timeline steps: Design, Material Selection, Joinery, Finishing, Quality Control — each with picsum image and 2-sentence description.

---

## 8. ContactPage (`/#/contact`)

### 8.1 Layout
1. **Hero CTA** — Image + "Begin Your Collection" heading + "Schedule a Private Viewing" ButtonInButton
2. **Showroom Cards** — 3 cards in a row (`md:grid-cols-3`):
   - New York — 47 Madison Ave
   - Milano — Via della Spiga
   - Tokyo — Minami-Aoyama
   - Each card: DoubleBezel, location image, address, hours, phone, "Get Directions" link
3. **Inquiry Form** — DoubleBezel wrapping a form with:
   - Name, Email, Subject (select), Message fields
   - Floating labels that animate on focus (translateY(-20) + scale(0.85))
   - Submit button with loading state (spinner → checkmark)
   - Form validation: required fields, email format

### 8.2 GSAP Animations
- Hero: fade-up entrance on mount
- Showroom cards: stagger reveal (y: 40, opacity: 0, stagger: 0.15)
- Form fields: focus animation via GSAP (label moves up, border color transitions to warm-gold)
- Submit: loading spinner (rotate animation) → success checkmark (scale 0 → 1)

---

## 9. Implementation Order

### Phase 1: Foundation
1. `npm install react-router-dom`
2. Create `src/pages/` directory
3. Create `AppLayout.tsx` with HashRouter + Routes
4. Create `PageTransition.tsx` for route animations
5. Move current App content to `HomePage.tsx`
6. Simplify `App.tsx` to render AppLayout
7. Update FloatingNav links from anchors to HashRouter Links

### Phase 2: Data & Shared Components
8. Create `src/data/catalogue.ts` with all product entries
9. Create `src/data/journal.ts` with all articles
10. Create shared `ImageGallery`, `StatsCounter`, `ProcessTimeline` primitives

### Phase 3: Pages (in order)
11. CollectionPage — most complex, sets patterns
12. JournalIndex + JournalArticle — reuses CardStacking components
13. LookbookPage — new visual patterns
14. AtelierPage — reuses ScrubbingText, CardStacking, HorizontalGallery
15. ContactPage — form, showroom cards

### Phase 4: Polish
16. Page transition animations (GSAP crossfade)
17. Mobile responsive check for all new pages
18. Lazy loading for page components (React.lazy + Suspense)
19. Build verification + Playwright testing

---

## 10. Verification

- `npm run build` — zero TypeScript errors
- All 7 routes render correctly
- HomePage identical to current production content
- Page transitions animate smoothly (GSAP)
- Mobile responsive (375px, 768px, 1440px)
- Dark mode works on all pages
- Lenis smooth scroll works on all pages
- Custom cursor works on all pages
- FloatingNav navigation works on all pages
- BackToTop works on all pages
- Reduced motion respected on all animations
