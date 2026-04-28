import { useRef } from 'react'
import { gsap, useGSAP } from '../lib/gsap'
import { useReducedMotion } from '../hooks/useReducedMotion'
import ImageWithFallback from '../components/ui/ImageWithFallback'
import ButtonInButton from '../components/ui/ButtonInButton'
import DoubleBezel from '../components/ui/DoubleBezel'

const STATS = [
  { label: 'Founded', value: '1872' },
  { label: 'Artisans', value: '24' },
  { label: 'Pieces', value: '1200+' },
]

const TIMELINE = [
  {
    title: 'Design',
    description:
      'Every piece begins with a conversation. Our designers work directly with clients to understand the space, the light, and the life that will inhabit it. Sketches are made, proportions studied, and a narrative is formed before a single line is drawn.',
    image: 'https://picsum.photos/seed/atelier-design/800/600',
  },
  {
    title: 'Material Selection',
    description:
      'We travel to select every material personally. From the marble quarries of Carrara to the forests of central France, each piece of timber, stone, or metal is chosen by hand for its grain, color, and character.',
    image: 'https://picsum.photos/seed/atelier-material/800/600',
  },
  {
    title: 'Joinery',
    description:
      'Every joint is cut, fitted, and finished by a single pair of hands. No fasteners. No adhesives. The precision is measured in tenths of a millimeter, but the goal is not precision — it is permanence.',
    image: 'https://picsum.photos/seed/atelier-joinery/800/600',
  },
  {
    title: 'Finishing',
    description:
      'Twelve coats of hand-applied lacquer, sanded between each layer. The finish should not look like finish at all — it should look like the wood itself, only deeper, richer, more alive.',
    image: 'https://picsum.photos/seed/atelier-finishing/800/600',
  },
  {
    title: 'Quality Control',
    description:
      'Each piece is inspected, photographed, and registered before it leaves the workshop. Our quality standard is simple: would we place this in our own home? If the answer is not immediate, the piece does not ship.',
    image: 'https://picsum.photos/seed/atelier-quality/800/600',
  },
]

const WORKSHOP_IMAGES = [
  { src: 'https://picsum.photos/seed/workshop-1/1200/800', label: 'Main Workshop Floor' },
  { src: 'https://picsum.photos/seed/workshop-2/1200/800', label: 'Woodworking Station' },
  { src: 'https://picsum.photos/seed/workshop-3/1200/800', label: 'Finishing Room' },
  { src: 'https://picsum.photos/seed/workshop-4/1200/800', label: 'Joinery Bench' },
  { src: 'https://picsum.photos/seed/workshop-5/1200/800', label: 'Material Library' },
]

function extractNumeric(value: string): { number: number; suffix: string } {
  const match = value.match(/^(\d+)(.*)$/)
  if (match) {
    return { number: parseInt(match[1], 10), suffix: match[2] }
  }
  return { number: 0, suffix: '' }
}

