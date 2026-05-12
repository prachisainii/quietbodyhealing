export function ContactHero() {
  return (
    <section
      className="relative overflow-hidden flex flex-col"
      style={{
        minHeight: '100svh',
        paddingTop: 'clamp(68px, 8vw, 84px)',
      }}
    >
      <div className="absolute inset-0">
        <img
          src="/figma/contact-hero-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              'linear-gradient(to top, rgba(0,0,0,0.55) 0%, rgba(0,0,0,0.25) 50%, rgba(0,0,0,0.45) 100%)',
          }}
        />
      </div>

      <div className="relative z-10 flex flex-col flex-1 px-6 md:px-12 lg:px-20 pb-12 md:pb-16 justify-end">
        {/* Subtitle — single paragraph with a soft line break, matching the
            rhythm of the Hero / Our Story subtitles elsewhere on the site. */}
        <p
          className="reveal-on-scroll font-sans mb-8 md:mb-10"
          style={{
            fontSize: 'clamp(16px, 1.4vw, 20px)',
            color: '#fffcfb',
            lineHeight: 1.55,
            maxWidth: '520px',
            transitionDelay: '120ms',
          }}
        >
          You don&rsquo;t have to wait for the right time.
          <br />
          You can begin, gently, here.
        </p>

        <h1
          style={{
            fontFamily: "'Ogg', Georgia, serif",
            fontWeight: 300,
            fontSize: 'clamp(40px, 7vw, 88px)',
            lineHeight: 1.18,
            color: '#ffffff',
            letterSpacing: '-0.02em',
          }}
        >
          <span className="reveal-line-wrap" data-delay="0">
            <span className="reveal-line">Every healing begins</span>
          </span>
          <span className="reveal-line-wrap" data-delay="1" style={{ marginTop: '0.2em', display: 'block' }}>
            <span
              className="reveal-line"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
              }}
            >
              with one quiet conversation.
            </span>
          </span>
        </h1>
      </div>
    </section>
  )
}
