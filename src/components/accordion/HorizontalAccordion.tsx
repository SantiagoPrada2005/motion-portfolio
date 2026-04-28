import { useRef, useState, useCallback } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const PANELS = [
  {
    id: 'materials',
    label: 'Materials',
    title: 'Sourced from the Earth',
    description: 'Every material in our collection is traceable to its origin. Walnut from the Caucasus, marble from Carrara, leather from Santa Croce. We visit each quarry, mill, and tannery twice a year.',
    image: 'https://picsum.photos/seed/material/800/600',
  },
  {
    id: 'process',
    label: 'Process',
    title: 'Hand & Machine in Concert',
    description: 'CNC routers rough the form to within 2mm tolerance. From there, hand tools only. Chisels, cabinet scrapers, and patient eyes guide each surface to completion over days, not minutes.',
    image: 'https://picsum.photos/seed/process/800/600',
  },
  {
    id: 'finish',
    label: 'Finish',
    title: 'Twelve Coats, One Standard',
    description: 'Our oil-and-wax finish is hand-rubbed in twelve coats over six days. It is repairable, renewable, and designed to look better with age — never worse.',
    image: 'https://picsum.photos/seed/finish/800/600',
  },
]

export default function HorizontalAccordion() {
  const [active, setActive] = useState<string | null>(null)
  const containerRef = useRef<HTMLDivElement>(null)
  const panelRefs = useRef<Map<string, HTMLElement>>(new Map())
  const reduced = useReducedMotion()

  const setPanelRef = useCallback((id: string) => (el: HTMLElement | null) => {
    if (el) panelRefs.current.set(id, el)
    else panelRefs.current.delete(id)
  }, [])

  useGSAP(
    () => {
      if (reduced) return
      PANELS.forEach((panel) => {
        const el = panelRefs.current.get(panel.id)
        if (!el) return
        const img = el.querySelector<HTMLElement>('.accordion-img')
        const desc = el.querySelector<HTMLElement>('.accordion-desc')

        if (active === panel.id) {
          gsap.to(el, {
            flex: '3 1 0%',
            duration: 0.7,
            ease: 'power4.out',
          })
          if (img) gsap.to(img, { opacity: 0.15, duration: 0.7, ease: 'power4.out' })
          if (desc) gsap.to(desc, { opacity: 1, height: 'auto', duration: 0.7, ease: 'power4.out' })
        } else {
          gsap.to(el, {
            flex: '1 1 0%',
            duration: 0.7,
            ease: 'power4.out',
          })
          if (img) gsap.to(img, { opacity: 0, duration: 0.5, ease: 'power4.out' })
          if (desc) gsap.to(desc, { opacity: 0, height: 0, duration: 0.5, ease: 'power4.out' })
        }
      })
    },
    { scope: containerRef, dependencies: [active, reduced], revertOnUpdate: true }
  )

  return (
    <section className="py-20 md:py-48 px-6 max-w-7xl mx-auto">
      <div className="mb-20">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Process
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso dark:text-warm-cream leading-[1.1] max-w-xl">
          How a Piece<br />Comes to Life
        </h2>
      </div>

      <div ref={containerRef} className="flex flex-col md:flex-row gap-2">
        {PANELS.map((panel) => (
          <div
            key={panel.id}
            ref={setPanelRef(panel.id)}
            tabIndex={0}
            role="button"
            aria-expanded={active === panel.id}
            onMouseEnter={() => setActive(panel.id)}
            onMouseLeave={() => setActive(null)}
            onFocus={() => setActive(panel.id)}
            onBlur={() => setActive(null)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                setActive(active === panel.id ? null : panel.id)
              }
            }}
            onClick={() => setActive(active === panel.id ? null : panel.id)}
            className="relative overflow-hidden rounded-[2rem] p-1.5 bg-warm-stone/30 dark:bg-espresso/20 ring-1 ring-warm-border/40 dark:ring-warm-cream/10 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold"
            style={{ flex: '1 1 0%' }}
          >
            <div className="bg-white dark:bg-espresso rounded-[calc(2rem-0.375rem)] p-5 md:p-8 h-full min-h-[200px] md:min-h-[450px] flex flex-col justify-between relative overflow-hidden">
              <img
                src={panel.image}
                alt={panel.label}
                loading="lazy"
                className="accordion-img absolute inset-0 w-full h-full object-cover aspect-[4/3] brightness-90 contrast-110 saturate-75"
                style={{ opacity: 0 }}
              />
              <div className="relative z-10">
                <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-warm-gold">{panel.label}</span>
              </div>
              <div className="relative z-10">
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-espresso dark:text-warm-cream mb-2">{panel.title}</h3>
                <p className="accordion-desc font-sans text-espresso/60 dark:text-warm-cream/50 text-sm leading-relaxed overflow-hidden" style={{ opacity: 0, height: 0 }}>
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
