'use client'

import { useEffect, useRef } from 'react'

export function CTASection() {
  const sectionRef = useRef<HTMLElement>(null)
  const bgRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const section = sectionRef.current
    const bg = bgRef.current
    if (!section || !bg) return

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (prefersReduced) return

    let rafId = 0
    const update = () => {
      const rect = section.getBoundingClientRect()
      const vh = window.innerHeight
      const progress = (vh - rect.top) / (vh + rect.height)
      const clamped = Math.max(0, Math.min(1, progress))
      const translate = (clamped - 0.5) * 30
      bg.style.transform = `translate3d(0, ${translate}%, 0)`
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
      className="relative overflow-hidden flex items-center justify-center"
      style={{
        padding: 'clamp(100px, 14vw, 160px) clamp(24px, 6vw, 80px)',
        minHeight: 'clamp(520px, 70vh, 720px)',
      }}
    >
      <div
        ref={bgRef}
        className="absolute"
        style={{
          left: 0,
          right: 0,
          top: '-30%',
          bottom: '-30%',
          willChange: 'transform',
        }}
      >
        <img
          src="/figma/cta-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(56,10,6,0.55) 0%, rgba(56,10,6,0.6) 50%, rgba(56,10,6,0.7) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-8 text-center max-w-3xl">
        <p
          className="reveal-on-scroll font-sans"
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.65)',
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
          }}
        >
          A free gift from us
        </p>

        <span className="reveal-line-wrap" data-delay="0">
          <h2
            className="reveal-line"
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(32px, 5vw, 72px)',
              lineHeight: 1.1,
              color: '#ffffff',
              letterSpacing: '-0.02em',
              whiteSpace: 'nowrap',
            }}
          >
            One Honest{' '}
            <em
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
              }}
            >
              Gift.
            </em>
          </h2>
        </span>

        <p
          className="reveal-on-scroll font-sans"
          style={{
            fontSize: 'clamp(15px, 1.2vw, 17px)',
            lineHeight: 1.7,
            color: 'rgba(255,255,255,0.78)',
            maxWidth: '480px',
          }}
        >
          7 healing prompts and 3 art-therapy exercises — free. Designed for women navigating PCOS, endo, and hormonal conditions.
        </p>

        <a
          href="#contact"
          className="btn-ghost reveal-on-scroll"
          style={{ transitionDelay: '120ms' }}
        >
          Download Free Guide
          <span className="btn-arrow">→</span>
        </a>
      </div>
    </section>
  )
}
