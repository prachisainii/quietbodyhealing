'use client'

import { useEffect } from 'react'

/**
 * Smooth scroll with Lenis on desktop, wired into GSAP ScrollTrigger so
 * pinned sections + scroll-tied animations still fire correctly. Falls
 * back to native scroll on touch / reduced motion.
 */
export function SmoothScroll({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    if (typeof window === 'undefined') return
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const isCoarse = window.matchMedia('(pointer: coarse)').matches
    if (prefersReduced || isCoarse) return

    let cleanup: (() => void) | undefined

    const init = async () => {
      const [{ default: Lenis }, { gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ])
      gsap.registerPlugin(ScrollTrigger)

      const lenis = new Lenis({
        duration: 1.1,
        easing: (t: number) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        wheelMultiplier: 1,
      })

      // Wire Lenis into GSAP ticker so smoothed scroll values reach
      // ScrollTrigger.update — required for pinned sections to work.
      lenis.on('scroll', ScrollTrigger.update)
      const onTick = (time: number) => {
        lenis.raf(time * 1000)
      }
      gsap.ticker.add(onTick)
      gsap.ticker.lagSmoothing(0)

      // Refresh once layout has settled so triggers have correct measurements
      const refresh = () => ScrollTrigger.refresh()
      const t1 = window.setTimeout(refresh, 300)
      const t2 = window.setTimeout(refresh, 1200)
      window.addEventListener('load', refresh)

      cleanup = () => {
        window.clearTimeout(t1)
        window.clearTimeout(t2)
        window.removeEventListener('load', refresh)
        gsap.ticker.remove(onTick)
        lenis.destroy()
      }
    }

    init()
    return () => cleanup?.()
  }, [])

  return <>{children}</>
}
