# Motion Portfolio — Luxury Furniture GSAP Showcase

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Build a single-page luxury furniture portfolio with 6+ GSAP animation techniques, Awwwards-level design quality, and cinematic narrative scroll.

**Architecture:** React 19 + TypeScript + Vite with Tailwind CSS 4. GSAP (ScrollTrigger, @gsap/react) drives all motion. Components follow Double-Bezel nested architecture and high-end-visual-design patterns. Single-page with 5 AIDA zones navigated via scroll.

**Tech Stack:** React 19, TypeScript, Vite, Tailwind CSS 4, GSAP (gsap + @gsap/react + ScrollTrigger), Phosphor Icons, Playfair Display + Cabinet Grotesk + JetBrains Mono

---

## File Structure

```
src/
├── main.tsx
├── App.tsx
├── index.css
├── components/
│   ├── nav/
│   │   └── FloatingNav.tsx
│   ├── hero/
│   │   └── CinematicHero.tsx
│   ├── bento/
│   │   └── BentoShowcase.tsx
│   ├── chapters/
│   │   ├── HorizontalGallery.tsx
│   │   ├── ScaleFadeSequence.tsx
│   │   └── CardStacking.tsx
│   ├── marquee/
│   │   └── InfiniteMarquee.tsx
│   ├── accordion/
│   │   └── HorizontalAccordion.tsx
│   ├── text-reveal/
│   │   └── ScrubbingText.tsx
│   ├── footer/
│   │   └── MonumentalFooter.tsx
│   └── ui/
│       ├── ButtonInButton.tsx
│       ├── DoubleBezel.tsx
│       └── FilmGrain.tsx
├── hooks/
│   └── useReducedMotion.ts
└── lib/
    └── gsap.ts
```

---

### Task 1: Scaffold Vite + React + TypeScript project

**Files:**
- Create: entire project via `npm create vite`

- [ ] **Step 1: Create Vite project**

```bash
cd /Users/santiago/proyectos/motion-portfolio
npm create vite@latest . -- --template react-ts
```

Expected: Project scaffolded in current directory.

- [ ] **Step 2: Install core dependencies**

```bash
cd /Users/santiago/proyectos/motion-portfolio
npm install
npm install gsap @gsap/react @phosphor-icons/react @fontsource/cabinet-grotesk
npm install -D tailwindcss @tailwindcss/vite
```

Expected: All packages installed.

- [ ] **Step 3: Verify project runs**

```bash
npm run dev
```

Expected: Vite dev server starts. Kill after confirmation.

- [ ] **Step 4: Commit scaffold**

```bash
git add -A
git commit -m "feat: scaffold Vite + React + TypeScript project"
```

---

### Task 2: Configure Tailwind CSS 4 with custom theme

**Files:**
- Create: `src/index.css`
- Modify: `vite.config.ts`
- Modify: `index.html`

- [ ] **Step 1: Configure Vite for Tailwind CSS 4**

Write `vite.config.ts`:

```typescript
import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
})
```

- [ ] **Step 2: Write index.css with custom theme and font imports**

Write `src/index.css`:

```css
@import "tailwindcss";
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
@import '@fontsource/cabinet-grotesk/400.css';
@import '@fontsource/cabinet-grotesk/500.css';
@import '@fontsource/cabinet-grotesk/600.css';
@import '@fontsource/cabinet-grotesk/700.css';

@theme {
  --font-serif: 'Playfair Display', serif;
  --font-sans: 'Cabinet Grotesk', sans-serif;
  --font-mono: 'JetBrains Mono', monospace;
  --color-warm-cream: #FDFBF7;
  --color-espresso: #1C1917;
  --color-warm-gold: #A16207;
  --color-warm-stone: #E8E4DF;
  --color-warm-border: #D6D3D1;
  --color-oled-black: #0A0A0A;
}

@layer base {
  html {
    scroll-behavior: smooth;
  }
  body {
    font-family: 'Cabinet Grotesk', sans-serif;
    background-color: #FDFBF7;
    color: #1C1917;
  }
  @media (prefers-reduced-motion: reduce) {
    *, *::before, *::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }
}
```

- [ ] **Step 3: Update index.html for fonts preload and viewport meta**

Read `index.html`, then edit to add font preloads in head:

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <link rel="icon" type="image/svg+xml" href="/vite.svg" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover" />
    <meta name="description" content="Luxury Furniture Collection — Craftsmanship in Motion" />
    <link rel="preconnect" href="https://fonts.googleapis.com" />
    <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin />
    <title>Motion Portfolio</title>
  </head>
  <body>
    <div id="root"></div>
    <script type="module" src="/src/main.tsx"></script>
  </body>
