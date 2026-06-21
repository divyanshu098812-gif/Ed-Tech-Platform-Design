'use client'

import { motion } from 'framer-motion'
import { Play, ShieldCheck, Sparkles } from 'lucide-react'
import dynamic from 'next/dynamic'
import { useEnroll } from '@/lib/enroll-context'

const NetworkGlobe = dynamic(() => import('@/components/network-globe'), {
  ssr: false,
  loading: () => (
    <div className="size-full animate-pulse rounded-full bg-primary/10" />
  ),
})

const FLOATING = [
  { label: 'CCNA', top: '14%', left: '6%', delay: 0 },
  { label: 'Firewall', top: '18%', right: '5%', delay: 1.2 },
  { label: 'BGP', bottom: '22%', left: '2%', delay: 0.6 },
  { label: 'Cloud', bottom: '16%', right: '6%', delay: 1.8 },
]

export function HeroSection() {
  const { openModal } = useEnroll()
  return (
    <section
      id="top"
      className="relative overflow-hidden px-4 pb-16 pt-24 sm:px-6 sm:pt-28 lg:px-8"
    >
      {/* Ambient background glows */}
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-[30%] top-1/2 h-[500px] w-[500px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-primary/15 blur-[140px]" />
        <div className="absolute right-[10%] top-1/4 h-[300px] w-[300px] rounded-full bg-chart-2/10 blur-[100px]" />
        <div className="absolute bottom-0 left-0 h-[200px] w-[300px] rounded-full bg-chart-4/8 blur-[100px]" />
      </div>

      {/* Subtle grid overlay */}
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(var(--foreground) 1px, transparent 1px), linear-gradient(90deg, var(--foreground) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
        }}
      />

      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* LEFT — Globe */}
        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="relative mx-auto flex items-center justify-center"
        >
          {/* Globe container */}
          <div className="relative h-[320px] w-[320px] sm:h-[380px] sm:w-[380px] lg:h-[440px] lg:w-[440px]">
            {/* Glow ring behind globe */}
            <div className="absolute inset-[10%] rounded-full bg-primary/10 blur-2xl" />
            <div className="absolute inset-[20%] rounded-full border border-primary/20" />
            <div className="absolute inset-0 rounded-full border border-primary/10" />

            <NetworkGlobe />

            {/* Floating tech badges */}
            {FLOATING.map((f) => (
              <div
                key={f.label}
                style={{
                  top: f.top,
                  left: f.left,
                  right: f.right,
                  bottom: f.bottom,
                  animation: `float-node 6s ease-in-out ${f.delay}s infinite`,
                }}
                className="absolute rounded-full glass px-3.5 py-1.5 text-xs font-semibold neon-text shadow-lg"
              >
                {f.label}
              </div>
            ))}
          </div>
        </motion.div>

        {/* RIGHT — Heading + CTA */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut', delay: 0.15 }}
          className="flex flex-col items-start text-left"
        >
          {/* Eyebrow badge */}
          <span className="mb-5 inline-flex items-center gap-1.5 rounded-full glass px-3.5 py-1.5 text-xs font-semibold text-primary shadow-sm">
            <Sparkles className="size-3.5" />
            Industry-ready in 2026
          </span>

          <h1 className="text-balance text-4xl font-extrabold leading-[1.08] tracking-tight sm:text-5xl lg:text-6xl">
            Master Networking{' '}
            <span className="relative">
              <span className="text-primary neon-text">&amp; Get</span>
            </span>
            <br />
            <span className="text-primary neon-text">Industry Ready</span>
          </h1>

          <p className="mt-5 max-w-lg text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            Hands-on training in CCNA, CCNP, Security and Cloud. Learn from
            industry mentors, practice on real labs and land your dream
            networking role.
          </p>

          {/* CTA Buttons */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={() => openModal()}
              className="inline-flex items-center justify-center gap-2 rounded-full bg-primary px-8 py-4 text-base font-semibold text-primary-foreground neon-glow transition-all duration-200 hover:opacity-90 hover:shadow-[0_0_32px_-4px] hover:shadow-primary active:scale-[0.97] cursor-pointer"
            >
              Enroll Now
            </button>
            <a
              href="#labs"
              className="inline-flex items-center justify-center gap-2 rounded-full glass border border-border/40 px-8 py-4 text-base font-semibold transition-all duration-200 hover:bg-accent active:scale-[0.97]"
            >
              <Play className="size-4 fill-current" />
              Watch Demo
            </a>
          </div>

          {/* Social proof */}
          <div className="mt-7 flex items-center gap-2.5 text-sm text-muted-foreground">
            <ShieldCheck className="size-4 shrink-0 text-chart-3" />
            <span>Trusted by <strong className="text-foreground">12,000+</strong> students across India</span>
          </div>

          {/* Mini stat row */}
          <div className="mt-8 flex items-center gap-6 border-t border-border/40 pt-6">
            {[
              { value: '10+', label: 'Years' },
              { value: '98%', label: 'Placement Rate' },
              { value: '₹14 LPA', label: 'Avg. Package' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="text-xl font-bold text-foreground">{stat.value}</span>
                <span className="text-xs text-muted-foreground">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
