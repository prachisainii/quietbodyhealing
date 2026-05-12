export function Foundation() {
  return (
    <section
      id="our-story-foundation"
      className="overflow-hidden relative"
      style={{
        backgroundColor: '#fff0ee',
        // Generous horizontal breathing room on both sides
        padding: 'clamp(72px, 10vw, 128px) clamp(40px, 10vw, 144px)',
      }}
    >
      <div className="container-site">
        {/* HEADER — asymmetric: eyebrow left, heading on the right */}
        <div className="grid grid-cols-12 gap-x-5 gap-y-6 mb-10 md:mb-12 items-end">
          <div className="col-span-12 md:col-span-3">
            {/* inline-block so the rose underline matches the text width */}
            <div className="reveal-on-scroll inline-block">
              <p
                className="font-sans"
                style={{
                  fontSize: '13px',
                  color: '#c16b62',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                }}
              >
                The foundation
              </p>
              <div
                className="mt-3 h-px w-full"
                style={{ backgroundColor: '#c16b62' }}
              />
            </div>
          </div>

          <h2
            className="col-span-12 md:col-span-9"
            style={{
              fontFamily: "'Ogg', Georgia, serif",
              fontWeight: 300,
              fontSize: 'clamp(30px, 4vw, 52px)',
              lineHeight: 1.12,
              letterSpacing: '-0.02em',
              color: '#1a1a1a',
            }}
          >
            <span className="reveal-line-wrap" data-delay="0">
              <span className="reveal-line">What the mind could not hold,</span>
            </span>
            <span className="reveal-line-wrap" data-delay="1">
              <em
                className="reveal-line"
                style={{
                  fontFamily: "'Hermitage', Georgia, serif",
                  fontStyle: 'oblique',
                  color: '#c16b62',
                  display: 'block',
                  whiteSpace: 'nowrap',
                }}
              >
                the body learned to carry.
              </em>
            </span>
          </h2>
        </div>

        {/* CONTENT — image cols 1-5, content cols 7-12 so both hug their edges
            for symmetric left/right whitespace, with col 6 acting as a clean
            visual gap between them. */}
        <div className="grid grid-cols-12 gap-x-4 md:gap-x-6 gap-y-10 items-start">
          {/* LEFT: tall hero image */}
          <div
            className="reveal-image col-span-12 md:col-span-5 md:col-start-1"
            style={{ aspectRatio: '4/5' }}
          >
            <img
              src="/figma/story-foundation-left.png"
              alt="A woman in quiet repose"
              className="w-full h-full object-cover"
            />
          </div>

          {/* RIGHT: body fills its column, ending at the section's right edge */}
          <div className="col-span-12 md:col-span-6 md:col-start-7 flex flex-col gap-7 md:pt-4">
            {/* Intro body */}
            <div
              className="reveal-on-scroll font-sans flex flex-col gap-4"
              style={{ fontSize: '16px', lineHeight: 1.75, color: '#1a1a1a' }}
            >
              <p>
                When we&rsquo;re taught to silence ourselves — to shrink, push through, ignore what we feel — the body finds its own way to speak.
              </p>
              <p>
                PCOS, endometriosis, and thyroid imbalances are not random. They are expressions of what hasn&rsquo;t been heard: irregular cycles, unseen pain, deep exhaustion.
              </p>
            </div>

            {/* Pull quote */}
            <blockquote
              className="reveal-on-scroll"
              style={{
                fontFamily: "'Hermitage', Georgia, serif",
                fontStyle: 'oblique',
                fontSize: 'clamp(17px, 1.6vw, 22px)',
                lineHeight: 1.4,
                color: '#c16b62',
                letterSpacing: '-0.005em',
                maxWidth: '24ch',
                paddingLeft: '18px',
                borderLeft: '1px solid rgba(193,107,98,0.5)',
                transitionDelay: '120ms',
              }}
            >
              Healing begins when we stop fighting the body and start listening.
            </blockquote>

            {/* Accent image — right-aligned, extends to the section's right edge */}
            <div
              className="reveal-image-right self-end mt-2"
              style={{
                aspectRatio: '5/6',
                width: 'clamp(180px, 24vw, 240px)',
                transitionDelay: '220ms',
              }}
            >
              <img
                src="/figma/story-foundation-right.png"
                alt="Hands held in stillness"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
