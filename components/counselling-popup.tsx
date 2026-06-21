'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, Loader2, X } from 'lucide-react'

/* ─── Constants ──────────────────────────────────────────── */

const SESSION_KEY = 'cnc_counselling_shown'
const DELAY_MS = 2000

const COURSES = [
  'CCNA 200-301 Bootcamp',
  'CCNP Enterprise',
  'Network Security & Firewalls',
  'Cloud Networking on AWS',
  'Palo Alto PCNSE',
  'Fortinet NSE',
  'CCIE Track',
  'Network Engineer Path',
  'Security Engineer Path',
  'Cloud Engineer Path',
  'Data Center Pro',
  'Wireless Engineer',
  'ISP & WAN Architect',
  "I'm Not Sure Yet",
]

const INITIAL_FORM = {
  name: '',
  phone: '',
  email: '',
  course: '',
}

type FormData = typeof INITIAL_FORM
type Errors = Partial<Record<keyof FormData, string>>

/* ─── Validation ─────────────────────────────────────────── */

function validate(data: FormData): Errors {
  const errs: Errors = {}
  if (!data.name.trim()) errs.name = 'Full name is required.'
  if (!data.phone.trim()) {
    errs.phone = 'Mobile number is required.'
  } else if (!/^\+?[\d\s\-(]{7,15}$/.test(data.phone)) {
    errs.phone = 'Enter a valid phone number.'
  }
  if (!data.email.trim()) {
    errs.email = 'Email address is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errs.email = 'Enter a valid email address.'
  }
  if (!data.course) errs.course = 'Please select a course.'
  return errs
}

/* ─── Sub-components ─────────────────────────────────────── */

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1 text-[11px] font-medium text-red-400"
    >
      {msg}
    </motion.p>
  )
}

const BASE =
  'w-full rounded-xl border bg-white/5 px-4 py-2.5 text-sm text-foreground placeholder:text-muted-foreground/50 outline-none transition-all duration-200 focus:ring-2 focus:border-primary/50 focus:ring-primary/20'
const OK = 'border-white/10'
const ERR = 'border-red-400/60 focus:border-red-400/60 focus:ring-red-400/20'

/* ─── Main Component ─────────────────────────────────────── */

