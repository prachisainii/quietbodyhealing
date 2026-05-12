import Link from 'next/link'

export function StoryCTA() {
  return (
    <section
      className="relative overflow-hidden flex items-center justify-center"
      style={{
        padding: 'clamp(56px, 9vw, 96px) clamp(24px, 6vw, 80px)',
        minHeight: 'clamp(360px, 48vh, 480px)',
      }}
    >
      <div className="absolute inset-0">
        <img src="/figma/story-cta-bg.png" alt="" aria-hidden="true" className="absolute inset-0 w-full h-full object-cover" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to bottom, rgba(56,10,6,0.5) 0%, rgba(56,10,6,0.6) 50%, rgba(56,10,6,0.75) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col items-center gap-5 text-center max-w-2xl">
        <p
          className="reveal-on-scroll font-sans"
          style={{
            fontSize: '13px',
            color: 'rgba(255,255,255,0.7)',
            letterSpacing: '0.26em',
            textTransform: 'uppercase',
          }}
        >
          Begin gently
        </p>

        <div>
          <span className="reveal-line-wrap" data-delay="0">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: 'clamp(28px, 4.2vw, 54px)',
                lineHeight: 1.08,
                letterSpacing: '-0.02em',
                color: '#ffffff',
              }}
            >
              Every journey begins
            </h2>
          </span>
          <span className="reveal-line-wrap" data-delay="1">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(28px, 4.2vw, 54px)',
                lineHeight: 1.08,
                color: '#ffffff',
              }}
            >
              with one quiet step.
            </h2>
          </span>
        </div>

        <Link href="/contact" className="btn-ghost reveal-on-scroll" style={{ transitionDelay: '120ms' }}>
          Book a Call · ₹199
          <span className="btn-arrow">→</span>
        </Link>
      </div>
    </section>
  )
}
