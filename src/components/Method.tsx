'use client'

import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'

const steps = [
  {
    num: '01',
    label: 'Listen',
    heading: 'We begin where you are',
    body: 'The first step is always listening — not just to your symptoms, but to your story. What your body has been through, what it\'s been carrying, and what it\'s trying to say. There is no rushing this part.',
    detail: 'Deep-dive intake · Body history review · Symptom mapping',
    color: '#C4998F',
  },
  {
    num: '02',
    label: 'Understand',
    heading: 'Connect the root to the story',
    body: 'Symptoms don\'t exist in isolation. We look at your hormones, nervous system, gut health, and emotional patterns together — mapping a picture that your previous care may have missed.',
    detail: 'Root cause analysis · Lab interpretation · Pattern recognition',
    color: '#8FA88A',
  },
  {
    num: '03',
    label: 'Nourish',
    heading: 'Build your personal protocol',
    body: 'No two bodies are the same. We create a healing protocol that fits your life — sustainable nutrition shifts, targeted supplementation, nervous system practices, and sleep support.',
    detail: 'Custom protocols · Nutrition guidance · Supplement support',
    color: '#C4998F',
  },
  {
    num: '04',
    label: 'Embody',
    heading: 'Make healing a practice',
    body: 'Healing is not a destination — it\'s a daily practice of returning to yourself. We support you in integrating these changes until they become second nature, not another burden.',
    detail: 'Integration support · Habit anchoring · Ongoing refinement',
    color: '#A69585',
  },
]

export function Method() {
  const sectionRef = useRef<HTMLElement>(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start end', 'end start'],
  })

  const lineH = useTransform(scrollYProgress, [0.1, 0.9], ['0%', '100%'])

  return (
    <section id="method" ref={sectionRef} className="py-section-xl bg-cream overflow-hidden">
      <div className="container-site">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-16 mb-16 md:mb-24">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-8 h-px bg-sage" />
              <span className="text-label text-sage">The Method</span>
            </motion.div>

            <motion.h2
              className="font-display font-light text-brown-deep"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              The Quiet Method
            </motion.h2>
          </div>

          <motion.p
            className="font-body text-body-lg text-brown-light font-light self-end leading-relaxed"
            initial={{ opacity: 0, y: 20, filter: 'blur(6px)' }}
            whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            A four-pillar approach to whole-body healing that honours your nervous system,
            your history, and your pace. We do not rush healing here.
          </motion.p>
        </div>

        {/* Steps */}
        <div className="relative">
          {/* Vertical connecting line */}
          <div className="absolute left-6 md:left-10 top-6 bottom-6 w-px bg-linen-dark hidden md:block">
            <motion.div
              className="absolute top-0 left-0 right-0 bg-blush origin-top"
              style={{ height: lineH }}
            />
          </div>

          <div className="flex flex-col gap-8 md:gap-10">
            {steps.map((step, i) => (
              <motion.div
                key={step.num}
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{
                  duration: 0.9,
                  delay: i * 0.12,
                  ease: [0.16, 1, 0.3, 1],
                }}
                className="group relative"
              >
                <div className="flex gap-6 md:gap-12 items-start">
                  {/* Step number + dot */}
                  <div className="relative shrink-0 flex flex-col items-center">
                    <div
                      className="w-12 h-12 md:w-20 md:h-20 rounded-full flex items-center justify-center text-warm-white font-display font-light transition-all duration-600 group-hover:scale-105"
                      style={{
                        fontSize: 'clamp(0.75rem, 1.5vw, 1rem)',
                        letterSpacing: '0.05em',
                        background: `radial-gradient(circle at 35% 35%, ${step.color}cc, ${step.color}80)`,
                      }}
                    >
                      {step.num}
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1 pt-1 md:pt-3 pb-8">
                    {/* Label */}
                    <div className="flex items-center gap-3 mb-3">
                      <span
                        className="text-label text-[0.65rem] px-2.5 py-1 rounded-full"
                        style={{ color: step.color, backgroundColor: `${step.color}18` }}
                      >
                        {step.label}
                      </span>
                    </div>

                    {/* Heading */}
                    <h3
                      className="font-display font-light text-brown-deep mb-3"
                      style={{ fontSize: 'clamp(1.5rem, 2.5vw, 2.5rem)', lineHeight: '1.2', letterSpacing: '-0.01em' }}
                    >
                      {step.heading}
                    </h3>

                    {/* Body */}
                    <p className="font-body text-body-md text-brown-light font-light leading-relaxed mb-5 max-w-xl">
                      {step.body}
                    </p>

                    {/* Detail tags */}
                    <div className="flex flex-wrap gap-2">
                      {step.detail.split(' · ').map((tag) => (
                        <span
                          key={tag}
                          className="text-label text-[0.6rem] px-3 py-1.5 bg-linen rounded-sm text-brown-light"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Divider */}
                {i < steps.length - 1 && (
                  <div className="ml-16 md:ml-32 h-px bg-gradient-to-r from-linen to-transparent mt-2" />
                )}
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          className="flex flex-col sm:flex-row items-center gap-6 mt-16 pt-12 border-t border-linen-dark"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1] }}
        >
          <p className="font-body text-body-md text-brown-light font-light flex-1">
            This is not a one-size approach. Every step is adapted to where your body is right now.
          </p>
          <button
            onClick={() => document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' })}
            className="shrink-0 flex items-center gap-3 px-7 py-3.5 border border-brown-light/40 text-brown-medium text-label text-[0.7rem] hover:border-blush hover:text-blush transition-all duration-400 rounded-sm group"
          >
            See Programs
            <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" fill="none">
              <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
            </svg>
          </button>
        </motion.div>
      </div>
    </section>
  )
}
