'use client'

import { motion } from 'framer-motion'
import { TrendingUp, Building2, Briefcase } from 'lucide-react'
import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'

const STORIES = [
  {
    name: 'Rahul Sharma',
    role: 'Network Engineer',
    company: 'Tata Communications',
    package: '₹9.5 LPA',
    image: '/images/students/student-1.png',
    color: 'from-blue-500/20 to-primary/10',
    badge: 'bg-blue-500/15 text-blue-400',
  },
  {
    name: 'Priya Nair',
    role: 'Security Analyst',
    company: 'Wipro',
    package: '₹11 LPA',
    image: '/images/students/student-2.png',
    color: 'from-violet-500/20 to-primary/10',
    badge: 'bg-violet-500/15 text-violet-400',
  },
  {
    name: 'Amit Verma',
    role: 'Cloud Network Engineer',
    company: 'Accenture',
    package: '₹14 LPA',
    image: '/images/students/student-3.png',
    color: 'from-emerald-500/20 to-primary/10',
    badge: 'bg-emerald-500/15 text-emerald-400',
  },
]

export function PlacementStories() {
  return (
    <section id="placements" className="scroll-mt-20 section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Placement Success"
          title="Real students, real offers"
          description="Our learners get placed at leading networking and IT companies across India."
        />

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {STORIES.map((s, i) => (
            <motion.article
              key={s.name}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="group relative overflow-hidden rounded-2xl glass border border-border/30 p-6 transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_20px_60px_-12px] hover:shadow-primary/20 hover:border-primary/30"
            >
              {/* Gradient background */}
              <div className={`pointer-events-none absolute inset-0 -z-10 bg-gradient-to-br ${s.color} opacity-50 transition-opacity duration-300 group-hover:opacity-80`} />

              {/* Top section with image + package */}
              <div className="flex items-start justify-between">
                <div className="relative size-16 shrink-0 overflow-hidden rounded-xl ring-2 ring-border/30 ring-offset-2 ring-offset-transparent transition-all duration-300 group-hover:ring-primary/40">
                  <Image
                    src={s.image || '/placeholder.svg'}
                    alt={`${s.name}, ${s.role}`}
                    fill
                    sizes="64px"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>

                {/* Package badge */}
                <span className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-bold ${s.badge}`}>
                  <TrendingUp className="size-3.5" />
                  {s.package}
                </span>
              </div>

              {/* Info */}
              <div className="mt-4">
                <h3 className="text-base font-bold tracking-tight">{s.name}</h3>
                <p className="mt-0.5 text-sm font-medium text-muted-foreground">{s.role}</p>

                <div className="mt-3 flex items-center gap-1.5 text-xs text-muted-foreground">
                  <Building2 className="size-3.5 shrink-0 text-primary" />
                  <span className="font-medium text-foreground/80">{s.company}</span>
                </div>
              </div>

              {/* Bottom divider with "placed" text */}
              <div className="mt-4 border-t border-border/30 pt-4">
                <div className="flex items-center gap-2 text-xs text-muted-foreground">
                  <Briefcase className="size-3.5 text-chart-3" />
                  <span>Successfully Placed</span>
                  <span className="ml-auto flex size-2 rounded-full bg-chart-3 shadow-[0_0_6px] shadow-chart-3" />
                </div>
              </div>
            </motion.article>
          ))}
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.35 }}
          className="mt-10 flex justify-center"
        >
          <a
            href="#courses"
            className="inline-flex items-center gap-2 rounded-full glass border border-border/40 px-6 py-3 text-sm font-semibold text-muted-foreground transition-all duration-200 hover:border-primary/40 hover:text-primary"
          >
            View all placements →
          </a>
        </motion.div>
      </div>
    </section>
  )
}
