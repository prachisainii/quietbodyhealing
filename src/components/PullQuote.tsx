export function PullQuote({ children }: { children: React.ReactNode }) {
  return (
    <section
      className="reveal-on-scroll"
      style={{
        backgroundColor: '#fffcfb',
        padding: 'clamp(80px, 14vw, 160px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        <p className="pull-quote">{children}</p>
      </div>
    </section>
  )
}
