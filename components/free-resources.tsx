'use client'

import { motion } from 'framer-motion'
import { ArrowUpRight, BookText, FileText, FlaskConical, Newspaper } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

const RESOURCES = [
  {
    icon: Newspaper,
    title: 'Blogs',
    desc: 'Latest networking trends & guides',
    accent: 'from-blue-500/10',
  },
  {
    icon: FileText,
    title: 'Interview Questions',
    desc: '500+ curated Q&A sets',
    accent: 'from-violet-500/10',
  },
  {
    icon: FlaskConical,
    title: 'Lab Guides',
    desc: 'Step-by-step practice labs',
    accent: 'from-emerald-500/10',
  },
  {
    icon: BookText,
    title: 'Networking Notes',
    desc: 'Downloadable PDF cheat sheets',
    accent: 'from-amber-500/10',
  },
]

export function FreeResources() {
  return (
    <section id="resources" className="scroll-mt-20 section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Free Resources"
          title="Learn for free, anytime"
          description="A growing library of free materials to support your networking journey."
        />

        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {RESOURCES.map((r, i) => {
            const Icon = r.icon
            return (
              <motion.a
                key={r.title}
                href="#"
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.07, duration: 0.45 }}
                className={`group relative overflow-hidden rounded-2xl glass border border-border/30 p-5 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_12px_40px_-8px] hover:shadow-primary/15`}
              >
                {/* Gradient bg */}
                <div className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${r.accent} to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100`} />

                <div className="flex items-start justify-between">
                  <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary transition-colors duration-200 group-hover:bg-primary/20">
                    <Icon className="size-5" />
                  </span>
                  <ArrowUpRight className="size-4 text-muted-foreground/50 transition-all duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-primary" />
                </div>
                <h3 className="mt-4 text-sm font-bold">{r.title}</h3>
                <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                  {r.desc}
                </p>
              </motion.a>
            )
          })}
        </div>
      </div>
    </section>
  )
}
