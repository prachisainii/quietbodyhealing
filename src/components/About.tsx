'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

export function About() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const imageY = useTransform(scrollYProgress, [0, 1], ['-5%', '5%'])
  const textY = useTransform(scrollYProgress, [0, 1], ['3%', '-3%'])

  return (
    <section id="about" ref={sectionRef} className="py-section-xl bg-linen overflow-hidden">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">

          {/* Left: Visual */}
          <motion.div
            style={{ y: imageY }}
            className="relative order-2 lg:order-1"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 1.1, ease: [0.16, 1, 0.3, 1] }}
          >
            {/* Main portrait placeholder */}
            <div className="relative">
              <div
                className="w-full aspect-[3/4] max-w-sm mx-auto rounded-2xl overflow-hidden"
                style={{
                  background: 'linear-gradient(160deg, #E8D5D0 0%, #C4998F 40%, #A67E74 100%)',
                }}
              >
                {/* Abstract human silhouette suggestion */}
                <div className="absolute inset-0 flex flex-col items-center justify-end pb-16 opacity-20">
                  <div
                    className="w-24 h-24 rounded-full"
                    style={{ background: '#8A6558' }}
                  />
                  <div
                    className="w-36 h-48 rounded-t-[80px]"
                    style={{ background: '#8A6558', marginTop: '8px' }}
                  />
                </div>

                {/* Decorative overlay */}
                <div
                  className="absolute inset-0 opacity-20"
                  style={{
                    background: 'linear-gradient(to bottom, transparent 50%, rgba(42,31,21,0.4) 100%)',
                  }}
                />

                {/* Grain texture */}
                <div className="absolute inset-0 opacity-30"
                  style={{
                    backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
                  }}
                />
              </div>

              {/* Floating credential badge */}
              <motion.div
                className="absolute -right-4 top-12 bg-warm-white shadow-medium rounded-xl px-5 py-4 max-w-[180px]"
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: 'easeInOut' }}
              >
                <p className="font-display text-lg font-light text-brown-deep">4+</p>
                <p className="text-label text-taupe text-[0.6rem] mt-0.5">Years of Practice</p>
              </motion.div>

              <motion.div
                className="absolute -left-4 bottom-16 bg-warm-white shadow-medium rounded-xl px-5 py-4"
                animate={{ y: [0, 6, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
              >
                <p className="font-display text-lg font-light text-brown-deep">500+</p>
                <p className="text-label text-taupe text-[0.6rem] mt-0.5">Women Supported</p>
              </motion.div>
            </div>

            {/* Credentials row */}
            <div className="flex flex-wrap gap-2 mt-6 justify-center lg:justify-start">
              {[
                'Certified Holistic Practitioner',
                'Functional Nutrition',
                'Somatic Therapy',
              ].map((cred) => (
                <span
                  key={cred}
                  className="text-label text-[0.6rem] px-3 py-1.5 bg-warm-white rounded-full text-brown-light border border-linen-dark"
                >
                  {cred}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right: Text */}
          <motion.div
            style={{ y: textY }}
            className="order-1 lg:order-2"
          >
            <motion.div
              className="flex items-center gap-3 mb-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-8 h-px bg-sage" />
              <span className="text-label text-sage">About</span>
            </motion.div>

            <motion.h2
              className="font-display font-light text-brown-deep mb-6"
              style={{ fontSize: 'clamp(2rem, 4vw, 4rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              I built this space{' '}
              <span className="font-display italic text-blush">because I lived it</span>
            </motion.h2>

            {[
              'My own journey through undiagnosed PCOS and years of nervous system dysregulation taught me something that no clinic had been willing to say: your body isn\'t broken. It\'s been surviving.',
              'I trained as a certified holistic health practitioner because I wanted to offer women the kind of care I\'d desperately searched for — evidence-informed, deeply personal, and rooted in the belief that healing is possible.',
              'At Quiet Body Healing, we work at the intersection of functional nutrition, somatic therapy, and nervous system science. We honour both the science and the story.',
            ].map((para, i) => (
              <motion.p
                key={i}
                className="font-body text-body-lg text-brown-light font-light leading-relaxed mb-5"
                initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
                whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
              >
                {para}
              </motion.p>
            ))}

            {/* Values */}
            <motion.div
              className="grid grid-cols-2 gap-4 mt-8 p-6 bg-warm-white rounded-xl border border-linen-dark"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              {[
                { label: 'Science-informed', icon: '◇' },
                { label: 'Trauma-informed', icon: '◇' },
                { label: 'Body-led', icon: '◇' },
                { label: 'Compassion-first', icon: '◇' },
              ].map((value) => (
                <div key={value.label} className="flex items-center gap-2.5">
                  <span className="text-blush text-xs">{value.icon}</span>
                  <span className="font-body text-body-sm text-brown-medium font-light">{value.label}</span>
                </div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
