# Motion Portfolio — Luxury Furniture GSAP Showcase

**Budget:** $1M USD
**Audience:** High-net-worth clients, interior designers, architects
**Product:** Luxury furniture collections
**Format:** Single-page narrative scroll

---

## 1. Design System

### 1.1 Vibe Archetype — Editorial Luxury

Selected per high-end-visual-design §3 Variance Engine:
- Warm creams (#FDFBF7), deep espresso tones (#1C1917), muted sage accents
- CSS film-grain overlay at opacity-[0.03], fixed, pointer-events-none
- High-contrast Variable Serif for headings, modern Grotesk for body
- Subtle ambient radial blurs in background

### 1.2 Color Palette

| Role | Hex | Tailwind Token |
|------|-----|----------------|
| Background | #FDFBF7 | warm-cream |
| Foreground | #1C1917 | espresso |
| Accent | #A16207 | warm-gold |
| Surface | #FFFFFF | surface |
| Muted | #E8E4DF | warm-stone |
| Border | #D6D3D1 | warm-border |
| Dark BG | #0A0A0A | oled-black |

### 1.3 Typography

| Role | Font | Type |
|------|------|------|
| Headings | Playfair Display | Serif editorial — ui-ux-pro-max recommended |
| Body/UI | Cabinet Grotesk | Grotesk modern — gpt-taste randomized selection |
| Mono labels | JetBrains Mono | Mono — ui-ux-pro-max recommendation |

**Banned fonts:** Inter, Roboto, Arial, Open Sans, Helvetica (high-end-visual-design §2)
**CSS Import:**
```css
@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,400;0,500;0,600;0,700;0,900;1,400&family=JetBrains+Mono:wght@400;500&display=swap');
```
Cabinet Grotesk loaded via `@fontsource/cabinet-grotesk` npm package.

### 1.4 Effects & Micro-Aesthetics

- **Double-Bezel architecture:** Every major card uses nested enclosure — outer shell (ring-1 border, p-1.5, rounded-[2rem]) + inner core (distinct bg, inset highlight, rounded-[calc(2rem-0.375rem)])
- **Button-in-Button:** CTA pills with nested circular icon wrapper for arrow
- **Custom easing:** `cubic-bezier(0.32,0.72,0,1)` for all transitions
- **No:** linear, ease-in-out, emoji icons, 1px solid gray borders, shadow-md, stamp badges, meta-labels

---

## 2. Architecture — AIDA Structure

### 2.1 Navigation — Floating Glass Pill

- Detached from top (`mt-6`, `mx-auto`, `w-max`, `rounded-full`)
- `backdrop-blur-2xl bg-white/70 dark:bg-black/70`
- 3-4 minimal links
- Hamburger morph: 3 lines → X via `rotate-45` / `-rotate-45` with absolute positioning
- Menu overlay: full-screen `backdrop-blur-3xl bg-black/80`, nav links stagger reveal (`delay-100/150/200`)

### 2.2 Attention — Hero (Cinematic Center)

Per gpt-taste randomization (seed 585):
- Text perfectly centered, massive width (`max-w-5xl`)
- H1: 2 lines max, Playfair Display, `clamp(3rem, 5vw, 5.5rem)`
- Subtitle: Cabinet Grotesk, `max-w-md`, 7:1 contrast
- 2 high-contrast CTAs below text (primary pill + secondary text link)
- Full-bleed background image behind text with dark radial wash
- **No:** stamp icons, pill-tags, stats, meta-labels
- GSAP entrance: timeline with stagger (H1 → subtitle → CTAs, 800ms expo.out)

### 2.3 Interest — Asymmetrical Bento Showcase

4-column CSS grid with `grid-flow-dense`:
- **Card 1:** `col-span-2 row-span-2` — large collection image, Double-Bezel
- **Card 2:** `col-span-2 row-span-1` — massive typography + material texture
- **Card 3:** `col-span-2 row-span-1` — inline typography image + description
- Grid verification: 4×2 = 8 cells. Cards: 4 + 2 + 2 = 8. Zero empty cells.
- Scroll reveal: `gsap.from()` with ScrollTrigger, stagger 150ms
- Hover: `group-hover:scale-105 transition-transform duration-700`

### 2.4 Desire — GSAP Scroll Chapters

**Chapter 1: Horizontal Scroll Gallery (GSAP Split)**
- Left: section title pinned via ScrollTrigger
- Right: gallery scrolls horizontally (`translateX`), `scrub: 1`

**Chapter 2: Image Scale & Fade Sequence**
- Images enter at `scale: 0.8`, peak at `scale: 1.0`, exit at `opacity: 0.2`
- Dark overlay appears progressively on exit
- Multiple ScrollTrigger instances, `scrub: true`

**Chapter 3: Card Stacking Overlap**
- 4 cards stack with incremental z-index
- Each card pins, next enters from below with translateY + scale
- Content reveals when card becomes active

### 2.5 Action — Monumental Footer

- Massive CTA: "Begin Your Collection" with Button-in-Button arrow
- Background: espresso (#1C1917), text: cream (#FDFBF7)
- 3-column clean link grid
- GSAP entrance: fade-up on scroll trigger

### 2.6 Additional GSAP Techniques

Per gpt-taste randomization:
- **Text Scrubbing Reveal:** Paragraph split into `<span>` per word, opacity 0.1→1.0 via scroll scrub
- **Infinite Marquee:** Smooth scrolling row of Phosphor icons + typography (trusted partners/collections)
- **Horizontal Accordion:** Vertical slices that expand horizontally on hover to reveal content and imagery

---

## 3. Performance Guardrails

- Animate only `transform` + `opacity` — never `width/height/top/left`
- `will-change: transform` only on actively animating elements
- `prefers-reduced-motion`: disable all GSAP animations, show static content
- `backdrop-blur` only on fixed/sticky elements (nav, overlay)
- Debounced resize handler for ScrollTrigger recalculation
- All images: WebP/AVIF, lazy loaded, declared dimensions
- Main wrapper: `overflow-x-hidden w-full max-w-full`
- Use `min-h-[100dvh]` not `h-screen` for iOS Safari

---

## 4. Responsive Strategy

- Mobile-first: 375px → 768px → 1024px → 1440px
- Asymmetrical bento: collapses to single column below 768px, all col-span reset to col-span-1
- Horizontal scroll gallery: falls back to vertical stack on mobile
- Card stacking: remove overlaps/rotations below 768px for touch targets
- Bento cards: `gap-6` on mobile
- Typography: H1 scales down, but still 2-3 lines max

---

## 5. Technology Stack

- **Framework:** React 19 + TypeScript
- **Build:** Vite
- **Styling:** Tailwind CSS 4
- **Animation:** GSAP (`gsap`, `@gsap/react`, `ScrollTrigger`)
- **Icons:** Phosphor Icons (thin variants)
- **Fonts:** Playfair Display (Google Fonts), Cabinet Grotesk (@fontsource), JetBrains Mono (Google Fonts)
- **Images:** picsum.photos for placeholders, replaceable with real product photography

---

## 6. Pre-Delivery Checklist

- [ ] No Inter, Roboto, Arial, Open Sans, Helvetica fonts present
- [ ] No emojis as icons — Phosphor Icons used throughout
- [ ] No linear or ease-in-out transitions — custom cubic-bezier used
- [ ] All major cards use Double-Bezel architecture
- [ ] CTA buttons use Button-in-Button pattern where applicable
- [ ] Section padding minimum py-24 (often py-32 md:py-48)
- [ ] No meta-labels (SECTION 01, QUESTION 05) anywhere
- [ ] Hero H1 is 2-3 lines max with max-w-5xl container
- [ ] Bento grid uses grid-flow-dense with zero empty cells, verified mathematically
- [ ] prefers-reduced-motion respected — all animations disabled
- [ ] Only transform + opacity animated — no layout-triggering properties
- [ ] backdrop-blur only on fixed/sticky elements
- [ ] Responsive: 375px, 768px, 1024px, 1440px all verified
- [ ] Touch targets >= 44×44pt
- [ ] Light/dark mode contrast >= 4.5:1 for body text
- [ ] Film grain overlay is fixed, pointer-events-none
- [ ] No horizontal scrollbar on any viewport
