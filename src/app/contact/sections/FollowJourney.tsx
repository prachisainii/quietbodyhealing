export function FollowJourney() {
  return (
    <section
      className="relative"
      style={{
        backgroundColor: '#fff0ee',
        // More breathing room above so the wheel doesn't crowd the previous section
        paddingTop: 'clamp(120px, 18vw, 220px)',
        paddingBottom: 'clamp(72px, 11vw, 120px)',
        paddingLeft: 'clamp(24px, 6vw, 80px)',
        paddingRight: 'clamp(24px, 6vw, 80px)',
        overflow: 'visible',
      }}
    >
      <div className="container-site flex flex-col items-center gap-5 text-center">
        {/* Wheel + two images stacked block */}
        <div className="relative w-full max-w-2xl">
          {/* Rotating wheel — top center, half above images */}
          <div
            className="absolute left-1/2 top-0 z-10 pointer-events-none"
            style={{
              width: 'clamp(220px, 24vw, 300px)',
              aspectRatio: '1 / 1',
              transform: 'translate(-50%, -50%)',
            }}
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 300 300"
              className="w-full h-full"
              preserveAspectRatio="xMidYMid meet"
            >
              {/* Visible inner circle outline */}
              <circle
                cx="150"
                cy="150"
                r="64"
                fill="none"
                stroke="#1a1a1a"
                strokeWidth="1"
              />
              {/* Rotating text wraps a larger outer path */}
              <g className="circular-spin-slow" style={{ transformOrigin: '150px 150px' }}>
                <defs>
                  <path
                    id="instaCirclePath"
                    d="M 150,150 m -118,0 a 118,118 0 1,1 236,0 a 118,118 0 1,1 -236,0"
                  />
                </defs>
                <text
                  fill="#1a1a1a"
                  style={{
                    fontFamily: "'Ogg', Georgia, serif",
                    fontSize: '18px',
                    fontWeight: 300,
                  }}
                >
                  {/* textLength forces the text to span exactly the path's
                      circumference (2π × 118 ≈ 741) so the word ring closes
                      with no gap. lengthAdjust="spacing" only stretches the
                      whitespace, keeping glyph shapes pristine. */}
                  <textPath
                    href="#instaCirclePath"
                    startOffset="0"
                    textLength="741"
                    lengthAdjust="spacing"
                  >
                    Emotional Wellness  ·  Diet and Nutrition  ·  Yoga and Meditation  ·  Hormonal Healing  ·
                  </textPath>
                </text>
              </g>
            </svg>
          </div>

          {/* Two-image row — smaller so the heading below is visible alongside */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-5 w-full max-w-xl mx-auto">
            <div className="reveal-image" style={{ aspectRatio: '4/5' }}>
              <img
                src="/figma/contact-insta-1.png"
                alt="An Instagram glimpse — daily wisdom on hormonal healing"
                className="w-full h-full object-cover"
              />
            </div>
            <div
              className="reveal-image-right mt-0 md:mt-10"
              style={{ aspectRatio: '4/5', transitionDelay: '160ms' }}
            >
              <img
                src="/figma/contact-insta-2.png"
                alt="An Instagram glimpse — community of women on the path"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        <div className="mt-6">
          <p
            className="reveal-on-scroll font-sans mb-3"
            style={{
              fontSize: '13px',
              color: '#c16b62',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
            }}
          >
            Our community
          </p>
          <span className="reveal-line-wrap" data-delay="0">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: 'clamp(36px, 5vw, 64px)',
                lineHeight: 1.05,
                letterSpacing: '-0.02em',
                color: '#1a1a1a',
              }}
            >
              Follow
            </h2>
          </span>
          <span className="reveal-line-wrap" data-delay="1">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(36px, 5vw, 64px)',
                lineHeight: 1.05,
                color: '#c16b62',
              }}
            >
              our journey.
            </h2>
          </span>
        </div>

        <p
          className="reveal-on-scroll font-sans"
          style={{ fontSize: '16px', color: '#6b5a54', maxWidth: '520px', lineHeight: 1.65 }}
        >
          Daily wisdom on PCOS, chakra healing, emotional wellness, and the journey of healing hormonal conditions at the root. Warm, honest, deeply supportive.
        </p>

        <a
          href="https://instagram.com/quietbodyhealing"
          target="_blank"
          rel="noopener noreferrer"
          className="btn-primary reveal-on-scroll"
          style={{ transitionDelay: '120ms' }}
        >
          Visit Instagram
          <span className="btn-arrow">→</span>
        </a>
      </div>
    </section>
  )
}
