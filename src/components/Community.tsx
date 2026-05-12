'use client'

import { useState } from 'react'
import { motion } from 'framer-motion'

export function Community() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [focused, setFocused] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email) {
      setSubmitted(true)
    }
  }

  return (
    <section id="community" className="py-section-xl bg-brown-deep grain-overlay overflow-hidden relative">
      {/* Background orbs */}
      <div
        className="absolute top-0 left-1/4 w-96 h-96 rounded-full opacity-10 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #C4998F, transparent)' }}
      />
      <div
        className="absolute bottom-0 right-1/4 w-72 h-72 rounded-full opacity-8 blur-3xl pointer-events-none"
        style={{ background: 'radial-gradient(circle, #8FA88A, transparent)' }}
      />

      <div className="container-narrow relative z-10">
        {/* Decorative botanical */}
        <motion.div
          className="flex justify-center mb-10"
          initial={{ opacity: 0, scale: 0.8 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
        >
          <svg viewBox="0 0 80 80" className="w-16 h-16 opacity-40" fill="none">
            <circle cx="40" cy="40" r="35" stroke="#C4998F" strokeWidth="0.5" />
            <path d="M40,10 C50,20 55,30 40,40 C25,30 30,20 40,10Z" fill="#C4998F" opacity="0.4" />
            <path d="M70,40 C60,50 50,55 40,40 C50,25 60,30 70,40Z" fill="#8FA88A" opacity="0.4" />
            <path d="M40,70 C30,60 25,50 40,40 C55,50 50,60 40,70Z" fill="#C4998F" opacity="0.4" />
            <path d="M10,40 C20,30 30,25 40,40 C30,55 20,50 10,40Z" fill="#8FA88A" opacity="0.4" />
            <circle cx="40" cy="40" r="5" fill="#C4998F" opacity="0.5" />
          </svg>
        </motion.div>

        {/* Heading */}
        <motion.div
          className="flex items-center justify-center gap-3 mb-6"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="w-8 h-px bg-blush/50" />
          <span className="text-label text-blush/70">The Quiet Letters</span>
          <div className="w-8 h-px bg-blush/50" />
        </motion.div>

        <motion.h2
          className="font-display font-light text-warm-white text-center mb-5"
          style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
        >
          Join the{' '}
          <span className="font-display italic text-blush">Quiet</span>
        </motion.h2>

        <motion.p
          className="font-body text-body-lg text-warm-white/55 font-light text-center max-w-lg mx-auto mb-10 leading-relaxed"
          initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }}
          whileInView={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          Weekly letters on healing, hormones, and coming home to your body.
          No noise. No overwhelm. Just softness, science, and stories for women like you.
        </motion.p>

        {/* Form */}
        <motion.div
          className="max-w-md mx-auto"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          {submitted ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-8"
            >
              <div className="w-12 h-12 rounded-full bg-blush/20 flex items-center justify-center mx-auto mb-4">
                <svg viewBox="0 0 24 24" className="w-5 h-5" fill="none">
                  <path d="M5 12l5 5L20 7" stroke="#C4998F" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <p className="font-display text-2xl font-light text-warm-white mb-2">
                Welcome to the Quiet
              </p>
              <p className="font-body text-body-sm text-warm-white/50 font-light">
                Your first letter arrives this week.
              </p>
            </motion.div>
          ) : (
            <form onSubmit={handleSubmit} className="relative">
              <div
                className={`flex items-center gap-3 p-2 pl-5 rounded-sm border transition-all duration-400 ${
                  focused
                    ? 'border-blush/70 bg-warm-white/10'
                    : 'border-warm-white/15 bg-warm-white/5'
                }`}
              >
                <svg viewBox="0 0 20 20" className="w-4 h-4 text-warm-white/40 shrink-0" fill="none">
                  <path d="M2 5l8 6 8-6M2 5v11a1 1 0 001 1h14a1 1 0 001-1V5" stroke="currentColor" strokeWidth="1" strokeLinecap="round" />
                </svg>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onFocus={() => setFocused(true)}
                  onBlur={() => setFocused(false)}
                  placeholder="Your email address"
                  required
                  className="flex-1 bg-transparent font-body text-body-sm text-warm-white placeholder:text-warm-white/30 outline-none min-w-0 py-2"
                  style={{ fontSize: 'clamp(0.85rem, 1.2vw, 1rem)' }}
                />
                <button
                  type="submit"
                  className="shrink-0 px-6 py-2.5 bg-blush text-warm-white text-label text-[0.7rem] hover:bg-blush/80 transition-colors duration-400 rounded-sm"
                >
                  Subscribe
                </button>
              </div>
              <p className="text-label text-warm-white/25 text-[0.58rem] text-center mt-3">
                No spam. Unsubscribe anytime. Your privacy is sacred to us.
              </p>
            </form>
          )}
        </motion.div>

        {/* What you'll receive */}
        <motion.div
          className="grid grid-cols-1 sm:grid-cols-3 gap-5 mt-14 pt-10 border-t border-warm-white/10"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.9, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          {[
            { title: 'Healing Letters', desc: 'Thoughtful weekly emails on hormones, healing, and nervous system care.' },
            { title: 'Real Stories', desc: 'Honest conversations with women navigating the same path you\'re on.' },
            { title: 'Gentle Practices', desc: 'Simple, actionable tools you can integrate into your daily routine.' },
          ].map((item, i) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.6 + i * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="flex flex-col items-center text-center gap-2"
            >
              <div className="w-1 h-4 bg-blush/50 mb-1" />
              <p className="font-display font-light text-warm-white text-lg">{item.title}</p>
              <p className="font-body text-body-sm text-warm-white/40 font-light leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
