const roots = [
  { name: 'Listen', body: 'We begin by deeply listening — to your symptoms, your story, the language your body has been speaking for years.' },
  { name: 'Feel', body: 'Creating safety to feel what has long been suppressed. Through art therapy, talk circles, and guided journaling.' },
  { name: 'Awaken', body: 'Reawakening blocked energy through yoga, pranayama, and chakra activation practices designed for your condition.' },
  { name: 'Nourish', body: "Mindful, hormone-supportive eating as an act of love, not punishment. Food as information for the body's healing." },
  { name: 'Come Home', body: 'Integration, community, and the profound experience of finally feeling at home in your own body.' },
]

export function FiveRoots() {
  return (
    <section
      className="overflow-hidden"
      style={{
        backgroundColor: '#fff0ee',
        padding: 'clamp(80px, 14vw, 160px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_minmax(320px,_45%)] gap-12 lg:gap-20 items-start">
          {/* LEFT — list */}
          <div className="flex flex-col">
            {roots.map((r, i) => (
              <div
                key={r.name}
                className="reveal-on-scroll py-7 border-b"
                style={{
                  borderColor: 'rgba(193,107,98,0.4)',
                  transitionDelay: `${i * 80}ms`,
                }}
              >
                <div className="flex items-baseline gap-5">
                  <span
                    className="font-sans shrink-0"
                    style={{
                      fontSize: '13px',
                      color: '#c16b62',
                      letterSpacing: '0.22em',
                      width: '36px',
                    }}
                  >
                    0{i + 1}
                  </span>
                  <div className="flex-1">
                    <h3
                      style={{
                        fontFamily: "'Ogg', Georgia, serif",
                        fontWeight: 300,
                        fontSize: 'clamp(28px, 3.5vw, 44px)',
                        lineHeight: 1.1,
                        letterSpacing: '-0.018em',
                        color: '#1a1a1a',
                        marginBottom: '8px',
                      }}
                    >
                      {r.name}
                    </h3>
                    <p
                      className="font-sans"
                      style={{ fontSize: '15px', lineHeight: 1.65, color: '#6b5a54', maxWidth: '52ch' }}
                    >
                      {r.body}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* RIGHT — sticky */}
          <div className="lg:sticky lg:top-24 flex flex-col gap-8">
            <div>
              <p
                className="reveal-on-scroll font-sans mb-4"
                style={{
                  fontSize: '13px',
                  color: '#c16b62',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                }}
              >
                Our framework
              </p>
              <span className="reveal-line-wrap" data-delay="0">
                <h2
                  className="reveal-line"
                  style={{
                    fontFamily: "'Ogg', Georgia, serif",
                    fontWeight: 300,
                    fontSize: 'clamp(40px, 5.5vw, 72px)',
                    lineHeight: 1.05,
                    letterSpacing: '-0.02em',
                    color: '#1a1a1a',
                  }}
                >
                  The
                </h2>
              </span>
              <span className="reveal-line-wrap" data-delay="1">
                <h2
                  className="reveal-line"
                  style={{
                    fontFamily: "'Hermitage', Georgia, serif",
                    fontStyle: 'oblique',
                    fontSize: 'clamp(40px, 5.5vw, 72px)',
                    lineHeight: 1.05,
                    color: '#c16b62',
                  }}
                >
                  5 Roots
                </h2>
              </span>
              <span className="reveal-line-wrap" data-delay="2">
                <h2
                  className="reveal-line"
                  style={{
                    fontFamily: "'Ogg', Georgia, serif",
                    fontWeight: 300,
                    fontSize: 'clamp(40px, 5.5vw, 72px)',
                    lineHeight: 1.05,
                    color: '#1a1a1a',
                  }}
                >
                  Framework
                </h2>
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="reveal-image" style={{ aspectRatio: '3/4' }}>
                <img src="/figma/story-roots-1.png" alt="" aria-hidden="true" className="w-full h-full object-cover" />
              </div>
              <div className="reveal-image mt-10" style={{ aspectRatio: '3/4', transitionDelay: '160ms' }}>
                <img src="/figma/story-roots-2.png" alt="" aria-hidden="true" className="w-full h-full object-cover" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
