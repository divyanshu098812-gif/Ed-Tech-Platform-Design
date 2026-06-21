'use client'

import { useState } from 'react'
import {
  ArrowRight,
  BookOpen,
  Briefcase,
  Building2,
  Camera,
  CheckCircle2,
  Clock,
  FileText,
  GraduationCap,
  HelpCircle,
  Mail,
  MapPin,
  MessageCircle,
  Network,
  Phone,
  Route,
  Send,
  Share2,
  Shield,
  Users,
  Video,
} from 'lucide-react'

/* ─────────────────────── DATA ─────────────────────── */

const POPULAR_COURSES = [
  'CCNA',
  'CCNP',
  'Network Security',
  'Palo Alto PCNSE',
  'Fortinet NSE',
  'Cloud Networking',
]

const CAREER_PROGRAMS = [
  { label: 'Job Assurance Program', icon: Shield },
  { label: 'Placement Assistance', icon: Briefcase },
  { label: 'Interview Preparation', icon: MessageCircle },
  { label: 'Resume Building', icon: FileText },
  { label: 'Career Mentorship', icon: GraduationCap },
]

const QUICK_LINKS = [
  { label: 'About Us', href: '#' },
  { label: 'Courses', href: '#courses' },
  { label: 'Placements', href: '#' },
  { label: 'Trainers', href: '#' },
  { label: 'Blogs', href: '#' },
  { label: 'Contact', href: '#' },
]

const RESOURCES = [
  { label: 'Notes', icon: BookOpen },
  { label: 'Lab Guides', icon: Route },
  { label: 'Interview Questions', icon: MessageCircle },
  { label: 'Certification Roadmaps', icon: FileText },
  { label: 'FAQs', icon: HelpCircle },
]

const SOCIALS = [
  {
    icon: Briefcase,
    label: 'LinkedIn',
    href: '#',
    color: 'hover:bg-[#0077B5] hover:border-[#0077B5]/50',
  },
  {
    icon: Video,
    label: 'YouTube',
    href: '#',
    color: 'hover:bg-[#FF0000] hover:border-[#FF0000]/50',
  },
  {
    icon: Camera,
    label: 'Instagram',
    href: '#',
    color: 'hover:bg-gradient-to-br hover:from-[#833ab4] hover:via-[#fd1d1d] hover:to-[#fcb045] hover:border-[#fd1d1d]/50',
  },
  {
    icon: Share2,
    label: 'Facebook',
    href: '#',
    color: 'hover:bg-[#1877F2] hover:border-[#1877F2]/50',
  },
]

const TRUST_STATS = [
  { value: '12,000+', label: 'Students Trained', icon: Users },
  { value: '95%', label: 'Placement Rate', icon: Briefcase },
  { value: '40+', label: 'Certifications', icon: CheckCircle2 },
  { value: '80+', label: 'Industry Mentors', icon: GraduationCap },
]

/* ─────────────────────── SUB-COMPONENTS ─────────────────────── */

function FooterHeading({ children }: { children: React.ReactNode }) {
  return (
    <h4 className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-4 relative pb-3 after:absolute after:bottom-0 after:left-0 after:h-px after:w-8 after:bg-primary/60 after:rounded-full">
      {children}
    </h4>
  )
}

function FooterLink({
  href = '#',
  children,
}: {
  href?: string
  children: React.ReactNode
}) {
  return (
    <li>
      <a
        href={href}
        className="group flex items-center gap-1.5 text-sm text-foreground/65 transition-all duration-200 hover:text-primary hover:translate-x-0.5"
      >
        <span className="inline-block h-px w-0 rounded-full bg-primary transition-all duration-200 group-hover:w-3" />
        {children}
      </a>
    </li>
  )
}

