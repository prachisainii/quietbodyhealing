const signs = [
  {
    title: 'Your bloodwork is "normal"',
    body: 'But you don\'t feel right. The fatigue is daily, the cycles are erratic, the bloating won\'t leave.',
  },
  {
    title: 'You\'ve been told it\'s "just stress"',
    body: 'Or to lose weight, take the pill, come back in six months. None of it has touched the actual symptom.',
  },
  {
    title: 'The diet, the yoga — still stuck',
    body: 'You have the meal plan. You roll out the mat. You\'ve done the supplements. The healing still isn\'t landing in the body.',
  },
  {
    title: 'You\'ve tried protocols that didn\'t stick',
    body: 'Restrictive resets, six-week programs, elimination diets. The body kept reverting. There\'s a reason for that.',
  },
]

export function IsThisForYou() {
  return (
    <section
      className="overflow-hidden"
      style={{
        backgroundColor: '#fffcfb',
        padding: 'clamp(72px, 12vw, 140px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        <div className="reveal-on-scroll mb-12 md:mb-20" style={{ maxWidth: '760px' }}>
          <p
            className="font-sans"
            style={{
              fontSize: '13px',
              color: '#c16b62',
              letterSpacing: '0.22em',
              textTransform: 'uppercase',
              marginBottom: '20px',
            }}
          >
            Is this for you?
          </p>
          <h2
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(32px, 4.5vw, 56px)',
              lineHeight: 1.15,
              letterSpacing: '-0.015em',
              color: '#1a1a1a',
            }}
          >
            If any of this sounds <em style={{ fontFamily: "'Hermitage', Georgia, serif", fontStyle: 'oblique', color: '#c16b62' }}>familiar,</em> you&rsquo;re in the right place.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-12">
          {signs.map((s, i) => (
            <div key={i} className="reveal-on-scroll" style={{ transitionDelay: `${i * 90}ms` }}>
              <span
                className="font-sans block mb-5"
                style={{
                  fontSize: '12px',
                  color: '#c16b62',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                }}
              >
                0{i + 1}
              </span>
              <h3
                style={{
                  fontFamily: "'Ogg', Georgia, serif",
                  fontWeight: 300,
                  fontSize: 'clamp(22px, 2.2vw, 28px)',
                  lineHeight: 1.25,
                  color: '#1a1a1a',
                  marginBottom: '14px',
                }}
              >
                {s.title}
              </h3>
              <p
                className="font-sans"
                style={{ fontSize: '16px', lineHeight: 1.7, color: '#6b5a54', maxWidth: '38ch' }}
              >
                {s.body}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
