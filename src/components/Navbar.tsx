'use client'

import { useEffect, useState } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'

// Pages whose hero has a light background — force dark navbar text from the
// top so the logo + links + CTA remain visible.
const LIGHT_HERO_ROUTES = ['/our-story']

export function Navbar() {
  const pathname = usePathname()
  const lightHero = LIGHT_HERO_ROUTES.some((p) => pathname === p || pathname.startsWith(`${p}/`))

  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    let lastY = typeof window !== 'undefined' ? window.scrollY : 0
    let ticking = false

    const update = () => {
      const y = window.scrollY
      setScrolled(y > 60)
      // Show navbar near the top of the page no matter the direction.
      if (y < 80) {
        setHidden(false)
      } else if (y > lastY + 4) {
        // Scrolling DOWN — hide
        setHidden(true)
      } else if (y < lastY - 4) {
        // Scrolling UP — reveal
        setHidden(false)
      }
      lastY = y
      ticking = false
    }

    const onScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(update)
        ticking = true
      }
    }

    update()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [open])

  // Treat "light hero" pages as if always scrolled so colors stay legible.
  const onLightBg = scrolled || open || lightHero
  const linkColor = onLightBg ? '#1a1a1a' : '#ffffff'

  return (
    <>
      <header
        data-hidden={hidden && !open ? 'true' : 'false'}
        className={`fixed top-0 left-0 right-0 z-50 transition-[transform,background-color,box-shadow] duration-500 ease-out ${
          scrolled
            ? 'bg-white/95 backdrop-blur-md shadow-sm'
            : lightHero
              ? 'bg-transparent border-b border-black/5'
              : 'bg-transparent'
        }`}
        style={{
          transform:
            hidden && !open ? 'translateY(-100%)' : 'translateY(0)',
          willChange: 'transform',
        }}
      >
        <div className="flex items-center justify-between h-[68px] md:h-[76px] px-6 md:px-12 lg:px-20">
          {/* Left nav links — desktop */}
          <nav className="hidden md:flex items-center gap-10">
            <Link
              href="/our-story"
              className="nav-link font-sans"
              style={{ fontSize: '15px', color: linkColor, letterSpacing: '0.01em' }}
            >
              Our Story
            </Link>
            <Link
              href="/contact"
              className="nav-link font-sans"
              style={{ fontSize: '15px', color: linkColor, letterSpacing: '0.01em' }}
            >
              Contact Us
            </Link>
          </nav>

          {/* Mobile hamburger */}
          <button
            type="button"
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="md:hidden flex flex-col gap-[5px] justify-center w-9 h-9"
          >
            <span
              className="block h-px transition-all duration-300"
              style={{
                width: open ? '24px' : '24px',
                backgroundColor: linkColor,
                transform: open ? 'rotate(45deg) translate(4px, 4px)' : 'none',
              }}
            />
            <span
              className="block h-px transition-all duration-300"
              style={{
                width: open ? '0' : '18px',
                backgroundColor: linkColor,
                opacity: open ? 0 : 1,
              }}
            />
            <span
              className="block h-px transition-all duration-300"
              style={{
                width: open ? '24px' : '24px',
                backgroundColor: linkColor,
                transform: open ? 'rotate(-45deg) translate(4px, -4px)' : 'none',
              }}
            />
          </button>

          {/* Center logo */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center leading-none select-none"
            onClick={() => setOpen(false)}
          >
            <span
              className="transition-colors duration-500"
              style={{
                fontFamily: "'Ogg', Georgia, serif",
                fontSize: 'clamp(18px, 1.6vw, 22px)',
                fontWeight: 300,
                color: linkColor,
                letterSpacing: '-0.01em',
              }}
            >
              Quiet Body
            </span>
            <span
              className="transition-colors duration-500"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontSize: 'clamp(16px, 1.5vw, 20px)',
                fontStyle: 'oblique',
                color: onLightBg ? '#c16b62' : '#ffffff',
                marginTop: '-2px',
                letterSpacing: '0.01em',
              }}
            >
              Healing
            </span>
          </Link>

          {/* Right CTA — desktop */}
          <Link
            href="/contact"
            className="hidden md:inline-flex items-center font-sans font-medium transition-all duration-500 px-7 py-3"
            style={{
              fontSize: '14px',
              letterSpacing: '0.04em',
              backgroundColor: onLightBg ? '#c16b62' : '#ffffff',
              color: onLightBg ? '#ffffff' : '#1a1a1a',
              borderRadius: 0,
            }}
          >
            Book a Call · ₹199
          </Link>
          <span className="md:hidden w-9" aria-hidden="true" />
        </div>
      </header>

      {/* Mobile menu drawer */}
      <div
        className={`fixed inset-0 z-40 md:hidden transition-opacity duration-500 ${
          open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        style={{ backgroundColor: '#fffcfb' }}
        aria-hidden={!open}
      >
        <div className="flex flex-col items-start justify-center h-full px-8 gap-8" style={{ paddingTop: '88px' }}>
          <Link
            href="/our-story"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontSize: '40px',
              fontWeight: 300,
              color: '#1a1a1a',
            }}
          >
            Our Story
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontSize: '40px',
              fontWeight: 300,
              color: '#1a1a1a',
            }}
          >
            Contact Us
          </Link>
          <Link
            href="/contact"
            onClick={() => setOpen(false)}
            className="btn-primary mt-6"
          >
            Book a Call · ₹199
            <span className="btn-arrow">→</span>
          </Link>
        </div>
      </div>
    </>
  )
}
