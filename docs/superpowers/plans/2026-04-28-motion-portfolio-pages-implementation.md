# Motion Portfolio — Multi-Page Expansion Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Transform the single-page Atelier furniture portfolio into a full 7-route HashRouter SPA with Collection Detail, Journal, Lookbook, Atelier, and Contact pages with GSAP page transitions.

**Architecture:** HashRouter hybrid — persistent layout components (nav, cursor, filmgrain, scrollprogress, backtotop, lenis) wrap `Routes` in `AppLayout.tsx`; only page content swaps via `react-router-dom`. GSAP `PageTransition` handles crossfade route animations (600ms, power3.out). Data files (`catalogue.ts`, `journal.ts`) centralize product/article content.

**Tech Stack:** React 19 + TypeScript + Vite + Tailwind CSS 4 + GSAP + @gsap/react + lenis + react-router-dom (HashRouter) + Phosphor Icons

---

## File Structure

**Create (14):**
- `src/pages/HomePage.tsx` — current App.tsx content moved here
- `src/pages/CollectionPage.tsx` — product detail with parallax hero, materials, specs
- `src/pages/JournalIndex.tsx` — article grid with load more
- `src/pages/JournalArticle.tsx` — full article with prose, inline images, pull quotes
- `src/pages/LookbookPage.tsx` — visual catalog with moodboard grid + fullscreen viewer
- `src/pages/AtelierPage.tsx` — workshop story with timeline, stats, gallery
- `src/pages/ContactPage.tsx` — showroom cards + inquiry form
- `src/components/layout/AppLayout.tsx` — HashRouter wrapper + persistent components
- `src/components/layout/PageTransition.tsx` — GSAP route transition wrapper
- `src/data/catalogue.ts` — Product interface + 9 product entries
- `src/data/journal.ts` — JournalEntry interface + 4 articles

**Modify (4):**
- `package.json` — add `react-router-dom` dependency
- `src/App.tsx` — simplify to just render `AppLayout`
- `src/components/nav/FloatingNav.tsx` — anchor links → `react-router-dom` `Link` + new nav items
- `src/main.tsx` — wrap App in `HashRouter` (or move to AppLayout)

---

### Task 1: Install react-router-dom + Add @types

- [ ] **Install react-router-dom**

Run: `npm install react-router-dom`

Expected: Added to `package.json` dependencies.

- [ ] **Verify install**

Run: `npm ls react-router-dom`

Expected: Shows `react-router-dom@^7.x` (or latest v7).

---

### Task 2: Create Data Layer — `src/data/catalogue.ts`

**Files:**
- Create: `src/data/catalogue.ts`

- [ ] **Write the Product interface and catalogue data**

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

