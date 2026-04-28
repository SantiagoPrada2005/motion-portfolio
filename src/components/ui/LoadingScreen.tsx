import { useRef, useState, useEffect } from 'react'
import { gsap, useGSAP } from '../../lib/gsap'
import { useReducedMotion } from '../../hooks/useReducedMotion'

interface LoadingScreenProps {
  onComplete: () => void
}

export default function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [phase, setPhase] = useState<'loading' | 'revealing' | 'done'>('loading')
  const overlayRef = useRef<HTMLDivElement>(null)
  const reduced = useReducedMotion()

  useEffect(() => {
    if (reduced) {
      setPhase('done')
      onComplete()
      return
    }

    const minimum = new Promise<void>((resolve) => setTimeout(resolve, 1500))
    const loaded = new Promise<void>((resolve) => {
      if (document.readyState === 'complete') resolve()
      else window.addEventListener('load', () => resolve(), { once: true })
    })

    Promise.all([minimum, loaded]).then(() => {
      setPhase('revealing')
    })
  }, [reduced, onComplete])

  useGSAP(
    () => {
      if (reduced || phase !== 'revealing') return

      gsap.to('.loading-content', {
        scale: 0.95,
        opacity: 0,
        duration: 0.4,
        ease: 'power2.in',
      })

      gsap.to(overlayRef.current, {
        y: '-100%',
        duration: 1,
        ease: 'expo.inOut',
        delay: 0.2,
        onComplete: () => setPhase('done'),
      })
    },
    { scope: overlayRef, dependencies: [phase, reduced], revertOnUpdate: true }
  )

  useEffect(() => {
    if (phase === 'done') {
      onComplete()
    }
  }, [phase, onComplete])

  if (phase === 'done') return null

  return (
    <div
      ref={overlayRef}
      className="fixed inset-0 z-[200] flex flex-col items-center justify-center bg-espresso"
    >
      <div className="loading-content text-center">
        <span className="font-serif text-3xl md:text-4xl font-bold text-warm-cream tracking-wide">
          ATELIER
        </span>
        <p className="font-sans text-warm-cream/40 text-xs uppercase tracking-[0.3em] mt-4">
          {new Date().getFullYear()}
        </p>
      </div>
    </div>
  )
}
