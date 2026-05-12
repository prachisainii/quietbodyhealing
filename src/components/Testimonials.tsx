'use client'

import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const testimonials = [
  {
    id: 1,
    quote:
      'I spent years being dismissed by doctors and told my labs were "normal." Quiet Body Healing gave me the first real answers I\'d ever received — and the first full month of restorative sleep.',
    name: 'Sarah M.',
    condition: 'PCOS + Thyroid',
    initials: 'SM',
    gradient: 'from-blush to-blush-light',
    stars: 5,
  },
  {
    id: 2,
    quote:
      'I was skeptical of anything outside traditional medicine. But the combination of science and softness here changed everything. My cycles are regular for the first time in seven years.',
    name: 'Maya L.',
    condition: 'Endometriosis',
    initials: 'ML',
    gradient: 'from-sage to-sage-light',
    stars: 5,
  },
  {
    id: 3,
    quote:
      'After my endometriosis diagnosis, I felt so alone and scared. The Circle became my lifeline. I finally felt understood by women who actually knew what I was going through.',
    name: 'Priya K.',
    condition: 'Endometriosis + Trauma',
    initials: 'PK',
    gradient: 'from-taupe to-linen',
    stars: 5,
  },
  {
    id: 4,
    quote:
      'The nervous system work was something I had never encountered before. I didn\'t realise my body had been in survival mode for over a decade. Six weeks in and I feel like myself again.',
    name: 'Emma R.',
    condition: 'Nervous System + PCOS',
    initials: 'ER',
    gradient: 'from-blush-light to-warm-white',
    stars: 5,
  },
  {
    id: 5,
    quote:
      'What struck me most was being seen as a whole person — not a list of symptoms. The approach here is so different from anything I had tried, and the results speak for themselves.',
    name: 'Jade W.',
    condition: 'Thyroid + Anxiety',
    initials: 'JW',
    gradient: 'from-sage-light to-cream',
    stars: 5,
  },
]

function StarRating({ count }: { count: number }) {
  return (
    <div className="flex gap-1">
      {Array.from({ length: count }).map((_, i) => (
        <svg key={i} viewBox="0 0 12 12" className="w-3 h-3" fill="#C4998F">
          <path d="M6,0.5 L7.5,4.5 L12,4.8 L8.8,7.8 L9.8,12 L6,9.8 L2.2,12 L3.2,7.8 L0,4.8 L4.5,4.5Z" />
        </svg>
      ))}
    </div>
  )
}

