'use client'

import { motion, useAnimationControls } from 'framer-motion'
import {
  ArrowRight,
  Cloud,
  Globe,
  Network,
  Server,
  ShieldCheck,
  Trophy,
  Wifi,
} from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

/* ─── Track data ─────────────────────────────────────── */

const PATHS = [
  {
    icon: Network,
    title: 'Network Engineer',
    desc: 'Routing, switching & enterprise infrastructure from zero to job-ready.',
    tag: 'CCNA · CCNP',
    duration: '6 months',
    gradient: 'from-blue-500/20 to-primary/8',
    glowColor: 'rgba(59,130,246,0.35)',
    accentColor: 'text-blue-400',
  },
  {
    icon: ShieldCheck,
    title: 'Security Engineer',
    desc: 'Firewalls, VPNs, threat defense and network security operations.',
    tag: 'Security+ · CCNP Sec',
    duration: '7 months',
    gradient: 'from-violet-500/20 to-primary/8',
    glowColor: 'rgba(139,92,246,0.35)',
    accentColor: 'text-violet-400',
  },
  {
    icon: Cloud,
    title: 'Cloud Engineer',
    desc: 'Cloud networking, automation and hybrid infrastructure design.',
    tag: 'AWS · Azure',
    duration: '5 months',
    gradient: 'from-cyan-500/20 to-primary/8',
    glowColor: 'rgba(6,182,212,0.35)',
    accentColor: 'text-cyan-400',
  },
  {
    icon: Trophy,
    title: 'CCIE Expert',
    desc: 'Master-level expertise for the most advanced networking roles.',
    tag: 'CCIE Track',
    duration: '12 months',
    gradient: 'from-amber-500/20 to-primary/8',
    glowColor: 'rgba(245,158,11,0.35)',
    accentColor: 'text-amber-400',
  },
  {
    icon: Server,
    title: 'Data Center Pro',
    desc: 'Design, deploy and manage enterprise-scale data center networks.',
    tag: 'DCACI · NX-OS',
    duration: '8 months',
    gradient: 'from-emerald-500/20 to-primary/8',
    glowColor: 'rgba(16,185,129,0.35)',
    accentColor: 'text-emerald-400',
  },
  {
    icon: Wifi,
    title: 'Wireless Engineer',
    desc: 'Wi-Fi 6, enterprise WLAN design and RF engineering fundamentals.',
    tag: 'CWNA · Meraki',
    duration: '4 months',
    gradient: 'from-pink-500/20 to-primary/8',
    glowColor: 'rgba(236,72,153,0.35)',
    accentColor: 'text-pink-400',
  },
  {
    icon: Globe,
    title: 'ISP & WAN Architect',
    desc: 'BGP, MPLS, SD-WAN and carrier-grade infrastructure at scale.',
    tag: 'BGP · SD-WAN',
    duration: '9 months',
    gradient: 'from-orange-500/20 to-primary/8',
    glowColor: 'rgba(249,115,22,0.35)',
    accentColor: 'text-orange-400',
  },
]

// Duplicate for a seamless infinite loop
const CAROUSEL_ITEMS = [...PATHS, ...PATHS]

/* ─── Card ───────────────────────────────────────────── */

type PathItem = (typeof PATHS)[0]

function CarouselCard({ p }: { p: PathItem }) {
  const Icon = p.icon
  return (
    <motion.a
      href="#courses"
      whileHover={{ y: -6, scale: 1.02 }}
      transition={{ type: 'spring', stiffness: 300, damping: 22 }}
      style={{ '--glow': p.glowColor } as React.CSSProperties}
      className={[
        'group relative w-[260px] shrink-0 overflow-hidden rounded-2xl glass',
        'border border-border/30 p-5 cursor-pointer',
        'transition-[border-color,box-shadow] duration-300',
        'hover:border-white/20',
        'hover:[box-shadow:0_0_0_1px_var(--glow),0_20px_60px_-12px_var(--glow),0_0_40px_-8px_var(--glow)]',
      ].join(' ')}
    >
      {/* Gradient background */}
      <div
        className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${p.gradient} opacity-60 transition-opacity duration-300 group-hover:opacity-100`}
      />
      {/* Shimmer on hover */}
      <div className="pointer-events-none absolute inset-0 -z-10 opacity-0 transition-opacity duration-500 group-hover:opacity-100 bg-gradient-to-r from-transparent via-white/5 to-transparent" />

      <span className="flex size-11 items-center justify-center rounded-xl bg-primary/12 text-primary neon-glow">
        <Icon className="size-5" />
      </span>
      <span className="mt-4 inline-block w-fit rounded-full bg-accent/80 px-2.5 py-1 text-[11px] font-semibold text-accent-foreground">
        {p.tag}
      </span>
      <h3 className="mt-3 text-base font-bold tracking-tight">{p.title}</h3>
      <p className="mt-1.5 flex-1 text-sm leading-relaxed text-muted-foreground">
        {p.desc}
      </p>
      <div className="mt-4 flex items-center justify-between border-t border-border/30 pt-3">
        <span className="text-xs text-muted-foreground">{p.duration}</span>
        <span
          className={`flex items-center gap-1 text-xs font-semibold ${p.accentColor} transition-transform group-hover:translate-x-0.5`}
        >
          Explore <ArrowRight className="size-3.5" />
        </span>
      </div>
    </motion.a>
  )
}

/* ─── Section ────────────────────────────────────────── */

const CARD_WIDTH = 260
const GAP = 16
// Width of one full set of cards (used to loop seamlessly)
const STRIP_WIDTH = PATHS.length * (CARD_WIDTH + GAP)

export function LearningPaths() {
  const controls = useAnimationControls()

  const startAnimation = () => {
    controls.start({
      x: [0, -STRIP_WIDTH],
      transition: {
        repeat: Infinity,
        repeatType: 'loop',
        duration: 32,
        ease: 'linear',
      },
    })
  }

  return (
    <section id="paths" className="scroll-mt-20 section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Learning Paths"
          title="Pick your career track"
          description="Structured, mentor-led paths designed around real industry roles."
        />
      </div>

      {/* Full-bleed carousel strip */}
      <div className="relative w-full overflow-hidden">
        {/* Edge fade masks */}
        <div className="pointer-events-none absolute left-0 top-0 z-10 h-full w-24 bg-gradient-to-r from-background to-transparent" />
        <div className="pointer-events-none absolute right-0 top-0 z-10 h-full w-24 bg-gradient-to-l from-background to-transparent" />

        <motion.div
          className="flex gap-4 py-4 pl-4"
          animate={controls}
          onViewportEnter={startAnimation}
          onHoverStart={() => controls.stop()}
          onHoverEnd={startAnimation}
          style={{ width: `${STRIP_WIDTH * 2}px` }}
        >
          {CAROUSEL_ITEMS.map((p, i) => (
            <CarouselCard key={`${p.title}-${i}`} p={p} />
          ))}
        </motion.div>
      </div>
    </section>
  )
}
