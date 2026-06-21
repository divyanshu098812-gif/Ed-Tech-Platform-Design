'use client'

import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { CheckCircle2, ChevronDown, Loader2, X } from 'lucide-react'
import { useEnroll } from '@/lib/enroll-context'

/* ─── Constants ─────────────────────────────────────── */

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
  'Other / Not Sure',
]

const QUALIFICATIONS = [
  'High School (10th)',
  'Intermediate (12th)',
  'Bachelor\'s Degree',
  'Master\'s Degree',
  'Diploma',
  'Working Professional',
  'Other',
]

const COUNTRIES = [
  'India',
  'United Arab Emirates',
  'Saudi Arabia',
  'United States',
  'United Kingdom',
  'Canada',
  'Australia',
  'Singapore',
  'Other',
]

const INITIAL_FORM = {
  name: '',
  email: '',
  phone: '',
  country: 'India',
  course: '',
  qualification: '',
  message: '',
}

type FormData = typeof INITIAL_FORM
type Errors = Partial<Record<keyof FormData, string>>

/* ─── Helpers ────────────────────────────────────────── */

function validate(data: FormData): Errors {
  const errors: Errors = {}
  if (!data.name.trim()) errors.name = 'Full name is required.'
  if (!data.email.trim()) {
    errors.email = 'Email is required.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Enter a valid email address.'
  }
  if (!data.phone.trim()) {
    errors.phone = 'Mobile number is required.'
  } else if (!/^\+?[\d\s\-()]{7,15}$/.test(data.phone)) {
    errors.phone = 'Enter a valid phone number.'
  }
  if (!data.course) errors.course = 'Please select a course.'
  if (!data.qualification) errors.qualification = 'Please select your qualification.'
  return errors
}

/* ─── Field Components ───────────────────────────────── */

function Label({ required, children }: { required?: boolean; children: React.ReactNode }) {
  return (
    <label className="block text-xs font-semibold tracking-wide text-foreground/80 mb-1.5">
      {children}
      {required && <span className="ml-1 text-red-400">*</span>}
    </label>
  )
}

function FieldError({ msg }: { msg?: string }) {
  if (!msg) return null
  return (
    <motion.p
      initial={{ opacity: 0, y: -4 }}
      animate={{ opacity: 1, y: 0 }}
      className="mt-1.5 text-xs text-red-400 font-medium"
    >
      {msg}
    </motion.p>
  )
}

const INPUT_BASE =
  'w-full rounded-xl border bg-background/50 px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground/60 outline-none transition-all duration-200 focus:ring-2 focus:border-primary/60 focus:ring-primary/20'
const INPUT_OK = 'border-border/40'
const INPUT_ERR = 'border-red-400/60 focus:border-red-400/60 focus:ring-red-400/20'

/* ─── Main Modal ─────────────────────────────────────── */

