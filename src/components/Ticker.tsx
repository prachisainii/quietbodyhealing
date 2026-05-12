export function Ticker() {
  const items = [
    'Hormonal Healing',
    'PCOS',
    'Thyroid',
    'Endometriosis',
    'Body Trauma',
    'Emotional Wellness',
    'Mindful Eating',
  ]

  const renderTrack = (key: string, ariaHidden = false) => (
    <span key={key} className="inline-flex items-center" aria-hidden={ariaHidden}>
      {items.map((item, i) => (
        <span
          key={i}
          className="inline-flex items-center whitespace-nowrap"
          style={{
            fontFamily: "'Ogg', Georgia, serif",
            fontSize: 'clamp(18px, 2.3vw, 30px)',
            fontWeight: 300,
            color: '#ffffff',
            letterSpacing: '-0.005em',
          }}
        >
          {item}
          <span
            aria-hidden="true"
            style={{
              display: 'inline-block',
              margin: '0 18px',
              color: 'rgba(255,255,255,0.7)',
            }}
          >
            ·
          </span>
        </span>
      ))}
    </span>
  )

  return (
    <div className="bg-rose overflow-hidden" style={{ padding: 'clamp(12px, 1.6vw, 22px) 0' }}>
      <div className="marquee-container">
        <div className="marquee-track">
          {renderTrack('a')}
          {renderTrack('b', true)}
          {renderTrack('c', true)}
        </div>
      </div>
    </div>
  )
}
