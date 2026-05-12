const modalities = [
  {
    number: '01',
    title: 'Yoga & Meditation',
    image: '/figma/heal-yoga.png',
    body: 'Trauma-informed yoga and breathwork built around the energy centres connected to hormonal health — sacral, root, solar plexus, throat. Womb yoga, hip openers, pranayama, chakra activation.',
    tag: 'Body & Energy',
  },
  {
    number: '02',
    title: 'Emotional Wellness',
    image: '/figma/heal-emotional.png',
    body: 'A facilitated, unhurried space to explore the patterns connected to your physical condition. Pattern identification, somatic release, and the healing power of being understood.',
    tag: 'Mind',
  },
  {
    number: '03',
    title: 'Mindful Eating',
    image: '/figma/heal-eating.png',
    body: 'Hormone-supportive eating built around nourishment, not restriction. Anti-inflammatory protocols tailored to your condition — seed cycling, gut healing, daily rituals you can keep.',
    tag: 'Nourishment',
  },
  {
    number: '04',
    title: 'Art Therapy',
    image: '/figma/heal-art.png',
    body: 'Creative expression as a doorway to what words cannot reach. Through guided art-making, we access stored emotion, body memory, and unspoken truth.',
    tag: 'Expression',
  },
]

// Pin parameters — chosen so the heading wrapper's sticky-bottom matches
// each card's sticky-bottom, which means they all release at the SAME scroll
// position (so the final card and the heading exit together as one unit).
const NAV_OFFSET = 76
const HEADING_VISIBLE_HEIGHT = 140 // visible eyebrow + h2 + divider
const CARD_HEIGHT = 640 // matches each card's min-height
const CARD_TOP = NAV_OFFSET + HEADING_VISIBLE_HEIGHT // 216
const STICKY_BOTTOM = CARD_TOP + CARD_HEIGHT // 856
// heading-wrapper has the same sticky-bottom (76 + 780 = 856), so when the
// section ends, BOTH heading-wrapper and card 4 anchor their bottom to
// section-bottom and slide up together.
const HEADING_WRAPPER_HEIGHT = STICKY_BOTTOM - NAV_OFFSET // 780

export function HealTogether() {
  return (
    <section
      style={{
        backgroundColor: '#fff0ee',
        position: 'relative',
        paddingTop: 0,
        paddingBottom: 0,
      }}
    >
      {/* Heading wrapper — tall enough that its sticky-bottom coincides with
          card 4's sticky-bottom. Only the top portion is visually opaque;
          the rest is a transparent "ghost" that lets cards show through. */}
      <div
        style={{
          position: 'sticky',
          top: `${NAV_OFFSET}px`,
          height: `${HEADING_WRAPPER_HEIGHT}px`,
          zIndex: 50,
          pointerEvents: 'none',
        }}
      >
        <div
          style={{
            pointerEvents: 'auto',
            backgroundColor: '#fff0ee',
            paddingTop: '20px',
            paddingBottom: '20px',
            paddingLeft: 'clamp(24px, 6vw, 80px)',
            paddingRight: 'clamp(24px, 6vw, 80px)',
            height: `${HEADING_VISIBLE_HEIGHT}px`,
            boxSizing: 'border-box',
          }}
        >
          <div className="container-site">
            <p
              className="font-sans mb-2"
              style={{
                fontSize: '12px',
                color: '#c16b62',
                letterSpacing: '0.22em',
                textTransform: 'uppercase',
              }}
            >
              Our approach
            </p>
            <h2
              style={{
                fontSize: 'clamp(28px, 4vw, 52px)',
                lineHeight: 1.15,
                letterSpacing: '-0.018em',
                color: '#1a1a1a',
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
              }}
            >
              How we heal,{' '}
              <em
                style={{
                  fontFamily: "'Hermitage', Georgia, serif",
                  fontStyle: 'oblique',
                  color: '#c16b62',
                }}
              >
                together.
              </em>
            </h2>
            <div
              className="h-px w-full mt-4"
              style={{ backgroundColor: 'rgba(193,107,98,0.55)' }}
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Cards stack — pulled up via negative margin to overlap the heading
          wrapper. First card naturally appears just below the heading. */}
      <div
        style={{
          position: 'relative',
          marginTop: `-${HEADING_WRAPPER_HEIGHT}px`,
          paddingTop: `${HEADING_VISIBLE_HEIGHT}px`,
        }}
      >
        {modalities.map((m, i) => (
          <article
            key={m.number}
            className="heal-card"
            style={{
              position: 'sticky',
              top: `${CARD_TOP}px`,
              minHeight: `${CARD_HEIGHT}px`,
              zIndex: i + 1,
              backgroundColor: '#fff0ee',
              paddingTop: 'clamp(28px, 4vw, 48px)',
              paddingBottom: 'clamp(28px, 4vw, 48px)',
              paddingLeft: 'clamp(24px, 6vw, 80px)',
              paddingRight: 'clamp(24px, 6vw, 80px)',
              boxShadow:
                i === 0 ? 'none' : '0 -16px 32px -24px rgba(193,107,98,0.2)',
            }}
          >
            <div className="container-site h-full flex items-center">
              <div className="w-full grid grid-cols-1 lg:grid-cols-[1fr_320px_1fr] gap-8 lg:gap-12 items-center">
                <div className="reveal-on-scroll flex flex-col gap-3">
                  <span
                    className="font-sans"
                    style={{
                      fontSize: '13px',
                      color: '#c16b62',
                      letterSpacing: '0.22em',
                      textTransform: 'uppercase',
                    }}
                  >
                    {m.number} · {m.tag}
                  </span>
                  <h3
                    style={{
                      fontFamily: "'Ogg', Georgia, serif",
                      fontWeight: 300,
                      fontSize: 'clamp(28px, 3.4vw, 46px)',
                      lineHeight: 1.15,
                      letterSpacing: '-0.018em',
                      color: '#1a1a1a',
                    }}
                  >
                    {m.title}
                  </h3>
                </div>

                <div
                  className="reveal-image-down w-full max-w-[300px] mx-auto"
                  style={{ aspectRatio: '3/4', transitionDelay: '120ms' }}
                >
                  <img
                    src={m.image}
                    alt={m.title}
                    className="w-full h-full object-cover"
                  />
                </div>

                <div
                  className="reveal-on-scroll"
                  style={{ transitionDelay: '200ms' }}
                >
                  <p
                    className="font-sans"
                    style={{
                      fontSize: '15px',
                      lineHeight: 1.65,
                      color: '#1a1a1a',
                      maxWidth: '38ch',
                    }}
                  >
                    {m.body}
                  </p>
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}
