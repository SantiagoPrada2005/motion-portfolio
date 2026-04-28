import { useRef, useCallback, useEffect } from 'react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from './useReducedMotion'

export function useMagnetic(strength = 0.3) {
  const ref = useRef<HTMLElement>(null)
  const quickX = useRef<((v: number) => void) | null>(null)
  const quickY = useRef<((v: number) => void) | null>(null)
  const reduced = useReducedMotion()
  const isTouch = useRef(
    typeof window !== 'undefined' &&
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  )

  useEffect(() => {
    if (reduced || !ref.current) return
    quickX.current = gsap.quickTo(ref.current, 'x', {
      duration: 0.6,
      ease: 'power3.out',
    })
    quickY.current = gsap.quickTo(ref.current, 'y', {
      duration: 0.6,
      ease: 'power3.out',
    })
    return () => {
      quickX.current = null
      quickY.current = null
      if (ref.current) {
        gsap.set(ref.current, { x: 0, y: 0 })
      }
    }
  }, [reduced])

  const onMouseMove = useCallback(
    (e: React.MouseEvent) => {
      if (reduced || isTouch.current || !ref.current || !quickX.current || !quickY.current) return
      const rect = ref.current.getBoundingClientRect()
      const centerX = rect.left + rect.width / 2
      const centerY = rect.top + rect.height / 2
      quickX.current((e.clientX - centerX) * strength)
      quickY.current((e.clientY - centerY) * strength)
    },
    [reduced, strength]
  )

  const onMouseLeave = useCallback(() => {
    if (reduced || isTouch.current) return
    quickX.current?.(0)
    quickY.current?.(0)
  }, [reduced])

  return {
    magneticRef: ref,
    handlers: { onMouseMove, onMouseLeave } as const,
  }
}
