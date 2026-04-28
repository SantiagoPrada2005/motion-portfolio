import { useRef, useEffect } from 'react'
import { useLenis } from 'lenis/react'
import { gsap } from '../../lib/gsap'

export default function ScrollProgress() {
  const barRef = useRef<HTMLDivElement>(null)
  const quickToRef = useRef<{ x: (v: number) => void } | null>(null)

  const lenis = useLenis()

  useEffect(() => {
    if (!barRef.current) return
    quickToRef.current = {
      x: gsap.quickTo(barRef.current, 'scaleX', {
        duration: 0.3,
        ease: 'power2.out',
      }),
    }
  }, [])

  useEffect(() => {
    if (!lenis || !quickToRef.current) return
    const update = () => {
      const progress = lenis.limit > 0 ? lenis.scroll / lenis.limit : 0
      quickToRef.current?.x(progress)
    }
    lenis.on('scroll', update)
    return () => { lenis.off('scroll', update) }
  }, [lenis])

  return (
    <div
      ref={barRef}
      className="fixed top-0 left-0 right-0 h-[2px] bg-warm-gold origin-left z-[60] pointer-events-none shadow-[0_0_6px_rgba(161,98,7,0.4)] will-change-transform"
      style={{ transform: 'scaleX(0)' }}
      aria-hidden="true"
    />
  )
}
