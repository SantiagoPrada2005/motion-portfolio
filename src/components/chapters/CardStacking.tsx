import { useRef, useEffect, useState } from 'react'
import { gsap } from '../../lib/gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useReducedMotion } from '../../hooks/useReducedMotion'

function useIsMobile() {
  const [mobile, setMobile] = useState(() =>
    typeof window !== 'undefined' ? window.innerWidth < 768 : false
  )
  useEffect(() => {
    const onResize = () => setMobile(window.innerWidth < 768)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])
  return mobile
}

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
  const triggersRef = useRef<ScrollTrigger[]>([])
  const reduced = useReducedMotion()
  const isMobile = useIsMobile()
  const overlapOffset = isMobile ? 60 : 20

  useEffect(() => {
    if (reduced) return

    const cards = gsap.utils.toArray<HTMLElement>('.stack-card')
    if (!cards.length) return

    const triggers: ScrollTrigger[] = []

    cards.forEach((card, i) => {
      if (i === 0) return

      const st = ScrollTrigger.create({
        trigger: card,
        start: 'top 70%',
        end: 'top 30%',
        onEnter: () => {
          gsap.to(card, {
            y: -i * overlapOffset,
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

      triggers.push(st)
    })

    triggersRef.current = triggers

    return () => triggers.forEach((st) => st.kill())
  }, [reduced])

  return (
    <section
      id="heritage"
      ref={sectionRef}
      className="py-20 md:py-48 px-6 max-w-4xl mx-auto dark:text-warm-cream"
    >
      <div className="sticky top-1/2 -translate-y-1/2 mb-16 z-0">
        <span className="inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
          Heritage
        </span>
        <h2 className="font-serif text-4xl md:text-5xl font-bold text-espresso dark:text-warm-cream leading-[1.1] max-w-lg">
          The Philosophy
        </h2>
      </div>

      <div className="relative space-y-6">
        {STACKED.map((item, i) => (
          <div
            key={item.title}
            className={`stack-card p-1.5 rounded-[2rem] bg-warm-stone/30 dark:bg-espresso/20 ring-1 ring-warm-border/40 dark:ring-warm-cream/10 sticky top-24 will-change-transform`}
            style={{ zIndex: i }}
          >
            <div className={`${item.color} rounded-[calc(2rem-0.375rem)] p-8 md:p-12`}>
              <h3 className={`font-serif text-2xl md:text-3xl font-semibold mb-4 ${item.color.includes('espresso') ? 'text-white' : 'text-espresso dark:text-warm-cream'}`}>
                {item.title}
              </h3>
              <p className={`font-sans text-base leading-relaxed max-w-lg ${item.color.includes('espresso') ? 'text-white/70' : 'text-espresso/60 dark:text-warm-cream/60'}`}>
                {item.description}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}