</html>
```

Expected: `vite.config.ts` has tailwindcss plugin, `index.css` has Tailwind v4 imports and custom theme tokens.

- [ ] **Step 4: Verify Tailwind compiles**

Run: `npm run dev`
Expected: No CSS errors. Kill after confirmation.

- [ ] **Step 5: Commit**

```bash
git add vite.config.ts src/index.css index.html
git commit -m "feat: configure Tailwind CSS 4 with luxury furniture theme"
```

---

### Task 3: Create base UI primitives

**Files:**
- Create: `src/components/ui/FilmGrain.tsx`
- Create: `src/components/ui/DoubleBezel.tsx`
- Create: `src/components/ui/ButtonInButton.tsx`

- [ ] **Step 1: Write FilmGrain overlay**

Write `src/components/ui/FilmGrain.tsx`:

```tsx
export default function FilmGrain() {
  return (
    <div
      className="fixed inset-0 z-50 pointer-events-none opacity-[0.03]"
      aria-hidden="true"
      style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
      }}
    />
  )
}
```

- [ ] **Step 2: Write DoubleBezel wrapper**

Write `src/components/ui/DoubleBezel.tsx`:

```tsx
import { type ReactNode } from 'react'

interface DoubleBezelProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'section'
}

export default function DoubleBezel({
  children,
  className = '',
  as: Tag = 'div',
}: DoubleBezelProps) {
  return (
    <Tag
      className={`p-1.5 rounded-[2rem] bg-warm-stone/30 ring-1 ring-warm-border/40 ${className}`}
    >
      <div className="bg-white rounded-[calc(2rem-0.375rem)] shadow-[inset_0_1px_1px_rgba(255,255,255,0.15)] p-6 h-full">
        {children}
      </div>
    </Tag>
  )
}
```

- [ ] **Step 3: Write ButtonInButton CTA**

Write `src/components/ui/ButtonInButton.tsx`:

```tsx
import { ArrowUpRight } from '@phosphor-icons/react'

interface ButtonInButtonProps {
  children: string
  href?: string
  variant?: 'primary' | 'secondary'
}

export default function ButtonInButton({
  children,
  href = '#',
  variant = 'primary',
}: ButtonInButtonProps) {
  const base =
    'group inline-flex items-center gap-3 rounded-full px-6 py-3 font-sans font-medium text-sm transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] active:scale-[0.98]'

  const variants = {
    primary:
      'bg-espresso text-white hover:bg-espresso/90',
    secondary:
      'bg-transparent text-espresso ring-1 ring-espresso/20 hover:ring-espresso/40',
  }

  return (
    <a href={href} className={`${base} ${variants[variant]}`}>
      {children}
      <span className="w-8 h-8 rounded-full bg-black/5 dark:bg-white/10 flex items-center justify-center transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-1 group-hover:-translate-y-[1px] group-hover:scale-105">
        <ArrowUpRight className="w-4 h-4" weight="light" />
      </span>
    </a>
  )
}
```

- [ ] **Step 4: Verify build**

Run: `npm run build`
Expected: Build succeeds with no errors.

- [ ] **Step 5: Commit**

```bash
git add src/components/ui/
git commit -m "feat: add FilmGrain, DoubleBezel, ButtonInButton primitives"
```

---

### Task 4: GSAP library setup and useReducedMotion hook

**Files:**
- Create: `src/lib/gsap.ts`
- Create: `src/hooks/useReducedMotion.ts`

- [ ] **Step 1: Write GSAP registration module**

Write `src/lib/gsap.ts`:

```typescript
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

export { gsap, useGSAP, ScrollTrigger }
```

- [ ] **Step 2: Write useReducedMotion hook**

Write `src/hooks/useReducedMotion.ts`:

```typescript
import { useState, useEffect } from 'react'

export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => {
    if (typeof window === 'undefined') return false
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches
  })

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)')
    const handler = (e: MediaQueryListEvent) => setReduced(e.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [])

  return reduced
}
```

- [ ] **Step 3: Verify TypeScript compiles**

Run: `npx tsc --noEmit`
Expected: No type errors.

- [ ] **Step 4: Commit**

```bash
git add src/lib/gsap.ts src/hooks/useReducedMotion.ts
git commit -m "feat: GSAP setup and reduced-motion hook"
```

---

### Task 5: Floating Glass Pill Navigation

**Files:**
- Create: `src/components/nav/FloatingNav.tsx`

- [ ] **Step 1: Write FloatingNav with hamburger morph**

Write `src/components/nav/FloatingNav.tsx`:

```tsx
import { useState, useEffect } from 'react'
import { List, X } from '@phosphor-icons/react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const LINKS = [
  { label: 'Collections', href: '#collections' },
  { label: 'Craftsmanship', href: '#craftsmanship' },
  { label: 'Heritage', href: '#heritage' },
  { label: 'Contact', href: '#contact' },
]