export function CounsellingPopup() {
  const [visible, setVisible] = useState(false)
  const [form, setForm] = useState<FormData>({ ...INITIAL_FORM })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const overlayRef = useRef<HTMLDivElement>(null)
  const firstInputRef = useRef<HTMLInputElement>(null)

  /* Show after delay, only once per session */
  useEffect(() => {
    if (typeof window === 'undefined') return
    if (sessionStorage.getItem(SESSION_KEY)) return

    const timer = setTimeout(() => {
      setVisible(true)
      sessionStorage.setItem(SESSION_KEY, '1')
    }, DELAY_MS)

    return () => clearTimeout(timer)
  }, [])

  /* ESC to close */
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && visible) dismiss()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [visible])

  /* Body scroll lock */
  useEffect(() => {
    if (visible) {
      document.body.style.overflow = 'hidden'
      const t = setTimeout(() => firstInputRef.current?.focus(), 150)
      return () => {
        clearTimeout(t)
        document.body.style.overflow = ''
      }
    } else {
      document.body.style.overflow = ''
    }
  }, [visible])

  function dismiss() {
    setVisible(false)
  }

  function handleOverlayClick(e: React.MouseEvent) {
    if (e.target === overlayRef.current) dismiss()
  }

  function set(field: keyof FormData) {
    return (
      e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
    ) => {
      setForm((prev) => ({ ...prev, [field]: e.target.value }))
      if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
    }
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    await new Promise((r) => setTimeout(r, 1300))
    setSubmitting(false)
    setSubmitted(true)
  }

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          ref={overlayRef}
          key="counselling-overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-[200] flex items-center justify-center p-4 sm:p-6"
          style={{
            background: 'rgba(0,0,0,0.72)',
            backdropFilter: 'blur(14px)',
            WebkitBackdropFilter: 'blur(14px)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Free Career Counselling"
        >
          <motion.div
            key="counselling-card"
            initial={{ opacity: 0, scale: 0.9, y: 28 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ type: 'spring', stiffness: 320, damping: 28 }}
            className="relative w-full max-w-md overflow-hidden rounded-3xl border border-white/10 shadow-2xl"
            style={{
              background:
                'linear-gradient(145deg, rgba(15,23,42,0.97) 0%, rgba(10,16,32,0.99) 100%)',
              boxShadow:
                '0 0 0 1px oklch(0.68 0.18 248 / 18%), 0 40px 90px -16px rgba(0,0,0,0.7), 0 0 80px -24px oklch(0.68 0.18 248 / 22%)',
            }}
          >
            {/* Top gradient accent bar */}
            <div className="h-[3px] w-full bg-gradient-to-r from-primary via-violet-500 to-cyan-400" />

            {/* Close button */}
            <button
              type="button"
              aria-label="Close popup"
              onClick={dismiss}
              className="absolute right-4 top-5 flex size-8 items-center justify-center rounded-full bg-white/8 text-foreground/60 transition-all duration-200 hover:bg-white/15 hover:text-foreground hover:scale-105 active:scale-95"
            >
              <X className="size-4" />
            </button>

            {/* Header */}
            <div className="px-6 pb-4 pt-5">
              {/* Eyebrow badge */}
              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary mb-3">
                🎓 100% Free · No Obligation
              </span>

              <h2 className="text-xl font-extrabold tracking-tight leading-tight sm:text-2xl">
                Get Free Career{' '}
                <span className="bg-gradient-to-r from-primary to-violet-400 bg-clip-text text-transparent">
                  Counselling
                </span>
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                Fill the form and our experts will help you choose the right
                networking career path.
              </p>
            </div>

            {/* Divider */}
            <div className="mx-6 h-px bg-white/6" />

            {/* Body */}
            <div className="px-6 pb-6 pt-4">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ── Success ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 280, damping: 24 }}
                    className="flex flex-col items-center gap-4 py-8 text-center"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-2xl" />
                      <div className="relative flex size-16 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30">
                        <CheckCircle2 className="size-8 text-emerald-400" strokeWidth={1.5} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-lg font-extrabold">You're All Set!</h3>
                      <p className="mt-1.5 text-sm text-muted-foreground max-w-[260px] mx-auto leading-relaxed">
                        Thank you! Our team will contact you shortly.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={dismiss}
                      className="mt-1 rounded-xl bg-primary px-8 py-2.5 text-sm font-bold text-primary-foreground transition-all duration-200 hover:opacity-90 active:scale-95"
                    >
                      Done
                    </button>
                  </motion.div>
                ) : (
                  /* ── Form ── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    noValidate
                    className="flex flex-col gap-3"
                  >
                    {/* Full Name */}
                    <div>
                      <label className="block text-xs font-semibold tracking-wide text-foreground/75 mb-1.5">
                        Full Name <span className="text-red-400">*</span>
                      </label>
                      <input
                        ref={firstInputRef}
                        id="cp-name"
                        type="text"
                        autoComplete="name"
                        placeholder="e.g. Rahul Sharma"
                        value={form.name}
                        onChange={set('name')}
                        className={`${BASE} ${errors.name ? ERR : OK}`}
                      />
                      <FieldError msg={errors.name} />
                    </div>

                    {/* Mobile */}
                    <div>
                      <label className="block text-xs font-semibold tracking-wide text-foreground/75 mb-1.5">
                        Mobile Number <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="cp-phone"
                        type="tel"
                        autoComplete="tel"
                        placeholder="+91 98765 43210"
                        value={form.phone}
                        onChange={set('phone')}
                        className={`${BASE} ${errors.phone ? ERR : OK}`}
                      />
                      <FieldError msg={errors.phone} />
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-xs font-semibold tracking-wide text-foreground/75 mb-1.5">
                        Email Address <span className="text-red-400">*</span>
                      </label>
                      <input
                        id="cp-email"
                        type="email"
                        autoComplete="email"
                        placeholder="you@example.com"
                        value={form.email}
                        onChange={set('email')}
                        className={`${BASE} ${errors.email ? ERR : OK}`}
                      />
                      <FieldError msg={errors.email} />
                    </div>

                    {/* Course */}
                    <div className="relative">
                      <label className="block text-xs font-semibold tracking-wide text-foreground/75 mb-1.5">
                        Course Interested In <span className="text-red-400">*</span>
                      </label>
                      <select
                        id="cp-course"
                        value={form.course}
                        onChange={set('course')}
                        className={`${BASE} ${errors.course ? ERR : OK} appearance-none cursor-pointer pr-10`}
                      >
                        <option value="" disabled>
                          Select a course…
                        </option>
                        {COURSES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                      <ChevronDown className="pointer-events-none absolute right-3 top-[calc(50%+10px)] size-4 text-muted-foreground" />
                      <FieldError msg={errors.course} />
                    </div>

                    {/* Privacy */}
                    <p className="text-[11px] text-muted-foreground/60 mt-0.5">
                      🔒 Your data is 100% secure and never shared with third parties.
                    </p>

                    {/* Actions */}
                    <div className="flex flex-col gap-2.5 mt-1">
                      {/* CTA */}
                      <button
                        type="submit"
                        disabled={submitting}
                        className="relative flex w-full items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary via-[oklch(0.65_0.2_260)] to-violet-500 px-6 py-3 text-sm font-bold text-white shadow-lg transition-all duration-200 hover:opacity-90 hover:shadow-primary/30 hover:shadow-[0_0_28px_-6px] active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {/* shimmer */}
                        <span className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/15 to-transparent animate-[shimmer_2s_infinite]" />
                        {submitting ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            Submitting…
                          </>
                        ) : (
                          '🚀 Book Free Counselling'
                        )}
                      </button>

                      {/* Secondary close */}
                      <button
                        type="button"
                        onClick={dismiss}
                        className="w-full rounded-xl border border-white/10 bg-white/5 px-6 py-2.5 text-sm font-semibold text-foreground/70 transition-all duration-200 hover:bg-white/10 hover:text-foreground active:scale-95"
                      >
                        Close
                      </button>
                    </div>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