function NewsletterSection() {
  const [email, setEmail] = useState('')
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (email.trim()) {
      setSubmitted(true)
    }
  }

  return (
    <div className="rounded-2xl border border-border/30 bg-gradient-to-br from-primary/8 via-transparent to-violet-500/5 p-6">
      <div className="flex items-center gap-2 mb-1">
        <Mail className="size-4 text-primary" />
        <span className="text-sm font-bold">Stay Updated</span>
      </div>
      <p className="text-xs text-muted-foreground mb-4 leading-relaxed">
        Get course updates, free resources and career tips straight to your inbox.
      </p>
      {submitted ? (
        <div className="flex items-center gap-2 text-sm text-emerald-400 font-semibold">
          <CheckCircle2 className="size-4" />
          You&apos;re subscribed!
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="flex gap-2">
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
            required
            className="flex-1 min-w-0 rounded-xl border border-border/40 bg-background/60 px-3 py-2.5 text-sm placeholder:text-muted-foreground/60 outline-none focus:border-primary/60 focus:ring-2 focus:ring-primary/20 transition-all duration-200"
          />
          <button
            type="submit"
            className="flex shrink-0 items-center gap-1.5 rounded-xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground neon-glow shadow-md transition-all duration-200 hover:opacity-90 active:scale-95"
          >
            <Send className="size-3.5" />
            <span className="hidden sm:inline">Subscribe</span>
          </button>
        </form>
      )}
    </div>
  )
}

/* ─────────────────────── MAIN FOOTER ─────────────────────── */

