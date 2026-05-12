import Link from 'next/link'

export function Founder() {
  return (
    <section
      className="overflow-hidden relative"
      style={{
        backgroundColor: '#fffcfb',
        padding: 'clamp(96px, 14vw, 180px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        {/* HERO NAME — large editorial signature, centered */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center gap-4">
          <p
            className="reveal-on-scroll font-sans"
            style={{
              fontSize: '13px',
              color: '#c16b62',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
            }}
          >
            About the founder
          </p>

          <span className="reveal-line-wrap" data-delay="0">
            <h2
              className="reveal-line"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(56px, 10vw, 140px)',
                lineHeight: 1.0,
                color: '#c16b62',
                letterSpacing: '-0.015em',
              }}
            >
              Hello, I&rsquo;m Prachi.
            </h2>
          </span>

          {/* Decorative divider with center dot */}
          <div className="reveal-on-scroll flex items-center gap-4 mt-3" style={{ transitionDelay: '180ms' }}>
            <span className="block h-px" style={{ width: '64px', backgroundColor: 'rgba(193,107,98,0.5)' }} />
            <span className="block rounded-full" style={{ width: '6px', height: '6px', backgroundColor: '#c16b62' }} />
            <span className="block h-px" style={{ width: '64px', backgroundColor: 'rgba(193,107,98,0.5)' }} />
          </div>
        </div>

        {/* CONTENT — asymmetric 12-col grid: text 7 / portrait 4 */}
        <div className="grid grid-cols-12 gap-x-8 gap-y-12 items-start">
          {/* LEFT: subhead + body */}
          <div className="col-span-12 md:col-span-7 md:col-start-1 flex flex-col gap-8">
            <h3
              className="reveal-on-scroll"
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: 'clamp(26px, 3.2vw, 40px)',
                lineHeight: 1.2,
                letterSpacing: '-0.018em',
                color: '#1a1a1a',
                maxWidth: '22ch',
              }}
            >
              A woman with PCOS{' '}
              <em
                style={{
                  fontFamily: "'Hermitage', Georgia, serif",
                  fontStyle: 'oblique',
                  color: '#c16b62',
                }}
              >
                who found a different path.
              </em>
            </h3>

            <div
              className="reveal-on-scroll font-sans flex flex-col gap-5"
              style={{ fontSize: '17px', lineHeight: 1.75, color: '#1a1a1a', maxWidth: '54ch', transitionDelay: '120ms' }}
            >
              <p>
                QuietBodyHealing was not built from a textbook. It was built from the experience of being told, for years, that the answer to PCOS was simply to lose weight.
              </p>
              <p>
                The shift came with a question —{' '}
                <em style={{ fontFamily: "'Hermitage', Georgia, serif", color: '#c16b62' }}>
                  what if this isn&rsquo;t just a body problem?
                </em>{' '}
                What if the exhaustion, the unchanging weight, the irregular cycles were the body trying to communicate what hadn&rsquo;t been processed?
              </p>
              <p>
                That question led to a different kind of healing — one that worked with the whole person. Yoga and meditation to restore safety in the body. Nourishment that felt like care. Art therapy to reach what words alone could not. And honest, unhurried conversations that finally connected the emotional story to the physical one.
              </p>
            </div>
          </div>

          {/* RIGHT: portrait card composition */}
          <div
            className="col-span-12 md:col-span-4 md:col-start-9 flex flex-col gap-8 md:pt-6"
          >
            {/* Portrait with a subtle floating index number */}
            <div className="relative">
              <div
                className="reveal-image-down"
                style={{ aspectRatio: '4/5', transitionDelay: '160ms' }}
              >
                <img
                  src="/figma/story-founder.png"
                  alt="Portrait of Prachi, founder of Quiet Body Healing"
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Editorial caption tag */}
              <div
                className="reveal-on-scroll absolute -bottom-4 left-4 px-4 py-2"
                style={{
                  backgroundColor: '#fffcfb',
                  border: '1px solid rgba(193,107,98,0.4)',
                  transitionDelay: '320ms',
                }}
              >
                <p
                  className="font-sans"
                  style={{
                    fontSize: '11px',
                    color: '#c16b62',
                    letterSpacing: '0.24em',
                    textTransform: 'uppercase',
                  }}
                >
                  Founder · Facilitator
                </p>
              </div>
            </div>

            {/* Quote */}
            <blockquote
              className="reveal-on-scroll relative"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(17px, 1.5vw, 22px)',
                lineHeight: 1.45,
                color: '#a05048',
                paddingLeft: '20px',
                borderLeft: '1px solid rgba(193,107,98,0.45)',
                transitionDelay: '280ms',
              }}
            >
              &ldquo;I&rsquo;m still on this journey — and that&rsquo;s exactly why I can walk it with you.&rdquo;
            </blockquote>

            {/* Signature flourish */}
            <div className="reveal-on-scroll flex items-center gap-3" style={{ transitionDelay: '380ms' }}>
              <p
                style={{
                  fontFamily: "'Hermitage', Georgia, serif",
                  fontStyle: 'oblique',
                  fontSize: '24px',
                  color: '#c16b62',
                  lineHeight: 1,
                }}
              >
                — Prachi
              </p>
              <span className="block flex-1 h-px" style={{ backgroundColor: 'rgba(193,107,98,0.35)' }} />
            </div>

            <Link href="/contact" className="btn-primary reveal-on-scroll self-start" style={{ transitionDelay: '440ms' }}>
              Book a Call · ₹199
              <span className="btn-arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  )
}
