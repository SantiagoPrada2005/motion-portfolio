import { useRef, useEffect } from 'react'
import { gsap, ScrollTrigger } from '../../lib/gsap'
import { Chair, Table, Lamp, Books, Bed, Armchair } from '@phosphor-icons/react'
import { useReducedMotion } from '../../hooks/useReducedMotion'

const ICONS = [
  { Icon: Chair, label: 'Seating' },
  { Icon: Table, label: 'Tables' },
  { Icon: Lamp, label: 'Lighting' },
  { Icon: Books, label: 'Shelving' },
  { Icon: Bed, label: 'Beds' },
  { Icon: Armchair, label: 'Lounge' },
]

export default function InfiniteMarquee() {
  const sectionRef = useRef<HTMLElement>(null)
  const trackRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return
    const track = trackRef.current
    const section = sectionRef.current
    if (!track || !section) return

    const distance = track.scrollWidth / 2

    const tween = gsap.to(track, {
      x: -distance,
      duration: 30,
      ease: 'none',
      repeat: -1,
    })

    const entrySt = ScrollTrigger.create({
      trigger: section,
      start: 'top 85%',
      onEnter: () => {
        gsap.fromTo(
          section.querySelector('.marquee-track'),
          { opacity: 0, x: 40 },
          { opacity: 1, x: 0, duration: 0.8, ease: 'power3.out' }
        )
      },
      once: true,
    })

    return () => { tween.kill(); entrySt.kill() }
  }, [reduced])

  return (
    <section ref={sectionRef} className="py-16 md:py-24 overflow-hidden border-t border-warm-border/30 dark:border-warm-cream/10">
      <div
        ref={trackRef}
        className="marquee-track flex gap-8 md:gap-12 items-center will-change-transform"
      >
        {[...ICONS, ...ICONS].map(({ Icon, label }, i) => (
          <div key={i} className="flex items-center gap-3 flex-shrink-0">
            <Icon className="w-6 h-6 text-warm-gold" weight="light" />
            <span className="font-sans text-espresso/40 dark:text-warm-cream/40 text-sm font-medium uppercase tracking-widest">
              {label}
            </span>
          </div>
        ))}
      </div>
    </section>
  )
}