export function EnrollModal() {
  const { state, closeModal } = useEnroll()
  const { isOpen, course: preSelectedCourse } = state

  const [form, setForm] = useState<FormData>({ ...INITIAL_FORM, course: preSelectedCourse })
  const [errors, setErrors] = useState<Errors>({})
  const [submitting, setSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const overlayRef = useRef<HTMLDivElement>(null)
  const firstInputRef = useRef<HTMLInputElement>(null)

  // Sync pre-selected course when modal opens
  useEffect(() => {
    if (isOpen) {
      setForm((prev) => ({ ...INITIAL_FORM, course: preSelectedCourse || prev.course }))
      setErrors({})
      setSubmitted(false)
      // Focus first input after animation
      const t = setTimeout(() => firstInputRef.current?.focus(), 120)
      return () => clearTimeout(t)
    }
  }, [isOpen, preSelectedCourse])

  // ESC key
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) closeModal()
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [isOpen, closeModal])

  // Lock body scroll
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => { document.body.style.overflow = '' }
  }, [isOpen])

  const set = (field: keyof FormData) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }))
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const errs = validate(form)
    if (Object.keys(errs).length) {
      setErrors(errs)
      return
    }
    setSubmitting(true)
    // Simulate API call
    await new Promise((r) => setTimeout(r, 1400))
    setSubmitting(false)
    setSubmitted(true)
  }

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) closeModal()
  }

  const selectCls = (field: keyof FormData) =>
    `${INPUT_BASE} ${errors[field] ? INPUT_ERR : INPUT_OK} appearance-none cursor-pointer pr-10`

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          ref={overlayRef}
          key="overlay"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={handleOverlayClick}
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6"
          style={{
            background: 'rgba(0,0,0,0.65)',
            backdropFilter: 'blur(12px)',
            WebkitBackdropFilter: 'blur(12px)',
          }}
          role="dialog"
          aria-modal="true"
          aria-label="Enrollment Application"
        >
          <motion.div
            key="modal"
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            transition={{ type: 'spring', stiffness: 340, damping: 30 }}
            className="relative w-full max-w-2xl max-h-[92vh] overflow-y-auto rounded-3xl glass border border-border/30 shadow-2xl"
            style={{
              boxShadow:
                '0 0 0 1px oklch(0.68 0.18 248 / 15%), 0 32px 80px -12px rgba(0,0,0,0.55), 0 0 60px -20px oklch(0.68 0.18 248 / 18%)',
            }}
          >
            {/* Gradient header bar */}
            <div className="sticky top-0 z-10 rounded-t-3xl bg-gradient-to-r from-primary/15 via-violet-500/10 to-cyan-500/8 border-b border-border/20 backdrop-blur-xl px-6 pt-6 pb-5">
              <button
                type="button"
                aria-label="Close modal"
                onClick={closeModal}
                className="absolute right-4 top-4 flex size-9 items-center justify-center rounded-full bg-accent/60 text-foreground/70 transition-all duration-200 hover:bg-accent hover:text-foreground hover:scale-105 active:scale-95"
              >
                <X className="size-4.5" />
              </button>

              <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-3 py-1 text-[11px] font-semibold uppercase tracking-widest text-primary mb-3">
                🎓 Free Counselling
              </span>
              <h2 className="text-xl font-extrabold tracking-tight sm:text-2xl">
                Start Your Enrollment
              </h2>
              <p className="mt-1 text-sm text-muted-foreground">
                Fill in your details and our career advisor will reach out within{' '}
                <span className="font-semibold text-foreground">24 hours</span>.
              </p>
            </div>

            {/* Body */}
            <div className="px-6 pb-6 pt-5">
              <AnimatePresence mode="wait">
                {submitted ? (
                  /* ── Success State ── */
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ type: 'spring', stiffness: 300, damping: 26 }}
                    className="flex flex-col items-center gap-5 py-12 text-center"
                  >
                    <div className="relative">
                      <div className="absolute inset-0 rounded-full bg-emerald-500/20 blur-2xl" />
                      <div className="relative flex size-20 items-center justify-center rounded-full bg-emerald-500/15 border border-emerald-500/30">
                        <CheckCircle2 className="size-10 text-emerald-400" strokeWidth={1.5} />
                      </div>
                    </div>
                    <div>
                      <h3 className="text-xl font-extrabold text-foreground">Application Submitted!</h3>
                      <p className="mt-2 text-sm text-muted-foreground max-w-xs mx-auto leading-relaxed">
                        Thank you! Our team will contact you shortly to guide you on the next steps.
                      </p>
                    </div>
                    <div className="flex flex-col sm:flex-row gap-3 mt-2">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-xl bg-primary px-8 py-3 text-sm font-bold text-primary-foreground neon-glow transition-all duration-200 hover:opacity-90 active:scale-95"
                      >
                        Done
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  /* ── Form ── */
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    noValidate
                  >
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {/* Full Name */}
                      <div className="sm:col-span-2">
                        <Label required>Full Name</Label>
                        <input
                          ref={firstInputRef}
                          id="enroll-name"
                          type="text"
                          autoComplete="name"
                          placeholder="e.g. Rahul Sharma"
                          value={form.name}
                          onChange={set('name')}
                          className={`${INPUT_BASE} ${errors.name ? INPUT_ERR : INPUT_OK}`}
                        />
                        <FieldError msg={errors.name} />
                      </div>

                      {/* Email */}
                      <div>
                        <Label required>Email Address</Label>
                        <input
                          id="enroll-email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@example.com"
                          value={form.email}
                          onChange={set('email')}
                          className={`${INPUT_BASE} ${errors.email ? INPUT_ERR : INPUT_OK}`}
                        />
                        <FieldError msg={errors.email} />
                      </div>

                      {/* Mobile */}
                      <div>
                        <Label required>Mobile Number</Label>
                        <input
                          id="enroll-phone"
                          type="tel"
                          autoComplete="tel"
                          placeholder="+91 98765 43210"
                          value={form.phone}
                          onChange={set('phone')}
                          className={`${INPUT_BASE} ${errors.phone ? INPUT_ERR : INPUT_OK}`}
                        />
                        <FieldError msg={errors.phone} />
                      </div>

                      {/* Country */}
                      <div className="relative">
                        <Label>Country</Label>
                        <select
                          id="enroll-country"
                          value={form.country}
                          onChange={set('country')}
                          className={selectCls('country')}
                        >
                          {COUNTRIES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-[calc(50%+6px)] size-4 text-muted-foreground" />
                      </div>

                      {/* Course */}
                      <div className="relative">
                        <Label required>Course Interested In</Label>
                        <select
                          id="enroll-course"
                          value={form.course}
                          onChange={set('course')}
                          className={selectCls('course')}
                        >
                          <option value="" disabled>Select a course…</option>
                          {COURSES.map((c) => (
                            <option key={c} value={c}>{c}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-[calc(50%+6px)] size-4 text-muted-foreground" />
                        <FieldError msg={errors.course} />
                      </div>

                      {/* Qualification */}
                      <div className="relative sm:col-span-2">
                        <Label required>Current Qualification</Label>
                        <select
                          id="enroll-qualification"
                          value={form.qualification}
                          onChange={set('qualification')}
                          className={selectCls('qualification')}
                        >
                          <option value="" disabled>Select your qualification…</option>
                          {QUALIFICATIONS.map((q) => (
                            <option key={q} value={q}>{q}</option>
                          ))}
                        </select>
                        <ChevronDown className="pointer-events-none absolute right-3 top-[calc(50%+6px)] size-4 text-muted-foreground" />
                        <FieldError msg={errors.qualification} />
                      </div>

                      {/* Message */}
                      <div className="sm:col-span-2">
                        <Label>Message <span className="text-muted-foreground font-normal">(Optional)</span></Label>
                        <textarea
                          id="enroll-message"
                          rows={3}
                          placeholder="Any questions or specific requirements…"
                          value={form.message}
                          onChange={set('message')}
                          className={`${INPUT_BASE} ${INPUT_OK} resize-none`}
                        />
                      </div>
                    </div>

                    {/* Privacy note */}
                    <p className="mt-3 text-[11px] text-muted-foreground/70">
                      🔒 Your information is 100% secure and will never be shared with third parties.
                    </p>

                    {/* Actions */}
                    <div className="mt-5 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
                      <button
                        type="button"
                        onClick={closeModal}
                        className="rounded-xl border border-border/40 bg-accent/40 px-6 py-3 text-sm font-semibold transition-all duration-200 hover:bg-accent active:scale-95"
                      >
                        Close
                      </button>
                      <button
                        type="submit"
                        disabled={submitting}
                        className="relative flex items-center justify-center gap-2 overflow-hidden rounded-xl bg-gradient-to-r from-primary via-[oklch(0.65_0.2_260)] to-violet-500 px-8 py-3 text-sm font-bold text-primary-foreground neon-glow shadow-lg transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_32px_-6px] hover:shadow-primary active:scale-[0.98] disabled:opacity-70 disabled:cursor-not-allowed"
                      >
                        {/* Shimmer */}
                        <span className="pointer-events-none absolute inset-0 bg-gradient-to-r from-transparent via-white/15 to-transparent -translate-x-full animate-[shimmer_2s_infinite]" />
                        {submitting ? (
                          <>
                            <Loader2 className="size-4 animate-spin" />
                            Submitting…
                          </>
                        ) : (
                          '🚀 Submit Application'
                        )}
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
