'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

const programs = [
  {
    id: 'reset',
    eyebrow: 'Most Popular',
    name: 'The Quiet Reset',
    duration: '6-Week Program',
    tagline: 'A complete hormonal recalibration',
    description:
      'A structured, deeply personalised six-week program for women ready to address the root causes of hormonal imbalance. We work through nervous system regulation, gut-hormone connection, nutrition protocols, and emotional healing — together.',
    includes: [
      '6 weekly 60-min 1:1 sessions',
      'Custom healing protocol',
      'Nutrition + supplement guide',
      'Nervous system toolkit',
      'Between-session voice support',
      'Private journal portal',
    ],
    price: '$497',
    period: 'full program',
    gradient: 'from-blush-muted via-blush-light to-linen',
    accentColor: '#C4998F',
    featured: true,
  },
  {
    id: 'deep-dive',
    eyebrow: 'Deep Support',
    name: '1:1 Deep Dive',
    duration: 'Monthly Retainer',
    tagline: 'For complex cases requiring continuity',
    description:
      'Personalised monthly support for women navigating complex or layered health challenges. Includes bi-weekly sessions, ongoing protocol refinement, and direct access between sessions. This is your healing partnership.',
    includes: [
      '2 × 60-min sessions/month',
      'Ongoing protocol refinement',
      'Direct voice note access',
      'Lab interpretation support',
      'Supplement adjustments',
      'Monthly progress review',
    ],
    price: 'From $350',
    period: 'per month',
    gradient: 'from-sage-muted via-sage-light to-linen',
    accentColor: '#8FA88A',
    featured: false,
  },
  {
    id: 'circle',
    eyebrow: 'Community',
    name: 'The Circle',
    duration: 'Monthly Membership',
    tagline: 'A sisterhood of healing women',
    description:
      'Our community membership for women who want ongoing support, monthly teachings, and the warmth of a shared healing space. Includes live sessions, a resource library, and a private community of women who truly understand.',
    includes: [
      'Monthly group healing session',
      'Private community access',
      'Monthly masterclass',
      'Resource + recipe library',
      'Weekly check-in prompts',
      'Early access to programs',
    ],
    price: '$47',
    period: 'per month',
    gradient: 'from-linen via-warm-white to-blush-muted',
    accentColor: '#A69585',
    featured: false,
  },
]

export function Programs() {
  const [hoveredCard, setHoveredCard] = useState<string | null>(null)

  return (
    <section id="programs" className="py-section-xl bg-cream grain-overlay overflow-hidden">
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14 md:mb-20">
          <div className="max-w-xl">
            <motion.div
              className="flex items-center gap-3 mb-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-8 h-px bg-blush" />
              <span className="text-label text-blush">Programs</span>
            </motion.div>

            <motion.h2
              className="font-display font-light text-brown-deep"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Choose your path{' '}
              <span className="font-display italic text-blush">to healing</span>
            </motion.h2>
          </div>

          <motion.p
            className="font-body text-body-md text-brown-light font-light max-w-sm"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            Each offering is designed with care, delivered with presence,
            and built around your unique body.
          </motion.p>
        </div>

        {/* Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 lg:gap-6">
          {programs.map((program, i) => (
            <motion.div
              key={program.id}
              initial={{ opacity: 0, y: 60 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.9,
                delay: i * 0.12,
                ease: [0.16, 1, 0.3, 1],
              }}
              className={`group relative flex flex-col rounded-xl overflow-hidden card-hover ${
                program.featured
                  ? 'ring-1 ring-blush/30 shadow-medium'
                  : 'border border-linen-dark'
              }`}
            >
              {/* Card gradient header */}
              <div
                className={`relative p-7 pb-8 bg-gradient-to-br ${program.gradient}`}
              >
                {/* Featured badge */}
                {program.featured && (
                  <div
                    className="absolute top-5 right-5 px-3 py-1 rounded-full text-[0.6rem] font-body font-medium tracking-wider uppercase"
                    style={{ backgroundColor: program.accentColor, color: '#FDFAF5' }}
                  >
                    {program.eyebrow}
                  </div>
                )}
                {!program.featured && (
                  <span
                    className="text-label text-[0.62rem] mb-3 block"
                    style={{ color: program.accentColor }}
                  >
                    {program.eyebrow}
                  </span>
                )}

                {/* Decorative botanical element */}
                <svg
                  viewBox="0 0 120 80"
                  className="absolute bottom-0 right-0 w-28 h-20 opacity-10"
                  fill="none"
                >
                  <path d="M60,80 C60,80 20,60 10,40 C0,20 20,0 40,10 C60,20 60,80 60,80Z" fill={program.accentColor} />
                  <path d="M60,80 C60,80 100,60 110,40 C120,20 100,0 80,10 C60,20 60,80 60,80Z" fill={program.accentColor} opacity="0.6" />
                </svg>

                <h3
                  className="font-display font-light text-brown-deep mt-2 mb-1"
                  style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2.2rem)', letterSpacing: '-0.01em' }}
                >
                  {program.name}
                </h3>
                <p className="text-label text-[0.65rem] text-brown-light mb-3">{program.duration}</p>
                <p className="font-display italic text-brown-medium text-lg">{program.tagline}</p>
              </div>

              {/* Card body */}
              <div className="flex flex-col flex-1 p-7 bg-warm-white">
                {/* Description */}
                <p className="font-body text-body-sm text-brown-light font-light leading-relaxed mb-6">
                  {program.description}
                </p>

                {/* Includes list */}
                <div className="flex-1 mb-7">
                  <p className="text-label text-[0.62rem] text-taupe mb-3">Includes</p>
                  <ul className="flex flex-col gap-2">
                    {program.includes.map((item) => (
                      <li key={item} className="flex items-start gap-2.5">
                        <div
                          className="w-1 h-1 rounded-full mt-2 shrink-0"
                          style={{ backgroundColor: program.accentColor }}
                        />
                        <span className="font-body text-body-sm text-brown-medium font-light leading-relaxed">
                          {item}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Price + CTA */}
                <div className="pt-5 border-t border-linen">
                  <div className="flex items-end justify-between mb-4">
                    <div>
                      <span
                        className="font-display font-light"
                        style={{ fontSize: 'clamp(1.6rem, 2.5vw, 2rem)', color: program.accentColor }}
                      >
                        {program.price}
                      </span>
                      <span className="font-body text-body-sm text-taupe font-light ml-2">
                        {program.period}
                      </span>
                    </div>
                  </div>

                  <button
                    className="w-full py-3.5 text-label text-[0.72rem] rounded-sm transition-all duration-400"
                    style={{
                      backgroundColor:
                        program.featured || hoveredCard === program.id
                          ? program.accentColor
                          : 'transparent',
                      color:
                        program.featured || hoveredCard === program.id
                          ? '#FDFAF5'
                          : program.accentColor,
                      border: `1px solid ${program.accentColor}`,
                    }}
                    onMouseEnter={() => setHoveredCard(program.id)}
                    onMouseLeave={() => setHoveredCard(null)}
                  >
                    Apply Now
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Disclaimer */}
        <motion.p
          className="text-label text-taupe text-[0.62rem] text-center mt-8"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.5 }}
        >
          Not sure which program is right for you? {' '}
          <button
            onClick={() => document.querySelector('#community')?.scrollIntoView({ behavior: 'smooth' })}
            className="underline underline-offset-2 hover:text-blush transition-colors duration-300"
          >
            Book a free 20-minute discovery call.
          </button>
        </motion.p>
      </div>
    </section>
  )
}
