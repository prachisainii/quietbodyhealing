'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const faqs = [
  {
    q: 'What conditions do you work with?',
    a: 'We specialise in five interconnected areas: PCOS, endometriosis, thyroid imbalance (both hypo and hyperthyroid), emotional and body trauma, and nervous system dysregulation. Many women we work with present with more than one of these — which is why our holistic approach considers the whole picture.',
  },
  {
    q: 'Are you a medical practitioner?',
    a: 'I am a certified holistic health practitioner with training in functional nutrition and somatic therapy. While I work alongside medical treatment and can help interpret your lab results in context, I am not a doctor and do not diagnose, prescribe, or replace conventional medical care. We strongly encourage maintaining your relationship with your GP or specialist.',
  },
  {
    q: 'How long before I see results?',
    a: 'Most women notice meaningful shifts within the first 4–6 weeks — better sleep, calmer cycles, reduced brain fog, or a greater sense of groundedness. Full healing from complex hormonal or nervous system imbalances is a longer journey. We focus on sustainable, lasting change rather than quick fixes that fade.',
  },
  {
    q: 'What if I\'m already working with a doctor?',
    a: 'We actively encourage working with your medical team. Our approach is designed to complement, not replace, conventional care. Many of our clients work with both — and find that the two work beautifully together. We can help you understand your results, ask better questions, and support your body between appointments.',
  },
  {
    q: 'Is there a community aspect?',
    a: 'Yes — The Circle membership includes a private community of healing women, monthly live group sessions, a resource library, and weekly supportive prompts. Many women find the community to be one of the most powerful parts of their healing — the simple act of being understood by others who have lived the same experience.',
  },
  {
    q: 'I\'ve tried everything. Can this really help?',
    a: 'We hear this often, and we want you to know — your discouragement is completely valid. But "trying everything" in conventional medicine is different from addressing root causes holistically. We have supported women who had been suffering for over a decade and found shifts they\'d given up expecting. We cannot promise outcomes, but we promise to show up with full presence and care.',
  },
]

function FAQItem({ item, index }: { item: typeof faqs[0]; index: number }) {
  const [open, setOpen] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-40px' }}
      transition={{ duration: 0.6, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
      className="border-b border-linen-dark last:border-b-0"
    >
      <button
        onClick={() => setOpen(!open)}
        className="flex items-center justify-between w-full py-5 md:py-6 text-left group gap-4"
        aria-expanded={open}
      >
        <span
          className="font-body font-light text-brown-deep group-hover:text-blush transition-colors duration-300"
          style={{ fontSize: 'clamp(0.95rem, 1.5vw, 1.15rem)' }}
        >
          {item.q}
        </span>
        <div
          className={`shrink-0 w-7 h-7 rounded-full border flex items-center justify-center transition-all duration-400 ${
            open ? 'border-blush bg-blush' : 'border-linen-dark group-hover:border-blush'
          }`}
        >
          <svg
            viewBox="0 0 12 12"
            className={`w-3 h-3 transition-transform duration-400 ${open ? 'rotate-45' : 'rotate-0'}`}
            fill="none"
          >
            <path
              d="M6 2v8M2 6h8"
              stroke={open ? '#FDFAF5' : '#9B8576'}
              strokeWidth="1.2"
              strokeLinecap="round"
            />
          </svg>
        </div>
      </button>

      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden"
          >
            <p className="font-body text-body-md text-brown-light font-light leading-relaxed pb-6 max-w-2xl">
              {item.a}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export function FAQ() {
  return (
    <section id="faq" className="py-section-lg bg-warm-white">
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
          {/* Left: Header */}
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-24">
              <motion.div
                className="flex items-center gap-3 mb-5"
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className="w-8 h-px bg-blush" />
                <span className="text-label text-blush">Questions</span>
              </motion.div>

              <motion.h2
                className="font-display font-light text-brown-deep mb-5"
                style={{ fontSize: 'clamp(2rem, 4vw, 3.5rem)', lineHeight: '1.1', letterSpacing: '-0.02em' }}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.9, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
              >
                Common questions,{' '}
                <span className="font-display italic text-blush">honest answers</span>
              </motion.h2>

              <motion.p
                className="font-body text-body-md text-brown-light font-light leading-relaxed mb-8"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                Still wondering if this is right for you? We believe in full transparency.
              </motion.p>

              <motion.button
                onClick={() => document.querySelector('#community')?.scrollIntoView({ behavior: 'smooth' })}
                className="flex items-center gap-2.5 text-label text-[0.7rem] text-brown-medium hover:text-blush transition-colors duration-300 group"
                initial={{ opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: 0.4 }}
              >
                Have another question?
                <svg viewBox="0 0 16 16" className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform duration-300" fill="none">
                  <path d="M3 8h10M9 4l4 4-4 4" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
                </svg>
              </motion.button>
            </div>
          </div>

          {/* Right: Accordion */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-linen-dark border-t border-linen-dark">
              {faqs.map((item, i) => (
                <FAQItem key={item.q} item={item} index={i} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
