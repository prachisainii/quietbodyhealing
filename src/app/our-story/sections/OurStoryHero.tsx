export function OurStoryHero() {
  return (
    <section
      className="overflow-hidden flex flex-col"
      style={{
        backgroundColor: '#fffcfb',
        minHeight: '100svh',
        paddingTop: 'clamp(68px, 8vw, 84px)',
      }}
    >
      <div
        className="container-site flex flex-col lg:flex-row items-end justify-between gap-12 flex-1"
        style={{ paddingTop: 'clamp(40px, 6vw, 80px)', paddingBottom: 'clamp(40px, 6vw, 80px)' }}
      >
        <div className="flex-1 min-w-0">
          <p
            className="reveal-on-scroll font-sans mb-6"
            style={{
              fontSize: '13px',
              color: '#c16b62',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
            }}
          >
            Our story
          </p>
          <h1
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(40px, 6.5vw, 80px)',
              lineHeight: 1.1,
              letterSpacing: '-0.02em',
              color: '#1a1a1a',
            }}
          >
            <span className="reveal-line-wrap" data-delay="0">
              <span className="reveal-line">We didn&rsquo;t find</span>
            </span>
            <span className="reveal-line-wrap" data-delay="1">
              <span className="reveal-line">
                <em
                  style={{
                    fontFamily: "'Hermitage', Georgia, serif",
                    fontStyle: 'oblique',
                    color: '#c16b62',
                  }}
                >
                  healing
                </em>{' '}
                in a clinic.
              </span>
            </span>
            <span className="reveal-line-wrap" data-delay="2">
              <span className="reveal-line">We found it within.</span>
            </span>
          </h1>
        </div>

        <div
          className="reveal-on-scroll flex flex-col gap-10 items-start lg:items-end shrink-0"
          style={{ maxWidth: '380px', transitionDelay: '600ms' }}
        >
          <p
            className="font-sans text-left lg:text-right"
            style={{ fontSize: 'clamp(15px, 1.2vw, 18px)', color: '#1a1a1a', lineHeight: 1.6 }}
          >
            QuietBodyHealing is built from the experience of living inside a body that needed something more than a diagnosis.
          </p>

          {/* "Know Our Story" rotating wheel with downward arrow */}
          <a
            href="#our-story-foundation"
            aria-label="Scroll to read our story"
            className="relative group block"
            style={{
              width: 'clamp(160px, 14vw, 200px)',
              height: 'clamp(160px, 14vw, 200px)',
            }}
          >
            {/* Rotating text (clockwise) */}
            <svg
              viewBox="0 0 200 200"
              className="circular-spin absolute inset-0 w-full h-full"
              preserveAspectRatio="xMidYMid meet"
              aria-hidden="true"
            >
              <defs>
                <path
                  id="storyHeroCirclePath"
                  d="M 100,100 m -80,0 a 80,80 0 1,1 160,0 a 80,80 0 1,1 -160,0"
                />
              </defs>
              <text
                fill="#1a1a1a"
                style={{
                  fontFamily: "'Ogg', Georgia, serif",
                  fontSize: '14px',
                  fontWeight: 300,
                  letterSpacing: '2.4px',
                  textTransform: 'uppercase',
                }}
              >
                <textPath href="#storyHeroCirclePath" startOffset="0">
                  Know our story  ·  Know our story  ·  Know our story  ·
                </textPath>
              </text>
            </svg>

            {/* Center down arrow */}
            <span
              className="absolute top-1/2 left-1/2 flex items-center justify-center transition-transform duration-500 group-hover:translate-y-1"
              style={{
                width: '64px',
                height: '64px',
                transform: 'translate(-50%, -50%)',
                borderRadius: '50%',
                backgroundColor: '#c16b62',
              }}
              aria-hidden="true"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#ffffff" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round">
                <path d="M12 5v14" />
                <path d="M19 12l-7 7-7-7" />
              </svg>
            </span>
          </a>
        </div>
      </div>
    </section>
  )
}
