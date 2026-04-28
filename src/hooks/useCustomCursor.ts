import { useEffect, useRef } from 'react'
import { gsap } from '../lib/gsap'
import { useReducedMotion } from './useReducedMotion'

export function useCustomCursor() {
  const reduced = useReducedMotion()
  const cursorRef = useRef<HTMLDivElement | null>(null)
  const mouseRef = useRef({ x: 0, y: 0 })
  const rafRef = useRef<number>(0)
  const idleRef = useRef<ReturnType<typeof setTimeout> | null>(null)
  const isTouch = useRef(
    typeof window !== 'undefined' &&
      !window.matchMedia('(hover: hover) and (pointer: fine)').matches
  )

  useEffect(() => {
    if (reduced || isTouch.current) return
    const cursor = document.createElement('div')
    cursor.className =
      'fixed top-0 left-0 pointer-events-none z-[100] will-change-transform mix-blend-difference'
    cursor.innerHTML = `
      <div class="w-4 h-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white"></div>
    `
    document.body.appendChild(cursor)
    cursorRef.current = cursor

    const ring = cursor.firstElementChild as HTMLElement
    const quickX = gsap.quickTo(cursor, 'x', { duration: 0.15, ease: 'power2.out' })
    const quickY = gsap.quickTo(cursor, 'y', { duration: 0.15, ease: 'power2.out' })

    const startRAF = () => {
      if (rafRef.current) return
      const tick = () => {
        quickX(mouseRef.current.x)
        quickY(mouseRef.current.y)
        rafRef.current = requestAnimationFrame(tick)
      }
      rafRef.current = requestAnimationFrame(tick)
    }

    const stopRAF = () => {
      if (rafRef.current) {
        cancelAnimationFrame(rafRef.current)
        rafRef.current = 0
      }
    }

    const onMouseMove = (e: MouseEvent) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
      if (!rafRef.current) startRAF()
      if (idleRef.current) clearTimeout(idleRef.current)
      idleRef.current = setTimeout(stopRAF, 200)
    }

    const onMouseEnterLink = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-cursor="link"], a, button, [role="button"]')) {
        gsap.to(ring, { scale: 1.8, duration: 0.3, ease: 'power2.out' })
      }
    }

    const onMouseLeaveLink = (e: MouseEvent) => {
      const target = e.target as HTMLElement
      if (target.closest('[data-cursor="link"], a, button, [role="button"]')) {
        gsap.to(ring, { scale: 1, duration: 0.3, ease: 'power2.out' })
      }
    }

    document.addEventListener('mousemove', onMouseMove)
    document.addEventListener('mouseover', onMouseEnterLink)
    document.addEventListener('mouseout', onMouseLeaveLink)
    document.documentElement.style.cursor = 'none'

    startRAF()

    return () => {
      stopRAF()
      document.removeEventListener('mousemove', onMouseMove)
      document.removeEventListener('mouseover', onMouseEnterLink)
      document.removeEventListener('mouseout', onMouseLeaveLink)
      document.documentElement.style.cursor = ''
      if (cursor.parentNode) cursor.parentNode.removeChild(cursor)
      if (idleRef.current) clearTimeout(idleRef.current)
    }
  }, [reduced])
}
