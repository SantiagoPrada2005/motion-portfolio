import { useRef, type ReactNode } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface SectionRevealProps {
  label: string
  title: ReactNode
  children?: ReactNode
  className?: string
  id?: string
}

export default function SectionReveal({
  label,
  title,
  children,
  className = '',
  id,
}: SectionRevealProps) {
  const sectionRef = useRef<HTMLElement>(null)
  const reduced = useReducedMotion()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set('.section-pill', { y: 0, opacity: 1 })
        gsap.set('.section-heading', { y: 0, opacity: 1 })
        return
      }

      gsap.fromTo(
        '.section-pill',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )

      gsap.fromTo(
        '.section-heading',
        { y: 30, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.7,
          ease: 'power3.out',
          delay: 0.1,
          scrollTrigger: {
            trigger: sectionRef.current,
            start: 'top 80%',
            toggleActions: 'play none none none',
          },
        }
      )
    },
    { scope: sectionRef, dependencies: [reduced], revertOnUpdate: true }
  )

  return (
    <section id={id} ref={sectionRef} className={className}>
      <span className="section-pill inline-block rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.2em] font-mono font-medium text-warm-gold bg-warm-gold/10 mb-4">
        {label}
      </span>
      <h2 className="section-heading font-serif text-4xl md:text-5xl font-bold text-espresso dark:text-warm-cream leading-[1.1] max-w-xl">
        {title}
      </h2>
      {children && <div className="mt-12">{children}</div>}
    </section>
  )
}
