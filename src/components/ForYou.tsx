'use client'

import { useState, useRef } from 'react'
import { motion } from 'framer-motion'

const conditions = [
  {
    id: 'pcos',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
        <circle cx="24" cy="24" r="16" stroke="#C4998F" strokeWidth="1" />
        <circle cx="24" cy="24" r="6" fill="#C4998F" opacity="0.3" />
        <circle cx="14" cy="18" r="3" stroke="#C4998F" strokeWidth="0.8" />
        <circle cx="34" cy="18" r="3" stroke="#C4998F" strokeWidth="0.8" />
        <circle cx="34" cy="30" r="3" stroke="#C4998F" strokeWidth="0.8" />
        <circle cx="14" cy="30" r="3" stroke="#C4998F" strokeWidth="0.8" />
        <line x1="17" y1="19" x2="21" y2="22" stroke="#C4998F" strokeWidth="0.6" opacity="0.5" />
        <line x1="31" y1="19" x2="27" y2="22" stroke="#C4998F" strokeWidth="0.6" opacity="0.5" />
        <line x1="31" y1="29" x2="27" y2="26" stroke="#C4998F" strokeWidth="0.6" opacity="0.5" />
        <line x1="17" y1="29" x2="21" y2="26" stroke="#C4998F" strokeWidth="0.6" opacity="0.5" />
      </svg>
    ),
    label: 'PCOS',
    title: 'Polycystic Ovary Syndrome',
    description:
      'Navigating irregular cycles, hormonal acne, weight changes, and the emotional weight of a diagnosis that\'s often minimised.',
    color: 'from-blush-muted to-blush-light',
    accent: '#C4998F',
  },
  {
    id: 'endo',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
        <path d="M24,8 C34,8 40,16 40,24 C40,36 30,42 24,42 C18,42 8,36 8,24 C8,16 14,8 24,8Z" stroke="#8FA88A" strokeWidth="1" fill="none" />
        <path d="M24,14 C30,14 34,18 34,24 C34,32 28,36 24,36 C20,36 14,32 14,24 C14,18 18,14 24,14Z" fill="#8FA88A" opacity="0.15" />
        <path d="M20,20 C22,18 26,18 28,20 C30,22 30,26 28,28 C26,30 22,30 20,28 C18,26 18,22 20,20Z" fill="#8FA88A" opacity="0.3" />
      </svg>
    ),
    label: 'Endometriosis',
    title: 'Endometriosis',
    description:
      'Living with chronic pain, exhaustion, and a body that feels unpredictable. You deserve more than being told to "just manage it."',
    color: 'from-sage-muted to-sage-light',
    accent: '#8FA88A',
  },
  {
    id: 'thyroid',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
        <path d="M18,28 C18,22 21,16 24,14 C27,16 30,22 30,28 C30,34 27,38 24,38 C21,38 18,34 18,28Z" stroke="#C4998F" strokeWidth="1" fill="none" />
        <path d="M24,14 L24,10" stroke="#C4998F" strokeWidth="1" strokeLinecap="round" />
        <path d="M14,24 C16,22 18,20 18,20" stroke="#C4998F" strokeWidth="1" strokeLinecap="round" />
        <path d="M34,24 C32,22 30,20 30,20" stroke="#C4998F" strokeWidth="1" strokeLinecap="round" />
        <circle cx="24" cy="28" r="4" fill="#C4998F" opacity="0.25" />
        <circle cx="24" cy="28" r="2" fill="#C4998F" opacity="0.4" />
      </svg>
    ),
    label: 'Thyroid',
    title: 'Thyroid Imbalance',
    description:
      'Unexplained fatigue, brain fog, weight fluctuations, and mood shifts. Whether hypo or hyper, your thyroid is asking for deeper support.',
    color: 'from-blush-muted to-linen',
    accent: '#C4998F',
  },
  {
    id: 'trauma',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
        <path d="M24,38 C24,38 10,28 10,20 C10,14 16,10 24,14 C32,10 38,14 38,20 C38,28 24,38 24,38Z" stroke="#A69585" strokeWidth="1" fill="none" />
        <path d="M24,14 C24,14 18,18 18,24 C18,28 21,32 24,34 C27,32 30,28 30,24 C30,18 24,14 24,14Z" fill="#A69585" opacity="0.2" />
        <path d="M24,20 L24,30" stroke="#A69585" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
        <path d="M20,24 L28,24" stroke="#A69585" strokeWidth="1" strokeLinecap="round" opacity="0.5" />
      </svg>
    ),
    label: 'Trauma',
    title: 'Body & Emotional Trauma',
    description:
      'When your body holds what your mind has been through. Healing trauma means addressing both the story and the soma.',
    color: 'from-linen to-linen-dark',
    accent: '#A69585',
  },
  {
    id: 'nervous',
    icon: (
      <svg viewBox="0 0 48 48" fill="none" className="w-8 h-8">
        <path d="M24,8 C24,8 32,16 32,26 C32,34 28,40 24,40 C20,40 16,34 16,26 C16,16 24,8 24,8Z" stroke="#8FA88A" strokeWidth="1" fill="none" />
        <path d="M16,24 L20,20 L24,28 L28,16 L32,24" stroke="#8FA88A" strokeWidth="1" fill="none" strokeLinecap="round" strokeLinejoin="round" opacity="0.6" />
      </svg>
    ),
    label: 'Nervous System',
    title: 'Nervous System Dysregulation',
    description:
      'Always anxious, always on edge, or completely shut down. Regulating your nervous system is the foundation of all healing.',
    color: 'from-sage-muted to-sage-light',
    accent: '#8FA88A',
  },
]

