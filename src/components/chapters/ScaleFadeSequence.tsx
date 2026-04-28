import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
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
          { opacity: 0 },
          {
            opacity: 0.2,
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
      className="py-20 md:py-48 px-6 bg-warm-stone/20 dark:bg-espresso/20"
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

      <div className="max-w-3xl mx-auto space-y-24 md:space-y-40">
        {SEQUENCE.map((item, i) => (
          <div key={item.title} className={`scale-trigger-${i}`}>
            <div className={`scale-card-${i} p-1.5 rounded-[2rem] bg-warm-stone/30 dark:bg-espresso/30 ring-1 ring-warm-border/40 dark:ring-warm-cream/10 will-change-transform`}>
              <div className="relative bg-white dark:bg-espresso rounded-[calc(2rem-0.375rem)] overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-[50vh] md:h-[70vh] object-cover aspect-[3/2] brightness-90 contrast-110 saturate-75"
                  loading="lazy"
                />
                <div className={`scale-overlay-${i} absolute inset-0 bg-black pointer-events-none`} />
              </div>
            </div>
            <div className="mt-6 text-center">
              <h3 className="font-serif text-2xl md:text-3xl text-espresso dark:text-warm-cream font-semibold mb-2">
                {item.title}
              </h3>
              <p className="font-sans text-espresso/60 dark:text-warm-cream/50">{item.description}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
