'use client'

import Link from 'next/link'

export function Hero() {
  return (
    <section className="relative w-full overflow-hidden flex flex-col" style={{ minHeight: '100svh' }}>
      <img
        src="/figma/hero-bg.png"
        alt=""
        className="absolute inset-0 w-full h-full object-cover"
        aria-hidden="true"
      />
      <video
        className="absolute inset-0 w-full h-full object-cover"
        autoPlay muted loop playsInline preload="auto"
        aria-hidden="true"
      >
        <source src="/video/hero.mp4" type="video/mp4" />
      </video>
      <div
        className="absolute inset-0"
        style={{
          background:
            'linear-gradient(to top, rgba(26,10,6,0.78) 0%, rgba(26,10,6,0.32) 45%, rgba(26,10,6,0.5) 100%)',
        }}
      />

      <div className="relative z-10 flex flex-col flex-1 px-6 md:px-12 lg:px-20 pt-6">
        <div style={{ height: 'clamp(68px, 8vw, 84px)' }} />

        {/* Top right text block — positioned a bit lower than the navbar */}
        <div className="hidden md:flex justify-end" style={{ marginTop: 'clamp(80px, 12vh, 140px)' }}>
          <div
            className="reveal-on-scroll is-visible flex flex-col items-end gap-6"
            style={{ maxWidth: '380px', transitionDelay: '0.6s' }}
          >
            <p
              className="font-sans text-white text-right"
              style={{ fontSize: 'clamp(15px, 1.2vw, 18px)', lineHeight: 1.55, letterSpacing: '0.005em' }}
            >
              Your body has been carrying pain that was never given a voice. We help it finally speak.
            </p>
            <Link href="/contact" className="btn-ghost">
              Book a Call · ₹199
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>

        {/* Flexible spacer pushes headline to bottom */}
        <div className="flex-1" />

        {/* Bottom headline — aligned to bottom */}
        <div className="pb-10 md:pb-14">
          <span className="reveal-line-wrap is-visible" data-delay="0">
            <h1
              className="reveal-line text-white"
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontSize: 'clamp(48px, 9vw, 120px)',
                fontWeight: 300,
                lineHeight: 1.05,
                letterSpacing: '-0.015em',
              }}
            >
              Your body is
            </h1>
          </span>
          <span className="reveal-line-wrap is-visible" data-delay="1">
            <h1
              className="reveal-line"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(72px, 13vw, 175px)',
                color: '#c16b62',
                lineHeight: 1.0,
                letterSpacing: '-0.01em',
              }}
            >
              NOT BROKEN.
            </h1>
          </span>
        </div>

        {/* Mobile sub-CTA */}
        <div className="md:hidden pb-10">
          <Link href="/contact" className="btn-ghost is-visible reveal-on-scroll" style={{ transitionDelay: '0.8s' }}>
            Book a Call · ₹199
            <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>
    </section>
  )
}
