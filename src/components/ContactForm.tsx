'use client'

import { useEffect, useId, useRef, useState } from 'react'
import { MailIcon, PhoneIcon, CheckIcon } from './icons'

const CONDITION_OPTIONS = [
  { value: 'pcos', label: 'PCOS' },
  { value: 'endometriosis', label: 'Endometriosis' },
  { value: 'thyroid', label: 'Thyroid' },
  { value: 'emotional', label: 'Emotional Wellness' },
  { value: 'other', label: 'Other / Not sure yet' },
] as const

export function ContactForm() {
  const nameId = useId()
  const emailId = useId()
  const phoneId = useId()
  const dayId = useId()
  const conditionId = useId()
  const subId = useId()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    day: '',
    condition: '',
    subscribe: true,
  })

  const inputStyle = {
    fontFamily: 'var(--font-dm-sans), DM Sans, sans-serif',
    fontSize: '17px',
    color: '#1a1a1a',
    background: 'transparent',
    width: '100%',
    border: 'none',
    outline: 'none',
    paddingTop: '14px',
    paddingBottom: '18px',
  }

  const fieldRowStyle = {
    borderBottom: '1px solid rgba(193,107,98,0.4)',
    width: '100%',
    transition: 'border-color 0.4s var(--ease-smooth)',
  }

  return (
    <section
      id="contact"
      className="overflow-hidden"
      style={{
        backgroundColor: '#fffcfb',
        padding: 'clamp(80px, 14vw, 160px) clamp(24px, 6vw, 80px)',
      }}
    >
      <div className="container-site">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_500px] gap-12 lg:gap-24 items-start">
          {/* LEFT */}
          <div className="reveal-on-scroll flex flex-col gap-10">
            <div>
              <p
                className="font-sans mb-5"
                style={{
                  fontSize: '13px',
                  color: '#c16b62',
                  letterSpacing: '0.22em',
                  textTransform: 'uppercase',
                }}
              >
                Let&apos;s begin
              </p>
              <h2
                style={{
                  fontFamily: "'Ogg', Georgia, serif",
                  fontWeight: 300,
                  fontSize: 'clamp(36px, 4.5vw, 60px)',
                  lineHeight: 1.18,
                  letterSpacing: '-0.02em',
                  color: '#1a1a1a',
                }}
              >
                Tell us what
                <br />
                your body has
                <br />
                been{' '}
                <span
                  style={{
                    fontFamily: "'Hermitage', Georgia, serif",
                    fontStyle: 'oblique',
                    color: '#c16b62',
                  }}
                >
                  carrying.
                </span>
              </h2>
              <p
                className="font-sans mt-6"
                style={{
                  fontSize: '16px',
                  color: '#6b5a54',
                  lineHeight: 1.65,
                  maxWidth: '38ch',
                }}
              >
                Fill this in and we&rsquo;ll reach out within 24 hours to schedule your call. We read every message.
              </p>
            </div>

            <div className="h-px w-full" style={{ backgroundColor: 'rgba(193,107,98,0.4)' }} />

            <div className="flex flex-col gap-4">
              <a
                href="mailto:hello@quietbodyhealing.com"
                className="font-sans flex gap-3 items-center hover:opacity-70 transition-opacity"
                style={{ fontSize: '16px', color: '#c16b62' }}
              >
                <MailIcon size={20} color="#c16b62" />
                hello@quietbodyhealing.com
              </a>
              <a
                href="tel:+919729566445"
                className="font-sans flex gap-3 items-center hover:opacity-70 transition-opacity"
                style={{ fontSize: '16px', color: '#c16b62' }}
              >
                <PhoneIcon size={20} color="#c16b62" />
                +91 97295 66445
              </a>
            </div>

            <p
              className="font-sans"
              style={{
                fontSize: '13px',
                color: '#6b5a54',
                fontStyle: 'italic',
                maxWidth: '380px',
                lineHeight: 1.55,
              }}
            >
              We are not doctors. We are guides, witnesses, and fellow travellers on the path back to yourself.
            </p>
          </div>

          {/* RIGHT — form */}
          <form
            onSubmit={(e) => e.preventDefault()}
            className="reveal-on-scroll flex flex-col gap-7"
            style={{ transitionDelay: '160ms' }}
            noValidate
          >
            <Field id={nameId} label="Your Name" required>
              <div style={fieldRowStyle}>
                <input
                  id={nameId}
                  type="text"
                  required
                  placeholder="What shall we call you?"
                  style={inputStyle}
                  value={formData.name}
                  onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                />
              </div>
            </Field>

            <Field id={emailId} label="Email Address" required>
              <div style={fieldRowStyle}>
                <input
                  id={emailId}
                  type="email"
                  required
                  placeholder="Where can we send your call confirmation?"
                  style={inputStyle}
                  value={formData.email}
                  onChange={(e) => setFormData(p => ({ ...p, email: e.target.value }))}
                />
              </div>
            </Field>

            <Field id={phoneId} label="Phone Number" required>
              <div style={fieldRowStyle}>
                <input
                  id={phoneId}
                  type="tel"
                  required
                  placeholder="+91 — we'll only call when you ask us to"
                  style={inputStyle}
                  value={formData.phone}
                  onChange={(e) => setFormData(p => ({ ...p, phone: e.target.value }))}
                />
              </div>
            </Field>

            <Field id={dayId} label="What day works best?">
              <div style={fieldRowStyle}>
                <input
                  id={dayId}
                  type="text"
                  placeholder="Whenever feels least rushed"
                  style={inputStyle}
                  value={formData.day}
                  onChange={(e) => setFormData(p => ({ ...p, day: e.target.value }))}
                />
              </div>
            </Field>

            <Field id={conditionId} label="What would you like support with?" required>
              <ConditionSelect
                id={conditionId}
                value={formData.condition}
                onChange={(v) => setFormData((p) => ({ ...p, condition: v }))}
                inputStyle={inputStyle}
                fieldRowStyle={fieldRowStyle}
              />
            </Field>

            {/* Custom thin checkbox */}
            <div className="flex gap-3 items-start mt-1">
              <button
                type="button"
                role="checkbox"
                aria-checked={formData.subscribe}
                aria-labelledby={subId}
                onClick={() => setFormData(p => ({ ...p, subscribe: !p.subscribe }))}
                className="shrink-0 mt-0.5 flex items-center justify-center transition-all duration-300"
                style={{
                  width: 18,
                  height: 18,
                  border: '1px solid #c16b62',
                  backgroundColor: formData.subscribe ? '#c16b62' : 'transparent',
                  cursor: 'pointer',
                  borderRadius: '2px',
                }}
              >
                {formData.subscribe && <CheckIcon size={11} color="#ffffff" />}
              </button>
              <label
                id={subId}
                htmlFor={subId}
                onClick={() => setFormData(p => ({ ...p, subscribe: !p.subscribe }))}
                className="font-sans flex-1 cursor-pointer"
                style={{ fontSize: '14px', color: '#6b5a54', lineHeight: 1.55 }}
              >
                Send me letters, gently. Notes on hormonal healing, the body, and what we&rsquo;re learning.
              </label>
            </div>

            <button
              type="submit"
              className="btn-primary justify-center"
              style={{ width: '100%', marginTop: '8px' }}
            >
              Send my story
              <span className="btn-arrow">→</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}

