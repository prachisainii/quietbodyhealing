'use client'

import { useCallback } from 'react'

export function Consciousness() {
  const scrollToForm = useCallback((e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault()
    const el = document.getElementById('contact')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }, [])

  return (
    <section
      className="overflow-hidden"
      style={{
        backgroundColor: '#fffcfb',
        padding: 'clamp(80px, 14vw, 160px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[400px_1fr] gap-16 lg:gap-32 items-start">
          {/* LEFT */}
          <div className="flex flex-col gap-10 md:gap-14 order-1 lg:order-1 max-w-full">
            <div>
              <p
                className="reveal-on-scroll font-sans mb-5"
                style={{
                  fontSize: '13px',
                  color: '#c16b62',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                }}
              >
                Our philosophy
              </p>
              <span className="reveal-line-wrap" data-delay="0">
                <h2
                  className="reveal-line"
                  style={{
                    fontFamily: "'Ogg', Georgia, serif",
                    fontSize: 'clamp(36px, 4.5vw, 50px)',
                    fontWeight: 300,
                    lineHeight: 1.25,
                    letterSpacing: '-0.018em',
                    color: '#1a1a1a',
                  }}
                >
                  Disease begins in
                </h2>
              </span>
              <span className="reveal-line-wrap" data-delay="1">
                <h2
                  className="reveal-line"
                  style={{
                    fontFamily: "'Hermitage', Georgia, serif",
                    fontSize: 'clamp(36px, 4.5vw, 50px)',
                    fontStyle: 'oblique',
                    color: '#c16b62',
                    lineHeight: 1.25,
                  }}
                >
                  consciousness
                </h2>
              </span>
              <span className="reveal-line-wrap" data-delay="2">
                <h2
                  className="reveal-line"
                  style={{
                    fontFamily: "'Ogg', Georgia, serif",
                    fontSize: 'clamp(36px, 4.5vw, 50px)',
                    fontWeight: 300,
                    lineHeight: 1.25,
                    letterSpacing: '-0.018em',
                    color: '#1a1a1a',
                  }}
                >
                  before the body.
                </h2>
              </span>
            </div>

            <div
              className="reveal-image relative w-full"
              style={{
                aspectRatio: '3 / 4',
                maxWidth: '420px',
                overflow: 'hidden',
              }}
            >
              <img
                src="/figma/consciousness-portrait.png"
                alt="A woman holding her own hands at her chest in a self-soothing gesture"
                className="w-full h-full object-cover"
              />
              <div
                className="absolute inset-0"
                style={{ background: 'linear-gradient(to top, rgba(56,10,6,0.55) 0%, transparent 55%)' }}
              />
              <div className="absolute inset-x-0 bottom-0 p-6 md:p-8">
                <p
                  style={{
                    fontFamily: "'Hermitage', Georgia, serif",
                    fontStyle: 'oblique',
                    color: 'white',
                    fontSize: 'clamp(18px, 1.7vw, 24px)',
                    lineHeight: 1.35,
                  }}
                >
                  What was carried in silence, can be healed with care.
                </p>
              </div>
            </div>
          </div>

          {/* RIGHT */}
          <div className="flex flex-col gap-10 order-2 lg:order-2">
            <div className="relative" style={{ minHeight: '420px' }}>
              <div
                className="reveal-image absolute"
                style={{
                  left: 0,
                  bottom: 0,
                  width: 'min(360px, 60%)',
                  aspectRatio: '3/4',
                  zIndex: 1,
                }}
              >
                <img
                  src="/figma/consciousness-bottom.png"
                  alt="A woman in repose, eyes closed, light on skin"
                  className="w-full h-full object-cover"
                />
              </div>
              <div
                className="reveal-image-up absolute"
                style={{
                  right: 0,
                  top: 0,
                  width: 'min(320px, 55%)',
                  aspectRatio: '4/5',
                  zIndex: 2,
                  transitionDelay: '120ms',
                }}
              >
                <img
                  src="/figma/consciousness-top.png"
                  alt="Hands cradling another person's hands in a held moment"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <p
              className="reveal-on-scroll font-sans"
              style={{
                fontSize: 'clamp(16px, 1.25vw, 18px)',
                lineHeight: 1.7,
                color: '#1a1a1a',
                maxWidth: '52ch',
              }}
            >
              Every hormonal imbalance has a story. PCOS, endometriosis, thyroid dysfunction, and body trauma are not random malfunctions — they are the body&rsquo;s eloquent response to years of suppressed emotion, unprocessed grief, and energy that had nowhere to go.
            </p>

            <a
              href="#contact"
              onClick={scrollToForm}
              className="btn-link reveal-on-scroll self-start"
              style={{ transitionDelay: '120ms' }}
            >
              Start your journey
              <span className="btn-arrow">→</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  )
}
