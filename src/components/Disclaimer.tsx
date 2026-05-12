export function Disclaimer() {
  return (
    <div
      style={{
        backgroundColor: '#ffe9e7',
        padding: '12px clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        <p
          className="font-sans"
          style={{
            fontSize: '13px',
            color: '#1a1a1a',
            lineHeight: 1.55,
            opacity: 0.75,
          }}
        >
          <em>Disclaimer:</em> We are healing facilitators, not licensed medical practitioners. Always consult your physician for medical advice.
        </p>
      </div>
    </div>
  )
}