function Field({
  id,
  label,
  required,
  children,
}: {
  id: string
  label: string
  required?: boolean
  children: React.ReactNode
}) {
  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor={id}
        className="font-sans"
        style={{
          fontSize: '12px',
          color: '#1a1a1a',
          letterSpacing: '0.2em',
          textTransform: 'uppercase',
        }}
      >
        {label}
        {required && <span style={{ color: '#c16b62' }} aria-hidden="true"> *</span>}
      </label>
      {children}
    </div>
  )
}

function ConditionSelect({
  id,
  value,
  onChange,
  inputStyle,
  fieldRowStyle,
}: {
  id: string
  value: string
  onChange: (v: string) => void
  inputStyle: React.CSSProperties
  fieldRowStyle: React.CSSProperties
}) {
  const [open, setOpen] = useState(false)
  const [activeIdx, setActiveIdx] = useState(-1)
  const containerRef = useRef<HTMLDivElement>(null)

  const selected = CONDITION_OPTIONS.find((o) => o.value === value)

  // Close on outside click + Escape
  useEffect(() => {
    if (!open) return
    const onDocClick = (e: MouseEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setOpen(false)
      }
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false)
    }
    document.addEventListener('mousedown', onDocClick)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('mousedown', onDocClick)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={containerRef} className="relative">
      <button
        id={id}
        type="button"
        role="combobox"
        aria-haspopup="listbox"
        aria-expanded={open}
        aria-controls={`${id}-list`}
        onClick={() => setOpen((o) => !o)}
        onKeyDown={(e) => {
          if (e.key === 'ArrowDown') {
            e.preventDefault()
            setOpen(true)
            setActiveIdx((i) => Math.min(CONDITION_OPTIONS.length - 1, i + 1))
          } else if (e.key === 'ArrowUp') {
            e.preventDefault()
            setOpen(true)
            setActiveIdx((i) => Math.max(0, i - 1))
          } else if (e.key === 'Enter' && open && activeIdx >= 0) {
            e.preventDefault()
            onChange(CONDITION_OPTIONS[activeIdx].value)
            setOpen(false)
          }
        }}
        style={{
          ...inputStyle,
          // Explicit bottom border so it matches the other fields — inputStyle
          // sets `border: none` which would otherwise wipe fieldRowStyle's
          // borderBottom when spread together.
          borderBottom: '1px solid rgba(193,107,98,0.4)',
          transition: 'border-color 0.4s var(--ease-smooth)',
          cursor: 'pointer',
          textAlign: 'left',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: '8px',
        }}
      >
        <span style={{ color: selected ? '#1a1a1a' : '#9a8b86' }}>
          {selected ? selected.label : 'Select your condition'}
        </span>
        <span
          aria-hidden="true"
          style={{
            display: 'inline-block',
            transition: 'transform 0.3s var(--ease-smooth)',
            transform: open ? 'rotate(180deg)' : 'rotate(0deg)',
            color: '#c16b62',
            marginLeft: 'auto',
          }}
        >
          <svg width="14" height="8" viewBox="0 0 14 8" fill="none" stroke="currentColor" strokeWidth="1.4">
            <path d="M1 1l6 6 6-6" />
          </svg>
        </span>
      </button>

      {open && (
        <ul
          id={`${id}-list`}
          role="listbox"
          className="absolute left-0 right-0 z-20 mt-1"
          style={{
            backgroundColor: '#ffffff',
            border: '1px solid rgba(193,107,98,0.4)',
            boxShadow: '0 18px 40px -20px rgba(56,10,6,0.18)',
            padding: '6px 0',
            maxHeight: '260px',
            overflowY: 'auto',
          }}
        >
          {CONDITION_OPTIONS.map((opt, i) => {
            const isSelected = opt.value === value
            const isActive = i === activeIdx
            return (
              <li
                key={opt.value}
                role="option"
                aria-selected={isSelected}
                onMouseEnter={() => setActiveIdx(i)}
                onClick={() => {
                  onChange(opt.value)
                  setOpen(false)
                }}
                style={{
                  padding: '12px 18px',
                  fontFamily: 'var(--font-dm-sans), DM Sans, sans-serif',
                  fontSize: '15px',
                  cursor: 'pointer',
                  color: isSelected ? '#c16b62' : '#1a1a1a',
                  backgroundColor: isActive ? '#fff0ee' : 'transparent',
                  transition: 'background-color 0.2s var(--ease-smooth), color 0.2s var(--ease-smooth)',
                }}
              >
                {opt.label}
              </li>
            )
          })}
        </ul>
      )}
    </div>
  )
}
