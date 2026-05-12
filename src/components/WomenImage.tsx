'use client'

import { useEffect, useRef } from 'react'

export function WomenImage() {
  const sectionRef = useRef<HTMLElement>(null)
  const innerRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const inner = innerRef.current
    if (!section || !inner) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId = 0
    const update = () => {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = (vh - rect.top) / (vh + rect.height)
      const clamped = Math.max(0, Math.min(1, progress))
      // Strong ±40% drift as the section travels through the viewport
      const translate = (clamped - 0.5) * 40
      inner.style.transform = `translate3d(0, ${translate}%, 0)`
    }

    const onScroll = () => {
      cancelAnimationFrame(rafId)
      rafId = requestAnimationFrame(update)
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      cancelAnimationFrame(rafId)
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
    }
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden w-full"
      style={{ height: 'clamp(560px, 85vh, 820px)' }}
    >
      <div
        ref={innerRef}
        className="absolute"
        style={{
          left: 0,
          right: 0,
          top: '-40%',
          bottom: '-40%',
          willChange: 'transform',
        }}
      >
        <img
          src="/figma/women-divider.png"
          alt="Women in a shared moment of healing"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{ background: 'rgba(56,10,6,0.32)' }}
        />
      </div>
    </section>
  )
}