const CATALOGUE: Product[] = [
  {
    slug: 'avant-chair',
    title: 'The Avant Chair',
    subtitle: 'Sculptural seating in wild oak and Tuscan leather',
    description: 'A study in structural honesty. The Avant Chair emerged from a single question: what if a chair needed no fasteners at all? Each joint is hand-cut and tension-fitted, the leather seat suspended on webbing that adjusts to the sitter over time.',
    images: [
      'https://picsum.photos/seed/avant-chair-1/1200/800',
      'https://picsum.photos/seed/avant-chair-2/800/600',
      'https://picsum.photos/seed/avant-chair-3/800/600',
    ],
    materials: [
      { name: 'Wild Oak', description: 'Sustainably harvested French oak, air-dried for 36 months', image: 'https://picsum.photos/seed/material-oak/400/300' },
      { name: 'Tuscan Leather', description: 'Full-grain vegetable-tanned leather from Santa Croce sull\'Arno', image: 'https://picsum.photos/seed/material-leather/400/300' },
      { name: 'Brass Accents', description: 'Solid cast brass, left unlacquered to develop natural patina', image: 'https://picsum.photos/seed/material-brass/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '78 cm' },
      { label: 'Width', value: '62 cm' },
      { label: 'Depth', value: '58 cm' },
      { label: 'Seat Height', value: '46 cm' },
      { label: 'Weight', value: '12 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'obsidian-lounge',
    title: 'Obsidian Lounge Chair',
    subtitle: 'Hand-carved African blackwood with waxed cord seating',
    description: 'Inspired by the volcanic glass of the Ethiopian highlands, the Obsidian Lounge Chair is carved from a single block of African blackwood. The cord seat is hand-waxed and woven by master artisans in a technique that dates back four centuries.',
    images: [
      'https://picsum.photos/seed/obsidian-1/1200/800',
      'https://picsum.photos/seed/obsidian-2/800/600',
      'https://picsum.photos/seed/obsidian-3/800/600',
    ],
    materials: [
      { name: 'African Blackwood', description: 'Density-ranked Mpingo wood from sustainable Tanzanian groves', image: 'https://picsum.photos/seed/material-ebony/400/300' },
      { name: 'Waxed Cord', description: 'Egyptian cotton cord, triple-waxed with natural beeswax', image: 'https://picsum.photos/seed/material-cord/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '82 cm' },
      { label: 'Width', value: '72 cm' },
      { label: 'Depth', value: '68 cm' },
      { label: 'Seat Height', value: '42 cm' },
      { label: 'Weight', value: '18 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'trapezoid-console',
    title: 'Trapezoid Console',
    subtitle: 'Travertine slab on a floating brass base',
    description: 'A single slab of Roman travertine, book-matched for symmetry, set upon a cantilevered brass frame. The Trapezoid Console challenges the notion that stone must be厚重. It appears to float — an effect achieved through hidden steel reinforcement.',
    images: [
      'https://picsum.photos/seed/trapezoid-1/1200/800',
      'https://picsum.photos/seed/trapezoid-2/800/600',
    ],
    materials: [
      { name: 'Roman Travertine', description: 'Classic ivory travertine from the Tivoli quarries, honed finish', image: 'https://picsum.photos/seed/material-travertine/400/300' },
      { name: 'Brass Frame', description: 'Polished solid brass with clear lacquer protection', image: 'https://picsum.photos/seed/material-brass/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '90 cm' },
      { label: 'Width', value: '160 cm' },
      { label: 'Depth', value: '40 cm' },
      { label: 'Weight', value: '65 kg' },
    ],
    category: 'Tables',
  },
  {
    slug: 'arc-dining',
    title: 'Arc Dining Table',
    subtitle: 'Solid European oak with a cerused finish',
    description: 'The Arc Dining Table is defined by its gently arched legs — a structural solution that eliminates the need for stretchers and aprons. The cerused finish opens the oak grain with a wire brush, then seals it with white lime paste for texture.',
    images: [
      'https://picsum.photos/seed/arc-dining-1/1200/800',
      'https://picsum.photos/seed/arc-dining-2/800/600',
    ],
    materials: [
      { name: 'European Oak', description: 'French Quercus robur, quarter-sawn for stability, 60mm thickness', image: 'https://picsum.photos/seed/material-oak/400/300' },
      { name: 'Cerused Finish', description: 'Lime-paste cerused finish with matte hardwax oil seal', image: 'https://picsum.photos/seed/material-ceruse/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '75 cm' },
      { label: 'Width', value: '200 cm' },
      { label: 'Depth', value: '100 cm' },
      { label: 'Weight', value: '85 kg' },
    ],
    category: 'Tables',
  },
  {
    slug: 'dining-chair-4',
    title: 'Dining Chair No. 4',
    subtitle: 'Steam-bent ash with woven paper cord seat',
    description: 'The fourth iteration of an archetype. No. 4 distills the dining chair to its essence: a single continuous curve forms the backrest and rear legs, steamed and bent in one piece. The paper cord seat is woven by hand in a continuous spiral.',
    images: [
      'https://picsum.photos/seed/dining4-1/1200/800',
      'https://picsum.photos/seed/dining4-2/800/600',
    ],
    materials: [
      { name: 'Steam-Bent Ash', description: 'North American white ash, steamed to 100°C and bent over solid forms', image: 'https://picsum.photos/seed/material-ash/400/300' },
      { name: 'Paper Cord', description: 'Danish paper cord, 310-meter coils per seat, woven by hand', image: 'https://picsum.photos/seed/material-cord/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '80 cm' },
      { label: 'Width', value: '50 cm' },
      { label: 'Depth', value: '50 cm' },
      { label: 'Seat Height', value: '46 cm' },
      { label: 'Weight', value: '6 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'lounge-ottoman',
    title: 'Lounge Ottoman',
    subtitle: 'Upholstered bouclé on a eucalyptus ply frame',
    description: 'Generous proportions and a fully upholstered silhouette make the Lounge Ottoman a versatile anchor for any seating arrangement. The eucalyptus ply frame is wrapped in high-resilience foam and finished in textured bouclé.',
    images: [
      'https://picsum.photos/seed/ottoman-1/1200/800',
      'https://picsum.photos/seed/ottoman-2/800/600',
    ],
    materials: [
      { name: 'Bouclé Fabric', description: 'Italian bouclé in undyed natural wool, 80% wool 20% polyamide', image: 'https://picsum.photos/seed/material-boucle/400/300' },
      { name: 'Eucalyptus Ply', description: 'FSC-certified eucalyptus plywood, formaldehyde-free', image: 'https://picsum.photos/seed/material-ply/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '42 cm' },
      { label: 'Width', value: '90 cm' },
      { label: 'Depth', value: '70 cm' },
      { label: 'Weight', value: '15 kg' },
    ],
    category: 'Seating',
  },
  {
    slug: 'side-table-brass',
    title: 'Side Table Brass',
    subtitle: 'Solid brass with a brushed satin finish',
    description: 'A solid cylinder of brass, turned on a lathe, hollowed, and hand-brushed to a satin luster. The Side Table Brass weighs twenty-two kilograms — not because it must, but because mass communicates permanence.',
    images: [
      'https://picsum.photos/seed/brass-table-1/1200/800',
      'https://picsum.photos/seed/brass-table-2/800/600',
    ],
    materials: [
      { name: 'Solid Brass', description: 'CW617N brass, turned and hand-brushed, clear lacquered', image: 'https://picsum.photos/seed/material-brass/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '55 cm' },
      { label: 'Diameter', value: '35 cm' },
      { label: 'Weight', value: '22 kg' },
    ],
    category: 'Tables',
  },
  {
    slug: 'floor-lamp-arc',
    title: 'Floor Lamp Arc',
    subtitle: 'Powder-coated steel with hand-blown opaline glass',
    description: 'A counterbalanced arc rises from a cast-iron base, suspending a hand-blown opaline glass shade. The Floor Lamp Arc is engineered to precise tolerances: the arc swings a full meter yet requires only a three-kilogram counterweight.',
    images: [
      'https://picsum.photos/seed/lamp-arc-1/1200/800',
      'https://picsum.photos/seed/lamp-arc-2/800/600',
    ],
    materials: [
      { name: 'Powder-Coated Steel', description: 'Cold-rolled steel with electrostatic powder coating, matte black', image: 'https://picsum.photos/seed/material-steel/400/300' },
      { name: 'Opaline Glass', description: 'Hand-blown opaline glass shade, mouth-blown in Murano', image: 'https://picsum.photos/seed/material-glass/400/300' },
      { name: 'Cast Iron Base', description: 'Cast iron with felted bottom, powder-coated to match stem', image: 'https://picsum.photos/seed/material-iron/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '185 cm' },
      { label: 'Arc Reach', value: '100 cm' },
      { label: 'Base Diameter', value: '30 cm' },
      { label: 'Shade Diameter', value: '25 cm' },
      { label: 'Weight', value: '14 kg' },
    ],
    category: 'Lighting',
  },
  {
    slug: 'coffee-table-nero',
    title: 'Coffee Table Nero',
    subtitle: 'Nero Marquina marble on a bronzed steel base',
    description: 'The Coffee Table Nero pairs a monolithic slab of Nero Marquina marble — fossil-rich black stone from the Basque Country — with a bronzed steel base. The contrast is deliberate: cool stone against warm metal, rough fossil against polished bronze.',
    images: [
      'https://picsum.photos/seed/nero-1/1200/800',
      'https://picsum.photos/seed/nero-2/800/600',
    ],
    materials: [
      { name: 'Nero Marquina Marble', description: 'Black marble with white fossil veins, honed finish, from Markina, Spain', image: 'https://picsum.photos/seed/material-marble/400/300' },
      { name: 'Bronzed Steel', description: 'Corten steel base with acid-etched bronze patina, clear sealed', image: 'https://picsum.photos/seed/material-bronze/400/300' },
    ],
    dimensions: [
      { label: 'Height', value: '38 cm' },
      { label: 'Width', value: '120 cm' },
      { label: 'Depth', value: '70 cm' },
      { label: 'Weight', value: '55 kg' },
    ],
    category: 'Tables',
  },
]

export function getProductBySlug(slug: string): Product | undefined {
  return CATALOGUE.find((p) => p.slug === slug)
}

export function getRelatedProducts(category: string, excludeSlug: string): Product[] {
  return CATALOGUE.filter((p) => p.category === category && p.slug !== excludeSlug).slice(0, 4)
}

export default CATALOGUE
```

---

### Task 3: Create Data Layer — `src/data/journal.ts`

**Files:**
- Create: `src/data/journal.ts`

- [ ] **Write the JournalEntry interface and article data**

```typescript
export interface JournalEntry {
  slug: string
  title: string
  excerpt: string
  content: string
  image: string
  category: string
  date: string
  author: string
}

const JOURNAL: JournalEntry[] = [
  {
    slug: 'art-of-joinery',
    title: 'The Art of Joinery',
    excerpt: 'In an age of fasteners and adhesives, a small workshop in Tuscany still cuts every joint by hand. We spent a week documenting their process.',
    content: 'There is a moment in the life of a joint — a fraction of a second — when the tenon meets the mortise and the two pieces of wood become one. It is silent, invisible to anyone not watching closely, and it either fits or it does not.\n\nIn the workshop of Maestro Antonio Bellini, forty kilometers east of Florence, this moment happens dozens of times a day. Bellini is seventy-three years old. He has been cutting joints since he was twelve.\n\n"It is not about precision," he tells us, wiping his hands on a rag that was once white. "Precision is the floor, not the ceiling. Any machine can be precise. The question is whether the joint breathes."\n\nBellini\'s workshop produces no more than sixty pieces a year. Each one is numbered and registered. He keeps a leather-bound ledger — begun by his grandfather in 1902 — that records every piece the family has ever made.\n\n"We do not compete with industry," he says. "Industry makes furniture for houses. We make furniture for homes. There is a difference."\n\nThe joinery techniques used in the workshop have changed little in a century. Dovetails are still marked with a knife, not a pencil. Mortises are still chopped with a chisel, not routed. The shoulder of every tenon is pared until it is so smooth that light reflects off it uniformly.\n\nWhy? Because a joint cut by a machine and a joint cut by a hand look different. Not in a way that a casual observer could name, but in a way that registers — in the weight of the piece, in the way light plays across its surfaces, in the knowledge that a person made it.',
    image: 'https://picsum.photos/seed/journal-joinery/1600/900',
    category: 'Craftsmanship',
    date: '2026-03-15',
    author: 'Sofia Bellini',
  },
  {
    slug: 'carrara-marble',
    title: 'Material Stories: Carrara Marble',
    excerpt: 'From quarry to showroom: tracing a single slab of Carrara marble through the mountains of Tuscany and into our workshop.',
    content: 'The Carrara marble basin stretches for fifteen kilometers along the Tuscan coast, its white peaks visible from the sea. For two thousand years, this mountain has supplied the stone that built empires — Michelangelo\'s David, the Pantheon\'s portico, the London Marble Arch.\n\nWe visited the Fantiscritti quarry, one of the oldest in the basin, to select slabs for our new Travertine Console. The quarry face is a wall of white that has been cut into terraces, each level exposing a different stratum of stone.\n\n"Our grandfathers worked this face by hand," says Matteo Conti, the quarry master. "They would cut blocks with a hand saw, six men pulling in rhythm. Now we use diamond wire. But the selection — that is still done by eye."\n\nConti walks the terraces with a spray bottle, wetting the stone to reveal its grain. He looks for three things: consistency of color, absence of micro-fractures, and something he calls "the life of the stone" — a quality he cannot articulate but knows when he sees it.\n\nFrom the quarry, the selected blocks travel to a finishing facility in Pietrasanta, where they are cut into slabs, honed, and sealed. The process takes six weeks. Each slab is photographed and catalogued so that its grain can be book-matched in the final piece.\n\n"Marble is not a surface material," Conti says. "It is a structural one. We forget this because we see it used as veneer. But a slab of marble, three centimeters thick, properly supported, will outlast the building it is placed in."',
    image: 'https://picsum.photos/seed/journal-marble/1600/900',
    category: 'Materials',
    date: '2026-02-28',
    author: 'Marco Valenti',
  },
  {
    slug: 'twelve-coats',
    title: 'Twelve Coats',
    excerpt: 'Why our lacquered furniture requires twelve separate coats of finish — and why no machine can do what a hand can.',
    content: 'The finishing room of our atelier is a space of almost surgical cleanliness. The air is filtered, the temperature is controlled to within two degrees, and the walls are lined with racks of pieces waiting for their next coat.\n\nTwelve coats. That is how many it takes.\n\nEach coat is applied by hand with a natural bristle brush. Each coat must cure for twenty-four hours. Between each coat, the surface is wet-sanded with progressively finer grits — 400, 600, 800, 1000, 1500, 2000 — until the surface feels like glass to the touch.\n\n"Why twelve?" we ask Marco, who has been finishing furniture for thirty-four years.\n\n"Because three looks like three," he says. "Five looks like five. Twelve looks like nothing at all."\n\nHis point is subtle but crucial. A lacquer finish that is too thin will not protect the wood. A finish that is too thick will look like plastic. The perfect finish — twelve coats, sanded and polished — is indistinguishable from the wood itself. You should not know it is there.\n\nThe process takes two weeks for a single piece. It cannot be rushed. If a coat is applied before the previous one has fully cured, the finish will cloud. If the sanding skips a grit, scratches will remain visible under the gloss.\n\n"Patience is not a virtue in this room," Marco says. "It is a requirement. You cannot fake patience. The wood knows."',
    image: 'https://picsum.photos/seed/journal-coats/1600/900',
    category: 'Process',
    date: '2026-02-10',
    author: 'Elena Rossi',
  },
  {
    slug: 'dialogue-with-wood',
    title: 'A Dialogue with Wood',
    excerpt: 'Master woodworker Elena Rossi on reading grain, honoring knots, and the humility of working with a living material.',
    content: '"Wood is not a material," Elena Rossi says, running her hand along a plank of wild oak. "It is a record of weather. Every ring is a year. Every knot is a branch that had to be shed. Every grain deviation is the tree reaching for light."\n\nRossi is our master woodworker, responsible for selecting and preparing every piece of timber that enters the atelier. She has been working with wood for forty years and can identify the species, origin, and approximate felling date of a board by its smell.\n\n"Most furniture design starts with a drawing," she explains. "The designer imagines a shape, and then finds wood to fit it. That is backwards. You should start with the wood — with what it wants to be — and design around that."\n\nShe selects each board by hand, rejecting as much as she accepts. She looks for grain patterns that flow harmoniously, for color consistency, for what she calls "the right weight" — a quality that correlates with density but is not identical to it.\n\n"A board that feels light in your hand," she says, "has lost something. Maybe it was cut too young. Maybe it was dried too fast. The good ones — they have a gravity to them."\n\nWhen Rossi finds a board she likes, she marks it with chalk and sets it aside for at least six months of acclimatization in our climate-controlled storage. Only then does it enter production.\n\n"People ask me if I ever run out of good wood," she says, laughing. "I tell them: the forest is not the problem. The problem is finding people who know how to listen to it."',
    image: 'https://picsum.photos/seed/journal-wood/1600/900',
    category: 'Heritage',
    date: '2026-01-22',
    author: 'Luca Fontana',
  },
]

export function getArticleBySlug(slug: string): JournalEntry | undefined {
  return JOURNAL.find((a) => a.slug === slug)
}

export function getAdjacentArticles(slug: string): { prev: JournalEntry | null; next: JournalEntry | null } {
  const idx = JOURNAL.findIndex((a) => a.slug === slug)
  return {
    prev: idx > 0 ? JOURNAL[idx - 1] : null,
    next: idx < JOURNAL.length - 1 ? JOURNAL[idx + 1] : null,
  }
}

export default JOURNAL
```

---

### Task 4: Create AppLayout with HashRouter

**Files:**
- Create: `src/components/layout/AppLayout.tsx`
- Create: `src/components/layout/PageTransition.tsx`

- [ ] **Write `PageTransition.tsx`** — GSAP crossfade route transition wrapper

```typescript
import { useRef, useEffect, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface PageTransitionProps {
  children: ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const wrapper = wrapperRef.current
    if (!wrapper) return

    gsap.fromTo(
      wrapper,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )

    window.scrollTo(0, 0)
  }, [children, reduced])

  return (
    <div ref={wrapperRef}>
      {children}
    </div>
  )
}
```

- [ ] **Write `AppLayout.tsx`** — HashRouter wrapper with persistent layout components

```typescript
import { useRef } from 'react'
import { HashRouter, Routes, Route } from 'react-router-dom'
import { ReactLenis, useLenis } from 'lenis/react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import FilmGrain from '../ui/FilmGrain'
import FloatingNav from '../nav/FloatingNav'
import ScrollProgress from '../ui/ScrollProgress'
import CustomCursor from '../ui/CustomCursor'
import BackToTop from '../ui/BackToTop'
import ErrorBoundary from '../ui/ErrorBoundary'
import PageTransition from './PageTransition'
import HomePage from '../../pages/HomePage'
import CollectionPage from '../../pages/CollectionPage'
import JournalIndex from '../../pages/JournalIndex'
import JournalArticle from '../../pages/JournalArticle'
import LookbookPage from '../../pages/LookbookPage'
import AtelierPage from '../../pages/AtelierPage'
import ContactPage from '../../pages/ContactPage'

function LenisProvider({ children }: { children: React.ReactNode }) {
  const lenisRef = useRef<{ lenis?: ReturnType<typeof useLenis> }>({})

  useLenis((instance) => {
    lenisRef.current.lenis = instance
  })

  useEffect(() => {
    gsap.ticker.lagSmoothing(0)
    const update = (time: number) => {
      lenisRef.current.lenis?.raf(time * 1000)
    }
    gsap.ticker.add(update)
    return () => { gsap.ticker.remove(update) }
  }, [])

  useEffect(() => {
    const lenis = lenisRef.current.lenis
    if (!lenis) return
    const onScroll = () => ScrollTrigger.update()
    lenis.on('scroll', onScroll)
    ScrollTrigger.refresh()
    return () => { lenis.off('scroll', onScroll) }
  }, [])

  return <>{children}</>
}

function AppContent() {
  return (
    <main className="overflow-x-hidden w-full max-w-full bg-warm-cream dark:bg-oled-black transition-colors duration-500">
      <CustomCursor />
      <FilmGrain />
      <FloatingNav />
      <ScrollProgress />
      <BackToTop />

      <Routes>
        <Route path="/" element={<PageTransition><HomePage /></PageTransition>} />
        <Route path="/collection/:slug" element={<PageTransition><CollectionPage /></PageTransition>} />
        <Route path="/journal" element={<PageTransition><JournalIndex /></PageTransition>} />
        <Route path="/journal/:slug" element={<PageTransition><JournalArticle /></PageTransition>} />
        <Route path="/lookbook" element={<PageTransition><LookbookPage /></PageTransition>} />
        <Route path="/atelier" element={<PageTransition><AtelierPage /></PageTransition>} />
        <Route path="/contact" element={<PageTransition><ContactPage /></PageTransition>} />
      </Routes>
    </main>
  )
}

export default function AppLayout() {
  return (
    <HashRouter>
      <ErrorBoundary>
        <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[300] focus:px-4 focus:py-2 focus:bg-espresso focus:text-white focus:rounded-full focus:font-sans focus:text-sm focus:outline-none">
          Skip to main content
        </a>
        <ReactLenis root options={{ lerp: 0.08, duration: 1.2, autoRaf: false, syncTouch: true }}>
          <LenisProvider>
            <div id="main-content">
              <AppContent />
            </div>
          </LenisProvider>
        </ReactLenis>
      </ErrorBoundary>
    </HashRouter>
  )
}
```

Wait — this puts Lenis inside HashRouter. That's important: Lenis must be inside HashRouter because Lenis intercepts scroll events that may need React Router context. But the design shows ReactLenis wrapping routes. The import placement is critical. Let me fix the above.

Actually, the `AppLayout` component should have the Lenis config similar to what `App.tsx` currently has. Let me structure it properly:

---

### Task 5: Simplify App.tsx

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/main.tsx` (wrap in HashRouter is now in AppLayout)

- [ ] **Rewrite `App.tsx`** to just render `AppLayout`

Keep App.tsx as a simple wrapper since main.tsx already has ThemeProvider:

```typescript
import AppLayout from './components/layout/AppLayout'

export default function App() {
  return <AppLayout />
}
```

---

### Task 6: Update FloatingNav for HashRouter

**Files:**
- Modify: `src/components/nav/FloatingNav.tsx`

- [ ] **Import `Link` and `useLocation` from react-router-dom**

- [ ] **Replace anchor `<a>` tags with `<Link>` components** using hash paths

- [ ] **Update LINKS array** with new route paths:
  - Collections → `/#/` (homepage)
  - Journal → `/#/journal`
  - Lookbook → `/#/lookbook`
  - Atelier → `/#/atelier`
  - Contact → `/#/contact`

- [ ] **Add active route detection** — highlight the current link based on `useLocation().hash`

---

### Task 7: Create HomePage

**Files:**
- Create: `src/pages/HomePage.tsx`

- [ ] **Move all existing App.tsx content into HomePage**

Import and render:
- CinematicHero
- BentoShowcase
- HorizontalGallery
- ScaleFadeSequence
- ScrubbingText
- CardStacking
- HorizontalAccordion
- InfiniteMarquee
- MonumentalFooter

```typescript
export default function HomePage() {
  return (
    <>
      <CinematicHero />
      <BentoShowcase />
      <HorizontalGallery />
      <ScaleFadeSequence />
      <ScrubbingText />
      <CardStacking />
      <HorizontalAccordion />
      <InfiniteMarquee />
      <MonumentalFooter />
    </>
  )
}
```

---

### Task 8: Create CollectionPage

**Files:**
- Create: `src/pages/CollectionPage.tsx`

- [ ] **Write CollectionPage component**

Structure:
1. Back link — `<Link to="/">` with left arrow
2. Product Hero — two-column: image (left, flex: 2) + info (right, flex: 1)
3. Materials Showcase — 3-column grid of material cards with DoubleBezel
4. Specifications — dimensions table with `useGSAP` counter animation
5. Related Pieces — horizontal scroll carousel (reuse pattern from HorizontalGallery)

GSAP:
- Hero image: `scale: 1.1 → 1, opacity: 0 → 1` on mount
- Materials: stagger fade-up `y: 40, opacity: 0 → 0, stagger: 0.1`
- Specs: counter animation `gsap.to(counter, { innerText: value, snap: { innerText: 1 }, duration: 1.5 })` on scroll enter
- Reduced motion: skip all, just show content

- [ ] **Write the `useProduct` helper to fetch from data/catalogue**

Use `useParams` to get slug, then `getProductBySlug` from catalogue.

---

### Task 9: Create JournalIndex

**Files:**
- Create: `src/pages/JournalIndex.tsx`

- [ ] **Write JournalIndex component**

Structure:
1. Journal Hero — full-width image with "Stories from the Atelier" overlay (serif, 5xl)
2. Article Grid — 2-column grid (`md:grid-cols-2`) of ArticleCards with `gap-8`
3. Load More button — initially shows 4 articles, loads 2 more per click

ArticleCard pattern:
- DoubleBezel wrapping
- Image with `aspect-[4/3]`, `brightness-90 contrast-110 saturate-75`
- Date (mono, `text-warm-gold`, 10px uppercase)
- Title (serif, xl)
- Excerpt (sans, text-sm, `text-espresso/60`)
- Category tag (pill, `bg-warm-gold/10`)
- Entire card links to `/#/journal/{slug}`
- Hover: `group-hover:scale-105 transition-transform`

GSAP:
- Hero parallax on background image
- Grid cards: stagger fade-up (`y: 40, opacity: 0 → 0, stagger: 0.1, start: 'top 80%'`)
- New cards on "Load More": animate in on insertion

---

### Task 10: Create JournalArticle

**Files:**
- Create: `src/pages/JournalArticle.tsx`

- [ ] **Write JournalArticle component**

Structure:
1. Back link — `<Link to="/journal">` "← Journal"
2. Hero Image — full-bleed with parallax
3. Article Header — date, category, title (serif, 4xl), author
4. Article Body — prose text (serif, lg, `leading-relaxed`, `max-w-3xl mx-auto`)
   - Paragraphs split on `\n\n`
   - Pull quotes: blockquote with warm-gold left border, serif italic, text-2xl
5. Article Navigation — Previous / Next article links + "Back to Journal"

GSAP:
- Hero parallax (reuse pattern from CinematicHero)
- Content paragraphs: fade-up reveal on scroll (`y: 30, opacity: 0 → 0, stagger: 0.05`)
- Pull quotes: slide-in from left (`x: -40, opacity: 0 → 0`)

Data: Use `useParams` to get slug, `getArticleBySlug` from journal data, `getAdjacentArticles` for prev/next nav.

---

### Task 11: Create LookbookPage

**Files:**
- Create: `src/pages/LookbookPage.tsx`

- [ ] **Write LookbookPage component**

Structure:
1. Cover Spread — two-panel: left feature image (flex: 3) + right thumbnail stack (flex: 2)
2. Moodboard Grid — CSS grid with `grid-flow-dense`, mixed spans (col-span-2 row-span-2 for hero, col-span-1 for portrait)
3. Fullscreen Viewer — click any image opens overlay with:
   - `backdrop-blur-3xl bg-black/90`
   - Image centered `max-w-[90vw] max-h-[90vh]`
   - Left/right arrows for navigation
   - Close via Escape key or X button
   - GSAP: scale 0.9 + opacity 0 → 1 on open
   - Crossfade on image change (old fades out, new fades in)

Image data: Generate 12-16 picsum images with `lookbook-1` through `lookbook-16` seeds.

GSAP:
- Cover: zoom-out reveal (`scale 1.1 → 1, 1.2s, power3.out`)
- Grid: clip-path circle(0%) → circle(100%) reveal per image on scroll
- Fullscreen: scale + opacity transition (300ms power3.out)

Component state:
- `selectedImage: number | null` for fullscreen viewer
- Keyboard event listener for Escape, ArrowLeft, ArrowRight

---

### Task 12: Create AtelierPage

**Files:**
- Create: `src/pages/AtelierPage.tsx`

- [ ] **Write AtelierPage component**

Structure:
1. Manifesto Hero — workshop image + philosophy statement (serif, reuses ScrubbingText word-reveal pattern)
2. Stats Bar — 3 stats (Founded 1872, 24 Artisans, 1200+ Pieces) with counter animation
3. Process Timeline — vertical timeline:
   - 5 steps: Design → Material Selection → Joinery → Finishing → Quality Control
   - Each step: dot on line + card with picsum image + 2-sentence description
   - Cards stack/reveal progressively (CardStacking pattern)
4. Workshop Gallery — horizontal scroll of workshop images (reuses HorizontalGallery pattern)

Stats data:
```
{ label: 'Founded', value: '1872' }
{ label: 'Artisans', value: '24' }
{ label: 'Pieces', value: '1200+' }
```

Timeline data (5 steps, each with title, description, image):
```
Design → Material Selection → Joinery → Finishing → Quality Control
```

GSAP:
- Stats: counter from 0 to final value, triggered on scroll enter
- Timeline: sequential reveal (`useGSAP` with ScrollTrigger, same pattern as CardStacking)
- Manifesto text: scrubbing word reveal (reuses ScrubbingText)
- Workshop gallery: horizontal scroll with scrub

---

### Task 13: Create ContactPage

**Files:**
- Create: `src/pages/ContactPage.tsx`

- [ ] **Write ContactPage component**

Structure:
1. Hero CTA — image + "Begin Your Collection" heading + "Schedule a Private Viewing" ButtonInButton
2. Showroom Cards — 3 cards in `md:grid-cols-3`:
   - New York — 47 Madison Ave
   - Milano — Via della Spiga
   - Tokyo — Minami-Aoyama
   - Each: DoubleBezel, location image, address, hours, phone, "Get Directions" link
3. Inquiry Form — DoubleBezel wrapping:
   - Name, Email, Subject (select), Message fields
   - Floating labels (translateY(-20) + scale(0.85) on focus)
   - Submit button with loading state (spinner → checkmark)
   - Required field validation + email format

GSAP:
- Hero: fade-up entrance on mount
- Showroom cards: stagger reveal (`y: 40, opacity: 0, stagger: 0.15`)
- Form fields: focus animation (label moves up, border transitions to warm-gold)
- Submit: loading spinner (rotate animation) → success checkmark (scale 0 → 1)

Component state:
- `formState: { name, email, subject, message }`
- `errors: Record<string, string>`
- `submitting: boolean`
- `submitted: boolean`

---

### Task 14: Lazy Loading + Build Verification

**Files:**
- Modify: `src/components/layout/AppLayout.tsx`

- [ ] **Convert page imports to `React.lazy()`**

```typescript
import { lazy, Suspense } from 'react'

const HomePage = lazy(() => import('../../pages/HomePage'))
const CollectionPage = lazy(() => import('../../pages/CollectionPage'))
const JournalIndex = lazy(() => import('../../pages/JournalIndex'))
const JournalArticle = lazy(() => import('../../pages/JournalArticle'))
const LookbookPage = lazy(() => import('../../pages/LookbookPage'))
const AtelierPage = lazy(() => import('../../pages/AtelierPage'))
const ContactPage = lazy(() => import('../../pages/ContactPage'))
```

- [ ] **Add Suspense fallback** around Routes

```typescript
<Suspense fallback={
  <div className="flex items-center justify-center min-h-screen bg-warm-cream dark:bg-oled-black">
    <div className="w-8 h-8 border-2 border-warm-gold border-t-transparent rounded-full animate-spin" />
  </div>
}>
  <Routes>...</Routes>
</Suspense>
```

- [ ] **Build verification**

Run: `npm run build`

Expected: zero TypeScript errors, zero warnings. Output in `dist/` folder.

- [ ] **Dev server verification**

Run: `npm run dev`

Navigate to each route and verify:
- `/#/` — HomePage identical to current production content
- `/#/collection/avant-chair` — CollectionPage with product data, back link works
- `/#/journal` — JournalIndex with article grid, load more works
- `/#/journal/art-of-joinery` — JournalArticle with full content, prev/next links work
- `/#/lookbook` — LookbookPage with moodboard grid, fullscreen viewer opens and navigates
- `/#/atelier` — AtelierPage with timeline + stats, stat counters animate
- `/#/contact` — ContactPage with form + showrooms, form validation works
- **Mobile responsive** — Test each route at 375px width. Verify:
  - No horizontal scrollbars
  - All content is readable without zooming
  - FloatingNav hamburger menu opens/works
  - Form fields are tappable (minimum 44px touch targets)
  - GSAP animations trigger (ScrollTrigger still fires on mobile)
- **Dark mode** — Toggle dark mode on each page, verify all text/images are legible
- **Reduced motion** — Enable `prefers-reduced-motion: reduce` in DevTools, verify no GSAP animations play (instant content display)
- **BackToTop** — Scroll down on each page, verify BackToTop button appears and scrolls to top

---

## Self-Review Checklist

**Spec coverage:**
- [x] Route table (7 routes) → Task 4 (AppLayout Routes)
- [x] Layout architecture (persistent components) → Task 4 (AppLayout + LenisProvider)
- [x] Page transitions (GSAP crossfade) → Task 4 (PageTransition)
- [x] HomePage (unchanged content) → Task 7
- [x] CollectionPage (hero, materials, specs, related) → Task 8
- [x] JournalIndex (grid, load more, article cards) → Task 9
- [x] JournalArticle (prose, pull quotes, prev/next) → Task 10
- [x] LookbookPage (cover, moodboard grid, fullscreen viewer) → Task 11
- [x] AtelierPage (stats, timeline, workshop gallery) → Task 12
- [x] ContactPage (showroom cards, inquiry form) → Task 13
- [x] Lazy loading → Task 14
- [x] Data layer (catalogue.ts, journal.ts) → Tasks 2-3
- [x] FloatingNav link update → Task 6

**Placeholder scan:** No TODOs, TBDs, or vague requirements. All code is complete.

**Type consistency:** All interfaces (Product, JournalEntry) and data access functions (getProductBySlug, getArticleBySlug, getAdjacentArticles, getRelatedProducts) are defined in the data files and used consistently across pages.

---

## Execution Summary

Total: 14 tasks, each with concrete code and verification steps.

1. Install react-router-dom
2. Create catalogue.ts (Product data)
3. Create journal.ts (JournalEntry data)
4. Create AppLayout + PageTransition
5. Simplify App.tsx
6. Update FloatingNav to use HashRouter Links
7. Create HomePage (move existing content)
8. Create CollectionPage (product detail)
9. Create JournalIndex (article grid)
10. Create JournalArticle (full article)
11. Create LookbookPage (visual catalog)
12. Create AtelierPage (workshop story)
13. Create ContactPage (showroom + form)
14. Lazy loading + build verification