export function SiteFooter() {
  return (
    <footer className="section-padding pb-28 md:pb-16 relative overflow-hidden">
      {/* Subtle radial glow in background */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_80%_40%_at_50%_100%,oklch(0.68_0.18_248_/_6%),transparent)]" />

      <div className="section-container">
        <div className="rounded-3xl glass border border-border/30 overflow-hidden">
          {/* Trust bar */}
          <div className="border-b border-border/20 bg-gradient-to-r from-primary/5 via-violet-500/3 to-cyan-500/5">
            <div className="grid grid-cols-2 sm:grid-cols-4 divide-x divide-y sm:divide-y-0 divide-border/20">
              {TRUST_STATS.map((stat) => {
                const Icon = stat.icon
                return (
                  <div
                    key={stat.label}
                    className="flex flex-col items-center gap-1.5 px-6 py-5 text-center group"
                  >
                    <Icon className="size-5 text-primary/70 group-hover:text-primary transition-colors duration-200" />
                    <span className="text-xl font-extrabold tracking-tight neon-text">
                      {stat.value}
                    </span>
                    <span className="text-[11px] font-medium text-muted-foreground">
                      {stat.label}
                    </span>
                  </div>
                )
              })}
            </div>
          </div>

          {/* Main grid */}
          <div className="p-8 sm:p-10">
            <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-12">

              {/* ── Brand + Contact ── */}
              <div className="lg:col-span-3 space-y-5">
                {/* Logo */}
                <div className="flex items-center gap-2.5">
                  <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground neon-glow shadow-md">
                    <Network className="size-5" />
                  </span>
                  <span className="text-base font-extrabold">Core Networking Classes</span>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  Premium networking &amp; cybersecurity training to help you get industry-ready and land your dream role.
                </p>

                {/* Call + WhatsApp */}
                <div className="flex flex-wrap gap-2">
                  <a
                    href="tel:+919999999999"
                    className="flex items-center gap-2 rounded-2xl bg-primary px-4 py-2.5 text-sm font-bold text-primary-foreground neon-glow shadow-md transition-all duration-200 hover:opacity-90 active:scale-95"
                  >
                    <Phone className="size-4" />
                    Call Now
                  </a>
                  <a
                    href="https://wa.me/919999999999"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 rounded-2xl bg-[#25D366] px-4 py-2.5 text-sm font-bold text-white shadow-md transition-all duration-200 hover:opacity-90 active:scale-95"
                  >
                    <MessageCircle className="size-4" />
                    WhatsApp
                  </a>
                </div>

                {/* Contact info */}
                <div className="space-y-2.5 pt-1">
                  <a href="tel:+919999999999" className="flex items-center gap-2.5 text-sm text-foreground/65 hover:text-primary transition-colors duration-200">
                    <Phone className="size-3.5 text-primary/70 shrink-0" />
                    +91 99999 99999
                  </a>
                  <a href="mailto:info@corenetworking.in" className="flex items-center gap-2.5 text-sm text-foreground/65 hover:text-primary transition-colors duration-200">
                    <Mail className="size-3.5 text-primary/70 shrink-0" />
                    info@corenetworking.in
                  </a>
                  <div className="flex items-start gap-2.5 text-sm text-foreground/65">
                    <MapPin className="size-3.5 text-primary/70 shrink-0 mt-0.5" />
                    <span>Sector 18, Noida, Uttar Pradesh — 201301</span>
                  </div>
                  <div className="flex items-center gap-2.5 text-sm text-foreground/65">
                    <Clock className="size-3.5 text-primary/70 shrink-0" />
                    Mon – Sat, 9 AM – 7 PM
                  </div>
                </div>
              </div>

              {/* ── Popular Courses ── */}
              <div className="lg:col-span-2">
                <FooterHeading>Popular Courses</FooterHeading>
                <ul className="space-y-2.5">
                  {POPULAR_COURSES.map((c) => (
                    <FooterLink key={c}>{c}</FooterLink>
                  ))}
                </ul>
              </div>

              {/* ── Career Programs ── */}
              <div className="lg:col-span-2">
                <FooterHeading>Career Programs</FooterHeading>
                <ul className="space-y-2.5">
                  {CAREER_PROGRAMS.map(({ label, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href="#"
                        className="group flex items-center gap-2 text-sm text-foreground/65 transition-all duration-200 hover:text-primary"
                      >
                        <Icon className="size-3.5 text-primary/50 group-hover:text-primary transition-colors duration-200 shrink-0" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>

              {/* ── Quick Links ── */}
              <div className="lg:col-span-2">
                <FooterHeading>Quick Links</FooterHeading>
                <ul className="space-y-2.5">
                  {QUICK_LINKS.map(({ label, href }) => (
                    <FooterLink key={label} href={href}>{label}</FooterLink>
                  ))}
                </ul>
              </div>

              {/* ── Resources ── */}
              <div className="lg:col-span-3">
                <FooterHeading>Resources</FooterHeading>
                <ul className="space-y-2.5 mb-6">
                  {RESOURCES.map(({ label, icon: Icon }) => (
                    <li key={label}>
                      <a
                        href="#"
                        className="group flex items-center gap-2 text-sm text-foreground/65 transition-all duration-200 hover:text-primary"
                      >
                        <Icon className="size-3.5 text-primary/50 group-hover:text-primary transition-colors duration-200 shrink-0" />
                        {label}
                      </a>
                    </li>
                  ))}
                </ul>
                {/* Newsletter */}
                <NewsletterSection />
              </div>
            </div>

            {/* Social icons row */}
            <div className="mt-10 pt-6 border-t border-border/20 flex flex-col sm:flex-row items-center justify-between gap-5">
              <div>
                <p className="text-xs font-semibold text-muted-foreground mb-3">Follow Us</p>
                <div className="flex gap-2">
                  {SOCIALS.map(({ icon: Icon, label, href, color }) => (
                    <a
                      key={label}
                      href={href}
                      aria-label={label}
                      title={label}
                      className={`flex size-9 items-center justify-center rounded-full border border-border/30 bg-accent/40 text-foreground/60 transition-all duration-200 hover:text-white hover:scale-110 hover:shadow-lg ${color}`}
                    >
                      <Icon className="size-4" />
                    </a>
                  ))}
                </div>
              </div>

              {/* Quick certifications badge row */}
              <div className="flex flex-wrap justify-center sm:justify-end gap-2">
                {['Cisco Partner', 'Fortinet Authorized', 'Microsoft Gold'].map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1 rounded-full border border-primary/20 bg-primary/8 px-3 py-1 text-[10px] font-semibold text-primary/80"
                  >
                    <CheckCircle2 className="size-3" />
                    {badge}
                  </span>
                ))}
              </div>
            </div>

            {/* Bottom bar */}
            <div className="mt-6 pt-5 border-t border-border/15 flex flex-col sm:flex-row items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground order-2 sm:order-1">
                © {new Date().getFullYear()} Core Networking Classes. All rights reserved.
              </p>
              <div className="flex flex-wrap justify-center gap-x-5 gap-y-1 order-1 sm:order-2">
                {['Privacy Policy', 'Terms & Conditions', 'Sitemap', 'Refund Policy'].map((link) => (
                  <a
                    key={link}
                    href="#"
                    className="text-xs text-muted-foreground/70 hover:text-primary transition-colors duration-150"
                  >
                    {link}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