export default function AtelierPage() {
  const reduced = useReducedMotion()

  const heroRef = useRef<HTMLDivElement>(null)
  const heroTitleRef = useRef<HTMLHeadingElement>(null)
  const heroTextRef = useRef<HTMLParagraphElement>(null)

  const statsSectionRef = useRef<HTMLElement>(null)
  const statValueRefs = useRef<(HTMLSpanElement | null)[]>([])

  const timelineSectionRef = useRef<HTMLElement>(null)
  const timelineRef = useRef<HTMLDivElement>(null)

  const gallerySectionRef = useRef<HTMLElement>(null)

  // ── Hero entrance ───────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      if (heroTitleRef.current) {
        gsap.fromTo(
          heroTitleRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1, ease: 'power3.out' },
        )
      }
      if (heroTextRef.current) {
        gsap.fromTo(
          heroTextRef.current,
          { opacity: 0, y: 30 },
          { opacity: 1, y: 0, duration: 1.2, delay: 0.2, ease: 'power3.out' },
        )
      }
    },
    { dependencies: [reduced], scope: heroRef },
  )

  // ── Stats counter animation ─────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      const targets = statValueRefs.current.filter(Boolean) as HTMLElement[]
      if (targets.length === 0) return

      targets.forEach((el) => {
        const raw = el.dataset.value || el.textContent || '0'
        const { number, suffix } = extractNumeric(raw)

        gsap.fromTo(
          el,
          { textContent: 0 },
          {
            textContent: number,
            duration: 2,
            ease: 'power2.out',
            snap: { textContent: 1 },
            scrollTrigger: {
              trigger: el,
              start: 'top 85%',
            },
            onUpdate() {
              const current = Math.round(el.textContent as unknown as number)
              el.textContent = `${current}${suffix}`
            },
            onComplete() {
              el.textContent = `${number}${suffix}`
            },
          },
        )
      })
    },
    { dependencies: [reduced], scope: statsSectionRef },
  )

  // ── Timeline reveal ─────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return
      if (!timelineRef.current) return

      const cards = timelineRef.current.querySelectorAll('.timeline-card')
      const dots = timelineRef.current.querySelectorAll('.timeline-dot')

      if (cards.length > 0) {
        gsap.fromTo(
          cards,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.8,
            stagger: 0.15,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
            },
          },
        )
      }

      if (dots.length > 0) {
        gsap.fromTo(
          dots,
          { scale: 0 },
          {
            scale: 1,
            duration: 0.6,
            stagger: 0.15,
            ease: 'back.out(1.7)',
            scrollTrigger: {
              trigger: timelineRef.current,
              start: 'top 80%',
            },
          },
        )
      }
    },
    { dependencies: [reduced], scope: timelineSectionRef },
  )

  // ── Gallery stagger ─────────────────────────────────────────────────
  useGSAP(
    () => {
      if (reduced) return

      const items = gallerySectionRef.current?.querySelectorAll('.gallery-card')
      if (items && items.length > 0) {
        gsap.fromTo(
          items,
          { opacity: 0, y: 30 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            stagger: 0.1,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: gallerySectionRef.current,
              start: 'top 85%',
            },
          },
        )
      }
    },
    { dependencies: [reduced], scope: gallerySectionRef },
  )

  return (
    <div id="main-content" className="min-h-screen bg-warm-cream dark:bg-oled-black">
      {/* ═════════════════════════════════════════════════════════════════
          MANIFESTO HERO
          ═════════════════════════════════════════════════════════════════ */}
      <section
        ref={heroRef}
        className="relative h-[70vh] md:h-[80vh] overflow-hidden flex items-center justify-center"
      >
        <img
          src="https://picsum.photos/seed/atelier-hero/1600/1000"
          alt="Workshop interior"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-espresso/40 via-espresso/20 to-espresso/80" />
        <div className="relative z-10 text-center max-w-4xl px-6">
          <h1
            ref={heroTitleRef}
            className="font-serif text-7xl md:text-8xl text-white font-bold mb-6"
          >
            The Atelier
          </h1>
          <p
            ref={heroTextRef}
            className="font-serif text-xl md:text-2xl text-white/80 leading-relaxed"
          >
            We believe furniture should outlive its owner. That belief guides every decision we
            make — from the forests we source from to the joinery techniques we refuse to abandon.
            This is not nostalgia. It is conviction.
          </p>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          STATS BAR
          ═════════════════════════════════════════════════════════════════ */}
      <section ref={statsSectionRef} className="py-24 md:py-32 px-6">
        <div className="grid grid-cols-3 max-w-3xl mx-auto gap-8">
          {STATS.map((stat, i) => (
            <div key={stat.label} className="text-center">
              <span
                ref={(el) => {
                  statValueRefs.current[i] = el
                }}
                data-value={stat.value}
                className="block font-serif text-5xl text-espresso dark:text-warm-cream tabular-nums"
              >
                {reduced ? stat.value : '0'}
              </span>
              <span className="block font-sans text-xs uppercase tracking-widest text-espresso/60 mt-2">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          PROCESS TIMELINE
          ═════════════════════════════════════════════════════════════════ */}
      <section ref={timelineSectionRef} className="py-24 md:py-32 bg-warm-stone/20 dark:bg-espresso/10">
        <div className="max-w-4xl mx-auto px-6">
          {/* Section header */}
          <div className="mb-16 md:mb-24">
            <span className="inline-block font-sans text-xs uppercase tracking-widest text-warm-gold bg-warm-gold/10 px-4 py-1.5 rounded-full mb-6">
              Craftsmanship
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream">
              The Process
            </h2>
          </div>

          {/* Timeline */}
          <div ref={timelineRef} className="relative">
            {/* Vertical line */}
            <div className="absolute left-[15px] md:left-[19px] top-0 bottom-0 w-px bg-warm-border/40 dark:bg-warm-cream/10" />

            {TIMELINE.map((step, i) => (
              <div key={step.title} className="relative flex gap-8 md:gap-12 pb-16 md:pb-24 last:pb-0">
                {/* Dot */}
                <div className="relative z-10 flex-shrink-0">
                  <div className="timeline-dot w-8 h-8 md:w-10 md:h-10 rounded-full bg-warm-gold border-4 border-warm-cream dark:border-oled-black flex items-center justify-center">
                    <span className="text-white font-mono text-xs font-bold">{i + 1}</span>
                  </div>
                </div>

                {/* Card */}
                <div className="flex-1 timeline-card">
                  <DoubleBezel>
                    <div className="flex flex-col gap-6">
                      <ImageWithFallback
                        src={step.image}
                        alt={step.title}
                        className="w-full aspect-[16/9] object-cover rounded-2xl"
                      />
                      <div className="px-1">
                        <h3 className="font-serif text-2xl md:text-3xl text-espresso dark:text-warm-cream mb-3">
                          {step.title}
                        </h3>
                        <p className="font-sans text-espresso/60 dark:text-warm-cream/60 leading-relaxed">
                          {step.description}
                        </p>
                      </div>
                    </div>
                  </DoubleBezel>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          WORKSHOP GALLERY
          ═════════════════════════════════════════════════════════════════ */}
      <section ref={gallerySectionRef} className="py-24 md:py-32 px-6">
        <div className="max-w-6xl mx-auto">
          {/* Section header */}
          <div className="mb-16">
            <span className="inline-block font-sans text-xs uppercase tracking-widest text-warm-gold bg-warm-gold/10 px-4 py-1.5 rounded-full mb-6">
              Gallery
            </span>
            <h2 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream">
              The Workshop
            </h2>
          </div>

          {/* Horizontal scroll container */}
          <div
            className="flex gap-6 overflow-x-auto snap-x snap-mandatory pb-4 -mx-6 px-6"
            style={{ scrollbarWidth: 'none' }}
          >
            {WORKSHOP_IMAGES.map((item, i) => (
              <div
                key={i}
                className="gallery-card flex-shrink-0 w-[85vw] max-w-md snap-center"
              >
                <DoubleBezel className="h-full">
                  <div className="flex flex-col gap-4">
                    <ImageWithFallback
                      src={item.src}
                      alt={item.label}
                      className="w-full aspect-[3/2] object-cover rounded-2xl"
                    />
                    <p className="font-sans text-sm text-espresso/60 dark:text-warm-cream/60 text-center">
                      {item.label}
                    </p>
                  </div>
                </DoubleBezel>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ═════════════════════════════════════════════════════════════════
          CTA
          ═════════════════════════════════════════════════════════════════ */}
      <section className="py-24 md:py-32 px-6 text-center bg-warm-stone/20 dark:bg-espresso/10">
        <h2 className="font-serif text-4xl md:text-5xl text-espresso dark:text-warm-cream mb-6">
          Visit the Atelier
        </h2>
        <p className="font-sans text-espresso/60 dark:text-warm-cream/60 text-lg mb-10 max-w-lg mx-auto">
          Experience our workshop firsthand. Schedule a visit and see where every piece is born.
        </p>
        <ButtonInButton href="#/contact" variant="primary">
          Visit Us
        </ButtonInButton>
      </section>
    </div>
  )
}