export function Testimonials() {
  const [active, setActive] = useState(0)
  const [direction, setDirection] = useState(1)
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null)

  const startTimer = () => {
    timerRef.current = setInterval(() => {
      setDirection(1)
      setActive((prev) => (prev + 1) % testimonials.length)
    }, 6000)
  }

  useEffect(() => {
    startTimer()
    return () => { if (timerRef.current) clearInterval(timerRef.current) }
  }, [])

  const goTo = (index: number) => {
    if (timerRef.current) clearInterval(timerRef.current)
    setDirection(index > active ? 1 : -1)
    setActive(index)
    startTimer()
  }

  const next = () => goTo((active + 1) % testimonials.length)
  const prev = () => goTo((active - 1 + testimonials.length) % testimonials.length)

  const current = testimonials[active]

  return (
    <section id="testimonials" className="py-section-xl bg-warm-white overflow-hidden">
      <div className="container-site">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 md:mb-16">
          <div>
            <motion.div
              className="flex items-center gap-3 mb-5"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="w-8 h-px bg-blush" />
              <span className="text-label text-blush">Stories of Healing</span>
            </motion.div>

            <motion.h2
              className="font-display font-light text-brown-deep"
              style={{ fontSize: 'clamp(2.4rem, 4.5vw, 4.5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            >
              Women who came{' '}
              <span className="font-display italic text-blush">home</span>
            </motion.h2>
          </div>

          {/* Navigation arrows */}
          <div className="flex items-center gap-3">
            <button
              onClick={prev}
              className="w-11 h-11 rounded-full border border-linen-dark flex items-center justify-center hover:border-blush hover:bg-blush-muted transition-all duration-400 group"
              aria-label="Previous testimonial"
            >
              <svg viewBox="0 0 16 16" className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" fill="none">
                <path d="M10 4l-4 4 4 4" stroke="#6B4E3D" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </button>
            <button
              onClick={next}
              className="w-11 h-11 rounded-full border border-linen-dark flex items-center justify-center hover:border-blush hover:bg-blush-muted transition-all duration-400 group"
              aria-label="Next testimonial"
            >
              <svg viewBox="0 0 16 16" className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" fill="none">
                <path d="M6 4l4 4-4 4" stroke="#6B4E3D" strokeWidth="1.2" strokeLinecap="round" />
              </svg>
            </button>
          </div>
        </div>

        {/* Main testimonial */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left: Large quote */}
          <div className="lg:col-span-7">
            <AnimatePresence mode="wait" custom={direction}>
              <motion.div
                key={active}
                custom={direction}
                initial={{ opacity: 0, x: direction * 40, filter: 'blur(8px)' }}
                animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
                exit={{ opacity: 0, x: direction * -40, filter: 'blur(8px)' }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-8"
              >
                {/* Opening quote mark */}
                <div
                  className="font-display font-light leading-none"
                  style={{ fontSize: 'clamp(6rem, 12vw, 10rem)', color: '#E8D5D0', lineHeight: 0.8 }}
                >
                  "
                </div>

                <blockquote
                  className="font-display font-light text-brown-deep"
                  style={{ fontSize: 'clamp(1.3rem, 2.5vw, 2rem)', lineHeight: '1.5', letterSpacing: '-0.01em' }}
                >
                  {current.quote}
                </blockquote>

                {/* Attribution */}
                <div className="flex items-center gap-4 pt-4 border-t border-linen-dark">
                  {/* Avatar */}
                  <div
                    className={`w-12 h-12 rounded-full flex items-center justify-center text-warm-white font-body text-sm font-medium shrink-0 bg-gradient-to-br ${current.gradient}`}
                  >
                    {current.initials}
                  </div>
                  <div>
                    <p className="font-body text-body-sm font-medium text-brown-deep">{current.name}</p>
                    <p className="text-label text-taupe text-[0.62rem] mt-0.5">{current.condition}</p>
                  </div>
                  <div className="ml-auto">
                    <StarRating count={current.stars} />
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Right: Testimonial cards stack */}
          <div className="lg:col-span-5 flex flex-col gap-3">
            {testimonials.map((t, i) => (
              <motion.button
                key={t.id}
                onClick={() => goTo(i)}
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className={`text-left p-4 rounded-lg border transition-all duration-400 group ${
                  i === active
                    ? 'border-blush/50 bg-blush-muted shadow-soft'
                    : 'border-linen-dark bg-warm-white hover:border-blush/30 hover:bg-blush-muted/30'
                }`}
              >
                <div className="flex items-center gap-3 mb-1.5">
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center text-warm-white text-[0.6rem] font-body font-medium shrink-0 bg-gradient-to-br ${t.gradient}`}
                  >
                    {t.initials}
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-body text-body-sm font-medium text-brown-deep truncate">{t.name}</p>
                    <p className="text-label text-taupe text-[0.58rem]">{t.condition}</p>
                  </div>
                  {i === active && (
                    <div className="w-1.5 h-1.5 rounded-full bg-blush shrink-0" />
                  )}
                </div>
                <p className="font-body text-body-sm text-brown-light font-light line-clamp-2 pl-10">
                  {t.quote}
                </p>
              </motion.button>
            ))}
          </div>
        </div>

        {/* Progress dots */}
        <div className="flex items-center justify-center gap-2.5 mt-10">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`rounded-full transition-all duration-400 ${
                i === active ? 'w-6 h-1.5 bg-blush' : 'w-1.5 h-1.5 bg-linen-dark hover:bg-taupe'
              }`}
              aria-label={`Go to testimonial ${i + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