export default function FloatingNav() {
  const [open, setOpen] = useState(false)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    if (open) {
      gsap.fromTo(
        '.nav-link',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.6,
          ease: 'power3.out',
        }
      )
    }
  }, [open, reduced])

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-40 flex justify-center mt-6 px-4">
        <div className="backdrop-blur-2xl bg-white/70 rounded-full px-6 py-3 ring-1 ring-warm-border/30 shadow-[0_8px_32px_rgba(28,25,23,0.04)] flex items-center gap-8">
          <span className="font-serif text-espresso font-semibold text-sm tracking-wide">
            ATELIER
          </span>
          <div className="hidden md:flex items-center gap-6">
            {LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="font-sans text-espresso/60 hover:text-espresso text-xs font-medium tracking-wider uppercase transition-colors duration-500"
              >
                {link.label}
              </a>
            ))}
          </div>
          <button
            onClick={() => setOpen(!open)}
            className="md:hidden relative w-6 h-6 flex items-center justify-center"
            aria-label={open ? 'Close menu' : 'Open menu'}
          >
            <span
              className={`absolute w-4 h-[1.5px] bg-espresso transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? 'rotate-45' : '-translate-y-1'
              }`}
            />
            <span
              className={`absolute w-4 h-[1.5px] bg-espresso transition-all duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                open ? '-rotate-45' : 'translate-y-1'
              }`}
            />
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 z-30 backdrop-blur-3xl bg-black/80 flex items-center justify-center md:hidden">
          <ul className="flex flex-col items-center gap-8">
            {LINKS.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="nav-link text-white/80 hover:text-white font-serif text-4xl transition-colors duration-500"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/nav/
git commit -m "feat: floating glass pill navigation with hamburger morph"
```

---

### Task 6: Cinematic Hero Section

**Files:**
- Create: `src/components/hero/CinematicHero.tsx`

- [ ] **Step 1: Write CinematicHero with GSAP entrance timeline**

Write `src/components/hero/CinematicHero.tsx`:

```tsx
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import ButtonInButton from '../ui/ButtonInButton'

export default function CinematicHero() {
  const containerRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set(['.hero-h1', '.hero-sub', '.hero-cta', '.hero-img'], {
          y: 0,
          opacity: 1,
          scale: 1,
        })
        return
      }

      const tl = gsap.timeline({ defaults: { ease: 'expo.out' } })

      tl.fromTo(
        '.hero-h1',
        { y: 60, opacity: 0 },
        { y: 0, opacity: 1, duration: 0.8 }
      )
        .fromTo(
          '.hero-sub',
          { y: 40, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.7 },
          '-=0.4'
        )
        .fromTo(
          '.hero-cta',
          { y: 30, opacity: 0 },
          { y: 0, opacity: 1, stagger: 0.1, duration: 0.6 },
          '-=0.3'
        )
        .fromTo(
          '.hero-img',
          { scale: 0.92, opacity: 0 },
          { scale: 1, opacity: 1, duration: 1.2, ease: 'power3.out' },
          '-=0.6'
        )
    },
    { scope: containerRef, dependencies: [reduced] }
  )

  return (
    <section
      ref={containerRef}
      className="relative min-h-[100dvh] flex flex-col items-center justify-center px-6 py-32 overflow-hidden"
    >
      <div className="absolute inset-0 bg-warm-cream">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-warm-gold/5 blur-3xl" />
      </div>

      <div className="relative z-10 max-w-5xl mx-auto text-center">
        <h1 className="hero-h1 font-serif font-bold text-[clamp(3rem,5vw,5.5rem)] leading-[1.05] text-espresso mb-8">
          Craftsmanship
          <br />
          in Motion
        </h1>
        <p className="hero-sub font-sans text-lg text-espresso/60 max-w-md mx-auto mb-12 leading-relaxed">
          A curated collection of heirloom furniture where every piece tells
          a story of material, form, and timeless design.
        </p>
        <div className="hero-cta flex items-center justify-center gap-4">
          <ButtonInButton>Explore the Collection</ButtonInButton>
          <a
            href="#craftsmanship"
            className="font-sans text-espresso/50 hover:text-espresso text-sm font-medium transition-colors duration-500"
          >
            Watch the Film
          </a>
        </div>
      </div>

      <div className="hero-img absolute bottom-0 left-0 right-0 h-[40vh] overflow-hidden opacity-60">
        <div className="absolute inset-0 bg-gradient-to-t from-warm-cream via-transparent to-transparent z-10" />
        <img
          src="https://picsum.photos/seed/furniture-hero/1920/1080"
          alt=""
          className="w-full h-full object-cover contrast-125 saturate-50"
        />
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/hero/
git commit -m "feat: cinematic hero with GSAP entrance timeline"
```

---

### Task 7: Asymmetrical Bento Grid Showcase

**Files:**
- Create: `src/components/bento/BentoShowcase.tsx`

- [ ] **Step 1: Write BentoShowcase with ScrollTrigger reveal**

Write `src/components/bento/BentoShowcase.tsx`:

```tsx
import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import DoubleBezel from '../ui/DoubleBezel'

const CARDS = [
  {
    id: 1,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-2',
    image: 'https://picsum.photos/seed/furniture-1/800/1000',
    title: 'The Avant Collection',
    subtitle: 'Sculptural seating in wild oak and Tuscan leather',
  },
  {
    id: 2,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    image: 'https://picsum.photos/seed/furniture-2/800/600',
    title: 'Material Study',
    subtitle: 'Brushed brass, Nero Marquina marble, hand-rubbed oil finish',
  },
  {
    id: 3,
    colSpan: 'md:col-span-2',
    rowSpan: 'md:row-span-1',
    image: 'https://picsum.photos/seed/furniture-3/800/600',
    title: 'Atelier Process',
    subtitle: 'Sixty hours of hand-finishing per piece, from our workshop to your space',
  },
]

export default function BentoShowcase() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.bento-card', { y: 0, opacity: 1, scale: 1 })
        return
      }

      gsap.fromTo(
        '.bento-card',
        { y: 80, opacity: 0, scale: 0.95 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: 0.15,
          duration: 0.8,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 75%',
            toggleActions: 'play none none none',
          },
        }
      )
    },
    { scope: sectionRef, dependencies: [reduced] }
  )

  return (
    <section
      id="collections"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 max-w-7xl mx-auto"
    >
      <div className="mb-20">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Collections
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-[1.1] max-w-xl">
          Pieces that
          <br />
          Define Space
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 md:gap-6 auto-rows-[280px] md:auto-rows-[320px] grid-flow-dense">
        {CARDS.map((card) => (
          <div
            key={card.id}
            className={`bento-card ${card.colSpan} ${card.rowSpan} group cursor-pointer`}
          >
            <DoubleBezel className="h-full">
              <div className="relative h-full overflow-hidden rounded-[calc(2rem-0.75rem)]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:scale-105"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-espresso/60 via-transparent to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6">
                  <h3 className="font-serif text-white text-xl md:text-2xl font-semibold mb-1">
                    {card.title}
                  </h3>
                  <p className="font-sans text-white/70 text-sm">{card.subtitle}</p>
                </div>
              </div>
            </DoubleBezel>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/bento/
git commit -m "feat: asymmetrical bento grid with ScrollTrigger reveal"
```

---

### Task 8: Horizontal Scroll Gallery (GSAP Split)

**Files:**
- Create: `src/components/chapters/HorizontalGallery.tsx`

- [ ] **Step 1: Write HorizontalGallery with pinned scroll**

Write `src/components/chapters/HorizontalGallery.tsx`:

```tsx
import { useRef, useEffect } from 'react'
import { gsap } from '../../lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const IMAGES = [
  { src: 'https://picsum.photos/seed/gallery-1/800/600', label: 'Dining Chair No. 4' },
  { src: 'https://picsum.photos/seed/gallery-2/800/600', label: 'Lounge Ottoman' },
  { src: 'https://picsum.photos/seed/gallery-3/800/600', label: 'Side Table Brass' },
  { src: 'https://picsum.photos/seed/gallery-4/800/600', label: 'Floor Lamp Arc' },
  { src: 'https://picsum.photos/seed/gallery-5/800/600', label: 'Coffee Table Nero' },
]

export default function HorizontalGallery() {
  const sectionRef = useRef<HTMLElement>(null)
  const galleryRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const section = sectionRef.current
    const gallery = galleryRef.current
    if (!section || !gallery) return

    const st = ScrollTrigger.create({
      trigger: section,
      start: 'top top',
      end: () => `+=${gallery.scrollWidth - window.innerWidth}`,
      pin: true,
      scrub: 1,
    })

    return () => st.kill()
  }, [reduced])

  useEffect(() => {
    if (reduced) return
    const handleResize = () => ScrollTrigger.refresh()
    const debounced = () => setTimeout(handleResize, 100)
    window.addEventListener('resize', debounced)
    return () => window.removeEventListener('resize', debounced)
  }, [reduced])

  return (
    <section
      ref={sectionRef}
      className="overflow-hidden bg-warm-cream"
    >
      <div className="flex h-[100dvh]">
        <div className="hidden md:flex w-[30%] flex-shrink-0 items-center px-12">
          <div>
            <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
              Gallery
            </span>
            <h2 className="font-serif text-3xl md:text-4xl font-bold text-espresso leading-[1.1]">
              The
              <br />
              Collection
            </h2>
          </div>
        </div>

        <div
          ref={galleryRef}
          className="flex gap-6 px-6 md:px-0 md:pr-12 items-center"
        >
          {IMAGES.map((img) => (
            <div
              key={img.label}
              className="flex-shrink-0 w-[70vw] md:w-[40vw] max-w-[600px]"
            >
              <div className="p-1.5 rounded-[2rem] bg-warm-stone/30 ring-1 ring-warm-border/40">
                <div className="bg-white rounded-[calc(2rem-0.375rem)] overflow-hidden">
                  <img
                    src={img.src}
                    alt={img.label}
                    className="w-full h-[50vh] md:h-[60vh] object-cover"
                    loading="lazy"
                  />
                  <div className="p-4">
                    <p className="font-sans text-espresso/70 text-sm">{img.label}</p>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/chapters/HorizontalGallery.tsx
git commit -m "feat: horizontal scroll gallery with GSAP ScrollTrigger pin"
```

---

### Task 9: Image Scale & Fade Sequence

**Files:**
- Create: `src/components/chapters/ScaleFadeSequence.tsx`

- [ ] **Step 1: Write ScaleFadeSequence with scrubbed scale/opacity**

Write `src/components/chapters/ScaleFadeSequence.tsx`:

```tsx
import { useRef } from 'react'
import { gsap, useGSAP, ScrollTrigger } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const SEQUENCE = [
  {
    src: 'https://picsum.photos/seed/scale-1/1200/800',
    title: 'Obsidian Lounge Chair',
    description: 'Hand-carved African blackwood with waxed cord seating',
  },
  {
    src: 'https://picsum.photos/seed/scale-2/1200/800',
    title: 'Trapezoid Console',
    description: 'Travertine slab on a floating brass base',
  },
  {
    src: 'https://picsum.photos/seed/scale-3/1200/800',
    title: 'Arc Dining Table',
    description: 'Solid European oak with a cerused finish',
  },
]

export default function ScaleFadeSequence() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) return

      SEQUENCE.forEach((_, i) => {
        gsap.fromTo(
          `.scale-card-${i}`,
          { scale: 0.8, opacity: 0.4 },
          {
            scale: 1,
            opacity: 1,
            duration: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: `.scale-trigger-${i}`,
              start: 'top 80%',
              end: 'center 40%',
              scrub: true,
            },
          }
        )

        gsap.fromTo(
          `.scale-card-${i}`,
          { opacity: 1 },
          {
            opacity: 0.2,
            duration: 0.8,
            ease: 'power2.in',
            scrollTrigger: {
              trigger: `.scale-trigger-${i}`,
              start: 'center 30%',
              end: 'top 10%',
              scrub: true,
            },
          }
        )

        gsap.fromTo(
          `.scale-overlay-${i}`,
          { backgroundColor: 'rgba(0,0,0,0)' },
          {
            backgroundColor: 'rgba(0,0,0,0.4)',
            duration: 0.5,
            scrollTrigger: {
              trigger: `.scale-trigger-${i}`,
              start: 'center 30%',
              end: 'top 10%',
              scrub: true,
            },
          }
        )
      })
    },
    { scope: sectionRef, dependencies: [reduced] }
  )

  return (
    <section
      id="craftsmanship"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 bg-warm-stone/20"
    >
      <div className="max-w-4xl mx-auto mb-20">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Craftsmanship
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-[1.1] max-w-xl">
          The Detail
          <br />
          is the Design
        </h2>
      </div>

      <div className="max-w-3xl mx-auto space-y-40">
        {SEQUENCE.map((item, i) => (
          <div key={item.title} className={`scale-trigger-${i}`}>
            <div
              className={`scale-card-${i} p-1.5 rounded-[2rem] bg-warm-stone/30 ring-1 ring-warm-border/40`}
            >
              <div className="relative bg-white rounded-[calc(2rem-0.375rem)] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-[50vh] md:h-[70vh] object-cover"
                  loading="lazy"
                />
                <div
                  className={`scale-overlay-${i} absolute inset-0 pointer-events-none`}
                />
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-serif text-2xl md:text-3xl text-espresso font-semibold mb-2">
                {item.title}
              </h3>
              <p className="font-sans text-espresso/60">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/chapters/ScaleFadeSequence.tsx
git commit -m "feat: image scale and fade sequence with ScrollTrigger scrub"
```

---

### Task 10: Card Stacking Overlay Section

**Files:**
- Create: `src/components/chapters/CardStacking.tsx`

- [ ] **Step 1: Write CardStacking with pin-based overlap**

Write `src/components/chapters/CardStacking.tsx`:

```tsx
import { useRef, useEffect } from 'react'
import { gsap } from '../../lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const STACKED = [
  {
    title: 'Heritage Weaving',
    description: 'Our looms have operated continuously since 1872, producing textiles of unmatched depth and character.',
    color: 'bg-warm-stone',
  },
  {
    title: 'Hand-Joined Joinery',
    description: 'No fasteners. No adhesives. Each joint is cut, fitted, and tensioned by a single pair of hands.',
    color: 'bg-espresso text-white',
  },
  {
    title: 'Living Finish',
    description: 'Our brass and bronze are left un-lacquered. They will darken, mellow, and acquire a patina unique to your home.',
    color: 'bg-warm-gold/20',
  },
  {
    title: 'Lifetime Guarantee',
    description: 'Every piece is registered, numbered, and guaranteed for life. We keep the workshop drawings forever.',
    color: 'bg-white',
  },
]

export default function CardStacking() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const cards = gsap.utils.toArray<HTMLElement>('.stack-card')
    if (!cards.length) return

    cards.forEach((card, i) => {
      if (i === 0) return

      ScrollTrigger.create({
        trigger: card,
        start: 'top 70%',
        end: 'top 30%',
        onEnter: () => {
          gsap.to(card, {
            y: -i * 20,
            scale: 1 - i * 0.02,
            duration: 0.6,
            ease: 'power3.out',
          })
        },
        onLeaveBack: () => {
          gsap.to(card, {
            y: 0,
            scale: 1,
            duration: 0.6,
            ease: 'power3.out',
          })
        },
      })
    })

    return () => ScrollTrigger.getAll().forEach((st) => st.kill())
  }, [reduced])

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="py-32 md:py-48 px-6 max-w-4xl mx-auto"
    >
      <div className="sticky top-1/2 -translate-y-1/2 mb-16 z-0">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Heritage
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-[1.1] max-w-lg">
          The Philosophy
        </h2>
      </div>

      <div className="relative space-y-6">
        {STACKED.map((item, i) => (
          <div
            key={item.title}
            className={`stack-card p-1.5 rounded-[2rem] bg-warm-stone/30 ring-1 ring-warm-border/40 sticky top-24`}
            style={{ zIndex: i }}
          >
            <div
              className={`${item.color} rounded-[calc(2rem-0.375rem)] p-8 md:p-12`}
            >
              <h3 className={`font-serif text-2xl md:text-3xl font-semibold mb-4 ${item.color.includes('espresso') ? 'text-white' : 'text-espresso'}`}>
                {item.title}
              </h3>
              <p className={`font-sans text-base leading-relaxed max-w-lg ${item.color.includes('espresso') ? 'text-white/70' : 'text-espresso/60'}`}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/chapters/CardStacking.tsx
git commit -m "feat: card stacking overlay section with pin-based overlap"
```

---

### Task 11: Infinite Marquee

**Files:**
- Create: `src/components/marquee/InfiniteMarquee.tsx`

- [ ] **Step 1: Write InfiniteMarquee with CSS animation**

Write `src/components/marquee/InfiniteMarquee.tsx`:

```tsx
import { Chair, Table, Lamp, Books, Bed, Armchair } from '@phosphor-icons/react'

const ICONS = [
  { Icon: Chair, label: 'Seating' },
  { Icon: Table, label: 'Tables' },
  { Icon: Lamp, label: 'Lighting' },
  { Icon: Books, label: 'Shelving' },
  { Icon: Bed, label: 'Beds' },
  { Icon: Armchair, label: 'Lounge' },
]

function MarqueeRow() {
  return (
    <div className="flex gap-12 items-center animate-marquee">
      {[...ICONS, ...ICONS].map(({ Icon, label }, i) => (
        <div key={i} className="flex items-center gap-3 flex-shrink-0">
          <Icon className="w-6 h-6 text-warm-gold" weight="light" />
          <span className="font-sans text-espresso/40 text-sm font-medium uppercase tracking-widest">
            {label}
          </span>
        </div>
      ))}
    </div>
  )
}

export default function InfiniteMarquee() {
  return (
    <section className="py-24 overflow-hidden border-t border-warm-border/30">
      <div className="space-y-8">
        <MarqueeRow />
      </div>
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 30s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-marquee {
            animation: none;
          }
        }
      `}</style>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/marquee/
git commit -m "feat: infinite marquee with Phosphor icons"
```

---

### Task 12: Horizontal Accordion

**Files:**
- Create: `src/components/accordion/HorizontalAccordion.tsx`

- [ ] **Step 1: Write HorizontalAccordion**

Write `src/components/accordion/HorizontalAccordion.tsx`:

```tsx
import { useState } from 'react'

const PANELS = [
  {
    id: 'materials',
    label: 'Materials',
    title: 'Sourced from the Earth',
    description:
      'Every material in our collection is traceable to its origin. Walnut from the Caucasus, marble from Carrara, leather from Santa Croce. We visit each quarry, mill, and tannery twice a year.',
    image: 'https://picsum.photos/seed/material/800/600',
  },
  {
    id: 'process',
    label: 'Process',
    title: 'Hand & Machine in Concert',
    description:
      'CNC routers rough the form to within 2mm tolerance. From there, hand tools only. Chisels, cabinet scrapers, and patient eyes guide each surface to completion over days, not minutes.',
    image: 'https://picsum.photos/seed/process/800/600',
  },
  {
    id: 'finish',
    label: 'Finish',
    title: 'Twelve Coats, One Standard',
    description:
      'Our oil-and-wax finish is hand-rubbed in twelve coats over six days. It is repairable, renewable, and designed to look better with age — never worse.',
    image: 'https://picsum.photos/seed/finish/800/600',
  },
]

export default function HorizontalAccordion() {
  const [active, setActive] = useState<string | null>(null)

  return (
    <section className="py-32 md:py-48 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Process
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso leading-[1.1] max-w-xl">
          How a Piece
          <br />
          Comes to Life
        </h2>
      </div>

      <div className="flex flex-col md:flex-row gap-2">
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            onMouseEnter={() => setActive(panel.id)}
            onMouseLeave={() => setActive(null)}
            onClick={() =>
              setActive(active === panel.id ? null : panel.id)
            }
            className={`relative overflow-hidden rounded-[2rem] p-1.5 bg-warm-stone/30 ring-1 ring-warm-border/40 transition-all duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] cursor-pointer ${
              active === panel.id
                ? 'md:flex-[3] flex-[1]'
                : 'md:flex-[1] flex-[1]'
            }`}
          >
            <div className="bg-white rounded-[calc(2rem-0.375rem)] p-6 md:p-8 h-full min-h-[320px] md:min-h-[450px] flex flex-col justify-between relative overflow-hidden">
              <img
                src={panel.image}
                alt={panel.label}
                className={`absolute inset-0 w-full h-full object-cover transition-opacity duration-700 ease-[cubic-bezier(0.32,0.72,0,1)] ${
                  active === panel.id ? 'opacity-15' : 'opacity-0'
                }`}
              />
              <div className="relative z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-warm-gold">
                  {panel.label}
                </span>
              </div>
              <div className="relative z-10">
                <h3
                  className={`font-serif text-xl md:text-2xl font-semibold text-espresso mb-2 transition-opacity duration-500 ${
                    active === panel.id ? 'opacity-100' : 'opacity-80'
                  }`}
                >
                  {panel.title}
                </h3>
                <p
                  className={`font-sans text-espresso/60 text-sm leading-relaxed transition-all duration-500 ${
                    active === panel.id
                      ? 'opacity-100 max-h-48'
                      : 'opacity-0 max-h-0'
                  }`}
                >
                  {panel.description}
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/accordion/
git commit -m "feat: horizontal accordion with expand-on-hover interaction"
```

---

### Task 13: Word-by-Word Text Scrub Reveal

**Files:**
- Create: `src/components/text-reveal/ScrubbingText.tsx`

- [ ] **Step 1: Write ScrubbingText with per-word opacity scrub**

Write `src/components/text-reveal/ScrubbingText.tsx`:

```tsx
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const PARAGRAPH =
  'Every object in a room should tell you something true — about the tree it came from, the hands that shaped it, and the life it is meant to hold. Furniture is not decoration. It is the first thing you touch in the morning and the last thing you see at night.'

export default function ScrubbingText() {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  const words = PARAGRAPH.split(' ')

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.scrub-word', { opacity: 1 })
        return
      }

      gsap.fromTo(
        '.scrub-word',
        { opacity: 0.1 },
        {
          opacity: 1,
          stagger: 0.03,
          duration: 0.4,
          ease: 'power1.inOut',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 60%',
            end: 'bottom 20%',
            scrub: 0.5,
          },
        }
      )
    },
    { scope: sectionRef, dependencies: [reduced] }
  )

  return (
    <section
      ref={sectionRef}
      className="py-32 md:py-48 px-6 max-w-4xl mx-auto"
    >
      <p className="font-serif text-2xl md:text-4xl leading-relaxed text-espresso">
        {words.map((word, i) => (
          <span key={i} className="scrub-word">
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/text-reveal/
git commit -m "feat: word-by-word text scrub reveal with ScrollTrigger"
```

---

### Task 14: Monumental Footer

**Files:**
- Create: `src/components/footer/MonumentalFooter.tsx`

- [ ] **Step 1: Write MonumentalFooter with CTA**

Write `src/components/footer/MonumentalFooter.tsx`:

```tsx
import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import ButtonInButton from '../ui/ButtonInButton'

const FOOTER_LINKS = {
  Collections: ['Avant', 'Obsidian', 'Arc', 'Trapezoid'],
  Atelier: ['Process', 'Materials', 'Heritage', 'Journal'],
  Contact: ['New York', 'Milano', 'Tokyo', 'Inquiries'],
}

export default function MonumentalFooter() {
  const footerRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.footer-anim', { y: 0, opacity: 1 })
        return
      }

      gsap.fromTo(
        '.footer-anim',
        { y: 40, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          ease: 'power3.out',
          stagger: 0.1,
          scrollTrigger: {
            trigger: footerRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    },
    { scope: footerRef, dependencies: [reduced] }
  )

  return (
    <footer
      id="contact"
      ref={footerRef}
      className="bg-espresso text-white py-32 md:py-40 px-6"
    >
      <div className="max-w-5xl mx-auto text-center mb-24">
        <h2 className="footer-anim font-serif text-4xl md:text-6xl font-bold leading-[1.05] mb-8">
          Begin Your
          <br />
          Collection
        </h2>
        <p className="footer-anim font-sans text-white/50 text-lg max-w-md mx-auto mb-12">
          Schedule a private showroom visit or request a personal consultation with our design team.
        </p>
        <div className="footer-anim">
          <ButtonInButton>Schedule a Visit</ButtonInButton>
        </div>
      </div>

      <div className="footer-anim max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12 mb-24">
        <div>
          <span className="font-serif text-white font-semibold text-sm tracking-wide">
            ATELIER
          </span>
        </div>
        {Object.entries(FOOTER_LINKS).map(([category, links]) => (
          <div key={category}>
            <h4 className="font-sans text-white/40 text-xs uppercase tracking-widest mb-4">
              {category}
            </h4>
            <ul className="space-y-2">
              {links.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="font-sans text-white/60 hover:text-white text-sm transition-colors duration-300"
                  >
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="footer-anim max-w-5xl mx-auto border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between gap-4">
        <p className="font-sans text-white/30 text-xs">
          Atelier &copy; {new Date().getFullYear()}. All rights reserved.
        </p>
        <p className="font-sans text-white/30 text-xs">
          Registered designs. Lifetime guarantee on all pieces.
        </p>
      </div>
    </footer>
  )
}
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/components/footer/
git commit -m "feat: monumental footer with CTA and GSAP entrance"
```

---

### Task 15: Assemble App.tsx and main.tsx

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/main.tsx`

- [ ] **Step 1: Write main.tsx**

Write `src/main.tsx`:

```tsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>
)
```

- [ ] **Step 2: Write App.tsx assembling all components**

Write `src/App.tsx`:

```tsx
import FilmGrain from './components/ui/FilmGrain'
import FloatingNav from './components/nav/FloatingNav'
import CinematicHero from './components/hero/CinematicHero'
import BentoShowcase from './components/bento/BentoShowcase'
import HorizontalGallery from './components/chapters/HorizontalGallery'
import ScaleFadeSequence from './components/chapters/ScaleFadeSequence'
import CardStacking from './components/chapters/CardStacking'
import HorizontalAccordion from './components/accordion/HorizontalAccordion'
import ScrubbingText from './components/text-reveal/ScrubbingText'
import InfiniteMarquee from './components/marquee/InfiniteMarquee'
import MonumentalFooter from './components/footer/MonumentalFooter'

export default function App() {
  return (
    <main className="overflow-x-hidden w-full max-w-full bg-warm-cream">
      <FilmGrain />
      <FloatingNav />
      <CinematicHero />
      <BentoShowcase />
      <HorizontalGallery />
      <ScaleFadeSequence />
      <ScrubbingText />
      <CardStacking />
      <HorizontalAccordion />
      <InfiniteMarquee />
      <MonumentalFooter />
    </main>
  )
}
```

- [ ] **Step 3: Verify build and type check**

Run:
```bash
npx tsc --noEmit
npm run build
```

Expected: Both pass with no errors.

- [ ] **Step 4: Final verification — start dev server**

Run: `npm run dev`
Expected: Dev server starts without errors.

- [ ] **Step 5: Commit**

```bash
git add src/App.tsx src/main.tsx
git commit -m "feat: assemble all sections into single-page portfolio"
```

---

### Task 16: Final Polish — GSAP scroll trigger refresh and cleanup

**Files:**
- Modify: `src/lib/gsap.ts`

- [ ] **Step 1: Add ScrollTrigger cleanup and responsive handling**

Append to `src/lib/gsap.ts`:

```typescript
// Refresh ScrollTrigger on resize (debounced)
let resizeTimeout: ReturnType<typeof setTimeout>
window.addEventListener('resize', () => {
  clearTimeout(resizeTimeout)
  resizeTimeout = setTimeout(() => {
    ScrollTrigger.refresh()
  }, 200)
})
```

- [ ] **Step 2: Verify build**

Run: `npm run build`
Expected: Build succeeds.

- [ ] **Step 3: Commit**

```bash
git add src/lib/gsap.ts
git commit -m "feat: add ScrollTrigger refresh on debounced resize"
```