export function ForYou() {
  const [activeCard, setActiveCard] = useState<string | null>(null)

  return (
    <section id="for-you" className="py-section-lg bg-warm-white">
      <div className="container-site">
        {/* Header */}
        <div className="max-w-2xl mb-16 md:mb-20">
          <motion.div
            className="flex items-center gap-3 mb-5"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="w-8 h-px bg-blush" />
            <span className="text-label text-blush">Created For You</span>
          </motion.div>

          <motion.h2
            className="font-display font-light text-brown-deep mb-5"
            style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          >
            Healing made for{' '}
            <span className="font-display italic text-blush">your</span>{' '}body
          </motion.h2>

          <motion.p
            className="font-body text-body-lg text-brown-light font-light"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}
          >
            We specialise in five interconnected areas of women&apos;s health,
            because true healing doesn&apos;t exist in isolation.
          </motion.p>
        </div>

        {/* Conditions Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 lg:gap-5">
          {conditions.map((condition, i) => (
            <motion.div
              key={condition.id}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{
                duration: 0.8,
                delay: i * 0.1,
                ease: [0.16, 1, 0.3, 1],
              }}
              onHoverStart={() => setActiveCard(condition.id)}
              onHoverEnd={() => setActiveCard(null)}
              className={`group relative flex flex-col p-6 rounded-lg card-hover cursor-pointer border border-transparent transition-all duration-500 ${
                activeCard === condition.id
                  ? 'border-linen-dark shadow-medium'
                  : 'border-transparent'
              } bg-gradient-to-br ${condition.color}`}
            >
              {/* Icon */}
              <div className="mb-4 opacity-80">{condition.icon}</div>

              {/* Label pill */}
              <span
                className="text-label text-[0.62rem] mb-3 inline-block px-2.5 py-1 rounded-full"
                style={{
                  color: condition.accent,
                  backgroundColor: `${condition.accent}18`,
                }}
              >
                {condition.label}
              </span>

              {/* Title */}
              <h3 className="font-display font-light text-brown-deep text-xl md:text-2xl mb-3 leading-tight">
                {condition.title}
              </h3>

              {/* Description */}
              <p className="font-body text-body-sm text-brown-light font-light leading-relaxed flex-1">
                {condition.description}
              </p>

              {/* Arrow */}
              <motion.div
                className="flex items-center gap-2 mt-5 pt-4 border-t border-white/40"
                initial={{ opacity: 0 }}
                animate={{ opacity: activeCard === condition.id ? 1 : 0 }}
                transition={{ duration: 0.3 }}
              >
                <span className="text-label text-[0.62rem]" style={{ color: condition.accent }}>
                  Learn More
                </span>
                <svg viewBox="0 0 16 16" className="w-3 h-3" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke={condition.accent} strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </motion.div>
            </motion.div>
          ))}
        </div>

        {/* Bottom statement */}
        <motion.div
          className="flex flex-col sm:flex-row items-start sm:items-center gap-5 mt-14 p-7 bg-brown-deep/5 rounded-lg border border-linen-dark"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex-1">
            <p className="font-body text-body-md text-brown-medium font-light leading-relaxed">
              <span className="font-display italic text-display-sm text-brown-deep font-light">"</span>
              I spent years being told my results were &quot;normal&quot;. Quiet Body Healing was the
              first place that looked at the whole picture.
              <span className="font-display italic text-display-sm text-brown-deep font-light">"</span>
            </p>
            <span className="text-label text-taupe text-[0.62rem] mt-2 block">— Sarah M., PCOS + Thyroid</span>
          </div>
          <button
            onClick={() => document.querySelector('#programs')?.scrollIntoView({ behavior: 'smooth' })}
            className="shrink-0 px-6 py-3 bg-brown-deep text-warm-white text-label text-[0.7rem] hover:bg-blush transition-colors duration-400 rounded-sm whitespace-nowrap"
          >
            Begin Your Journey
          </button>
        </motion.div>
      </div>
    </section>
  )
}
