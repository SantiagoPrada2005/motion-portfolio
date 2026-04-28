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
    <section ref={sectionRef} className="py-32 md:py-48 px-6 max-w-4xl mx-auto">
      <p className="font-serif text-2xl md:text-4xl leading-relaxed text-espresso dark:text-warm-cream">
        {words.map((word, i) => (
          <span key={i} className="scrub-word">
            {word}{' '}
          </span>
        ))}
      </p>
    </section>
  )
}
