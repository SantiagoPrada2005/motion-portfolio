import { useRef, useEffect, type ReactNode } from 'react'
import { gsap } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface PageTransitionProps {
  children: ReactNode
}

export default function PageTransition({ children }: PageTransitionProps) {
  const wrapperRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) return

    const wrapper = wrapperRef.current
    if (!wrapper) return

    // Fade in + slide up on mount
    gsap.fromTo(
      wrapper,
      { opacity: 0, y: 20 },
      { opacity: 1, y: 0, duration: 0.6, ease: 'power3.out' }
    )

    // Scroll to top on route change
    window.scrollTo(0, 0)
  }, [children, reduced])

  return (
    <div ref={wrapperRef}>
      {children}
    </div>
  )
}
