'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const words = [
  'This', 'is', 'not', 'another', 'protocol.',
  'This', 'is', 'a', 'return', 'to', 'yourself.'
]

export function Manifesto() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '-6%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['4%', '-4%'])

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden bg-brown-deep py-section-xl grain-overlay"
    >
      {/* Parallax background texture */}
      <motion.div
        style={{ y: bgY }}
        className="absolute inset-0 pointer-events-none"
      >
        <div
          className="absolute inset-0 opacity-[0.04]"
          style={{
            backgroundImage: `radial-gradient(circle at 20% 50%, #C4998F 0%, transparent 50%),
                              radial-gradient(circle at 80% 50%, #8FA88A 0%, transparent 50%)`,
          }}
        />
        {/* Decorative lines */}
        <svg className="absolute inset-0 w-full h-full opacity-[0.05]" viewBox="0 0 100 100" preserveAspectRatio="none">
          <line x1="0" y1="100" x2="100" y2="0" stroke="#C4998F" strokeWidth="0.3" />
          <line x1="-20" y1="100" x2="80" y2="0" stroke="#8FA88A" strokeWidth="0.2" />
          <line x1="20" y1="100" x2="120" y2="0" stroke="#C4998F" strokeWidth="0.2" />
        </svg>
      </motion.div>

      <motion.div
        style={{ y: textY }}
        className="container-narrow relative z-10"
      >
        {/* Section label */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-12 md:mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-8 h-px bg-blush/50" />
          <span className="text-label text-blush/70">Our Belief</span>
          <div className="w-8 h-px bg-blush/50" />
        </motion.div>

        {/* Main headline — word-by-word reveal */}
        <h2
          className="font-display font-light text-center leading-tight mb-10 md:mb-14"
          style={{
            fontSize: 'clamp(2.8rem, 5.5vw, 6rem)',
            letterSpacing: '-0.02em',
            color: '#FDFAF5',
          }}
        >
          {words.map((word, i) => (
            <span key={i} className="clip-text inline-block">
              <motion.span
                className="inline-block"
                initial={{ y: '110%', opacity: 0 }}
                whileInView={{ y: '0%', opacity: word === 'yourself.' ? 1 : undefined }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.7,
                  delay: i * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                style={{
                  color: word === 'yourself.' ? '#C4998F' : '#FDFAF5',
                  fontStyle: word === 'yourself.' ? 'italic' : 'normal',
                  marginRight: '0.28em',
                }}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </h2>

        {/* Divider */}
        <motion.div
          className="flex justify-center mb-10 md:mb-14"
          initial={{ scaleX: 0, opacity: 0 }}
          whileInView={{ scaleX: 1, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-16 h-px bg-blush/40" />
        </motion.div>

        {/* Body text */}
        <motion.p
          className="font-body font-light text-center leading-relaxed"
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
            color: 'rgba(253, 250, 245, 0.65)',
            maxWidth: '620px',
            margin: '0 auto 2.5rem',
          }}
          initial={{ opacity: 0, y: 30, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 0.8, ease: [0.16, 1, 0.3, 1] }}
        >
          We believe that symptoms are messages, not failures. At Quiet Body Healing,
          we hold space for the whole woman — her history, her hormones, her nervous
          system, and her deepest desire to feel well again.
        </motion.p>

        {/* Second paragraph */}
        <motion.p
          className="font-body font-light text-center leading-relaxed"
          style={{
            fontSize: 'clamp(1rem, 1.5vw, 1.2rem)',
            color: 'rgba(253, 250, 245, 0.45)',
            maxWidth: '560px',
            margin: '0 auto',
          }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1, delay: 1.1, ease: [0.16, 1, 0.3, 1] }}
        >
          You were never too sensitive, too complicated, or too broken.
          You were simply waiting for someone to listen.
        </motion.p>

        {/* Signature */}
        <motion.div
          className="flex flex-col items-center mt-16 gap-2"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 1.4, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg viewBox="0 0 120 40" className="w-32 opacity-40" fill="none">
            <path
              d="M 10,30 C 20,10 30,5 45,20 C 55,30 65,5 80,15 C 95,25 105,10 115,20"
              stroke="#C4998F"
              strokeWidth="1.5"
              fill="none"
              strokeLinecap="round"
            />
          </svg>
          <span className="text-label text-warm-white/30 text-[0.6rem]">
            — With softness and truth
          </span>
        </motion.div>
      </motion.div>
    </section>
  )
}
