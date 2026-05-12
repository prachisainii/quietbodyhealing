import Link from 'next/link'

const WORDMARK = 'QuietBodyHealing'

export function Footer() {
  return (
    <footer
      style={{
        backgroundColor: '#380a06',
        padding: 'clamp(40px, 6vw, 64px) clamp(24px, 6vw, 80px) 24px',
      }}
    >
      <div className="container-site flex flex-col gap-10 md:gap-12">
        {/* Top row */}
        <div className="grid grid-cols-1 md:grid-cols-[1.6fr_auto_auto] gap-10 md:gap-14 lg:gap-20">
          {/* Tagline + contact */}
          <div className="flex flex-col gap-6">
            <div>
              <p
                style={{
                  fontFamily: "'Hermitage', Georgia, serif",
                  fontStyle: 'oblique',
                  fontSize: 'clamp(20px, 2vw, 26px)',
                  lineHeight: 1.3,
                  color: '#ffffff',
                  whiteSpace: 'nowrap',
                }}
              >
                Rooting. Releasing. Returning.
              </p>
              <p
                className="font-sans mt-2"
                style={{ fontSize: '14px', color: 'rgba(255,255,255,0.7)', lineHeight: 1.55 }}
              >
                A healing space for women reconnecting with their body.
              </p>
            </div>

            <div className="h-px w-full" style={{ backgroundColor: 'rgba(193,107,98,0.5)' }} />

            <div className="flex flex-col gap-3">
              <a
                href="mailto:hello@quietbodyhealing.com"
                className="footer-contact gap-3"
              >
                <img src="/figma/icon-email.svg" alt="" aria-hidden="true" className="w-5 h-5 shrink-0" />
                <span className="font-sans" style={{ fontSize: '14px' }}>
                  hello@quietbodyhealing.com
                </span>
              </a>
              <a
                href="tel:+919729566445"
                className="footer-contact gap-3"
              >
                <img src="/figma/icon-phone.svg" alt="" aria-hidden="true" className="w-5 h-5 shrink-0" />
                <span className="font-sans" style={{ fontSize: '14px' }}>
                  +91 97295 66445
                </span>
              </a>
            </div>
          </div>

          {/* Navigate */}
          <div className="flex flex-col gap-4">
            <h3
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: '13px',
                color: '#ffffff',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Navigate
            </h3>
            <Link href="/" className="footer-link font-sans" style={{ fontSize: '14px' }}>
              Home
            </Link>
            <Link href="/our-story" className="footer-link font-sans" style={{ fontSize: '14px' }}>
              Our Story
            </Link>
            <Link href="/contact" className="footer-link font-sans" style={{ fontSize: '14px' }}>
              Contact Us
            </Link>
          </div>

          {/* Offerings */}
          <div className="flex flex-col gap-4">
            <h3
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontWeight: 300,
                fontSize: '13px',
                color: '#ffffff',
                letterSpacing: '0.2em',
                textTransform: 'uppercase',
              }}
            >
              Offerings
            </h3>
            <Link href="/contact" className="footer-link font-sans" style={{ fontSize: '14px' }}>
              ₹199 Consultation
            </Link>
            <Link href="/contact" className="footer-link font-sans" style={{ fontSize: '14px' }}>
              Free Journal PDF
            </Link>
          </div>
        </div>

        {/* Wordmark — full-width fluid sizing so it spans the section.
            Container is NOT overflow-hidden so descenders aren't cropped;
            each character has its own internal clip for the ascending reveal. */}
        <div
          className="wordmark w-full"
          aria-label={WORDMARK}
        >
          <p
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontWeight: 300,
              // 13.2% of container width — the wordmark precisely spans the
              // container so its right edge meets the copyright divider line.
              // Falls back to clamp(40px, 9.4vw, 118px) where cqw isn't supported.
              fontSize: 'min(13.2cqw, 170px)',
              lineHeight: 1,
              color: 'rgba(193,107,98,0.7)',
              letterSpacing: '-0.025em',
              whiteSpace: 'nowrap',
              textAlign: 'left',
              display: 'block',
              width: '100%',
            }}
            aria-hidden="true"
          >
            {Array.from(WORDMARK).map((ch, i) => (
              <span
                key={i}
                className="wordmark-char"
                style={{ transitionDelay: `${i * 40}ms` }}
              >
                <span style={{ transitionDelay: `${i * 40}ms` }}>{ch}</span>
              </span>
            ))}
          </p>
        </div>

        {/* Copyright row */}
        <div className="flex flex-col md:flex-row justify-between gap-2 pt-4 border-t" style={{ borderColor: 'rgba(193,107,98,0.25)' }}>
          <p className="font-sans" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.5)' }}>
            © {new Date().getFullYear()} Quiet Body Healing — All rights reserved
          </p>
          <p className="font-sans" style={{ fontSize: '13px', color: 'rgba(255,255,255,0.35)' }}>
            Crafted with care.
          </p>
        </div>
      </div>
    </footer>
  )
}
