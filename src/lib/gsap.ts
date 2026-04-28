import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(useGSAP, ScrollTrigger)

let refreshTimer: ReturnType<typeof setTimeout>
function debouncedRefresh() {
  clearTimeout(refreshTimer)
  refreshTimer = setTimeout(() => ScrollTrigger.refresh(), 100)
}

if (typeof window !== 'undefined') {
  window.addEventListener('resize', debouncedRefresh)
}

export { gsap, useGSAP, ScrollTrigger }
export { debouncedRefresh }
