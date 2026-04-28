import { useRef } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'
import { useLenis } from 'lenis/react'
import { ArrowUp } from '@phosphor-icons/react'

export default function BackToTop() {
  const btnRef = useRef<HTMLButtonElement>(null)
  const reduced = useReducedMotion()
  const lenis = useLenis()

  useGSAP(
    () => {
      if (reduced) {
        gsap.set(btnRef.current, { opacity: 1, y: 0 })
        return
      }

      gsap.set(btnRef.current, { opacity: 0, y: 20 })

      const showTween = gsap.to(btnRef.current, {
        opacity: 1,
        y: 0,
        duration: 0.4,
        ease: 'power3.out',
        paused: true,
      })

      const hideTween = gsap.to(btnRef.current, {
        opacity: 0,
        y: 20,
        duration: 0.3,
        ease: 'power3.out',
        paused: true,
      })

      gsap.to(btnRef.current, {
        scrollTrigger: {
          trigger: document.body,
          start: 'top -100%',
          onEnter: () => {
            hideTween.pause(0)
            showTween.restart()
          },
          onLeaveBack: () => {
            showTween.pause(0)
            hideTween.restart()
          },
        },
      })
    },
    { scope: btnRef, dependencies: [reduced], revertOnUpdate: true }
  )

  const handleClick = () => {
    if (lenis) {
      lenis.scrollTo(0, { duration: reduced ? 0 : 1.2 })
    } else {
      window.scrollTo({ top: 0, behavior: reduced ? 'instant' : 'smooth' })
    }
  }

  return (
    <button
      ref={btnRef}
      onClick={handleClick}
      aria-label="Back to top"
      className="fixed bottom-8 right-8 z-50 w-12 h-12 rounded-full backdrop-blur-md bg-white/80 dark:bg-espresso/80 ring-1 ring-warm-border/30 shadow-lg flex items-center justify-center transition-colors duration-300 hover:bg-white dark:hover:bg-espresso focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-warm-gold"
    >
      <ArrowUp className="w-5 h-5 text-espresso dark:text-warm-cream" weight="light" />
    </button>
  )
}
