import Link from 'next/link'

export function Conditions() {
  return (
    <section
      style={{
        backgroundColor: '#fff0ee',
        padding: 'clamp(64px, 10vw, 112px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        {/* Eyebrow + headline */}
        <div className="text-center mb-10 md:mb-14 max-w-4xl mx-auto">
          <p
            className="reveal-on-scroll font-sans mb-4"
            style={{
              fontSize: '13px',
              color: '#c16b62',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
            }}
          >
            Conditions we work with
          </p>
          <span className="reveal-line-wrap" data-delay="0">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: 'clamp(28px, 3.6vw, 44px)',
                lineHeight: 1.25,
                letterSpacing: '-0.012em',
                color: '#1a1a1a',
              }}
            >
              We work with women navigating
            </h2>
          </span>
          <span className="reveal-line-wrap" data-delay="1">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(32px, 4.5vw, 56px)',
                color: '#c16b62',
                lineHeight: 1.25,
                marginTop: '2px',
                whiteSpace: 'nowrap',
              }}
            >
              hormonal conditions.
            </h2>
          </span>
        </div>

        {/* 3-column: PCOS (top-aligned) | Image + wheel overlay | Endometriosis (bottom-aligned) */}
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(360px,_440px)_1fr] gap-12 lg:gap-12 mb-12 md:mb-14">
          {/* LEFT — PCOS, top-aligned */}
          <div className="reveal-on-scroll self-start" style={{ maxWidth: '320px' }}>
            <h3
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: 'clamp(28px, 3vw, 38px)',
                color: '#1a1a1a',
                lineHeight: 1.2,
                letterSpacing: '-0.012em',
                marginBottom: '14px',
              }}
            >
              PCOS
            </h3>
            <p
              className="font-sans"
              style={{ fontSize: '15px', lineHeight: 1.7, color: '#1a1a1a' }}
            >
              Polycystic Ovary Syndrome is deeply connected to the energy centre of creativity, emotion, and feminine power.
              <br />
              <br />
              We address the emotional roots alongside practical yoga, diet, and mindful living protocols.
            </p>
          </div>

          {/* CENTER — outer positioned wrapper (not clipped), so the wheel can
              extend beyond the image's left edge. Image lives in its own
              reveal-image-down container which IS clipped for the curtain reveal. */}
          <div
            className="mx-auto w-full relative"
            style={{ maxWidth: '420px', aspectRatio: '5/6' }}
          >
            <div className="reveal-image-down absolute inset-0">
              <img
                src="/figma/conditions-center.png"
                alt="A woman in a moment of quiet healing"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Wheel — overlaps the bottom-left of the image */}
            <div
              className="absolute z-10 pointer-events-none"
              style={{
                top: '72%',
                left: '0',
                transform: 'translate(-50%, -50%)',
                width: 'clamp(180px, 22vw, 240px)',
                aspectRatio: '1 / 1',
              }}
              aria-hidden="true"
            >
              <svg
                viewBox="0 0 240 240"
                className="w-full h-full"
                preserveAspectRatio="xMidYMid meet"
                style={{ overflow: 'visible' }}
              >
                {/* Visible inner circle outline */}
                <circle
                  cx="120"
                  cy="120"
                  r="50"
                  fill="none"
                  stroke="#1a1a1a"
                  strokeWidth="1"
                />
                {/* Rotating text — only the <g> rotates, not the circle */}
                <g
                  className="circular-spin-slow"
                  style={{ transformOrigin: '120px 120px' }}
                >
                  <defs>
                    <path
                      id="condCirclePath"
                      d="M 120,120 m -94,0 a 94,94 0 1,1 188,0 a 94,94 0 1,1 -188,0"
                    />
                  </defs>
                  <text
                    fill="#1a1a1a"
                    style={{
                      fontFamily: "'Ogg', Georgia, serif",
                      fontSize: '16px',
                      fontWeight: 300,
                    }}
                  >
                    {/* textLength matches the circle circumference (2π × 94 ≈ 591)
                        so the word ring closes seamlessly. */}
                    <textPath
                      href="#condCirclePath"
                      startOffset="0"
                      textLength="591"
                      lengthAdjust="spacing"
                    >
                      Hormonal Healing  ·  Mindful Living  ·  Emotional Wellness  ·
                    </textPath>
                  </text>
                </g>
              </svg>
            </div>
          </div>

          {/* RIGHT — Endometriosis, bottom-aligned */}
          <div
            className="reveal-on-scroll lg:justify-self-end self-end"
            style={{ maxWidth: '320px', transitionDelay: '120ms' }}
          >
            <h3
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: 'clamp(28px, 3vw, 38px)',
                color: '#1a1a1a',
                lineHeight: 1.2,
                letterSpacing: '-0.012em',
                marginBottom: '14px',
              }}
            >
              Endometriosis
            </h3>
            <p
              className="font-sans"
              style={{ fontSize: '15px', lineHeight: 1.7, color: '#1a1a1a' }}
            >
              Endometriosis often manifests in women who have long held grief and emotional pain.
              <br />
              <br />
              The tissues that should release each month instead grow where they don&rsquo;t belong.
            </p>
          </div>
        </div>

        {/* Thyroid — centered below */}
        <div className="reveal-on-scroll mx-auto text-center mb-6 md:mb-7" style={{ maxWidth: '460px' }}>
          <h3
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(28px, 3vw, 38px)',
              color: '#1a1a1a',
              lineHeight: 1.2,
              letterSpacing: '-0.012em',
              marginBottom: '14px',
            }}
          >
            Thyroid
          </h3>
          <p
            className="font-sans"
            style={{ fontSize: '15px', lineHeight: 1.7, color: '#1a1a1a' }}
          >
            Hyperthyroidism frequently develops in women who have spent years silencing their needs, swallowing their words, or living out of alignment with their deepest truth. Healing the voice heals the gland.
          </p>
        </div>

        <div className="reveal-on-scroll flex flex-col items-center gap-3">
          <Link href="/contact" className="btn-primary">
            Book a Call · ₹199
            <span className="btn-arrow">→</span>
          </Link>
          <p className="font-sans" style={{ fontSize: '13px', color: '#6b5a54', marginTop: '4px' }}>
            A 30-minute call. Just listening, no pressure.
          </p>
        </div>
      </div>
    </section>
  )
}
