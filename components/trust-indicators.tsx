'use client'

import { motion } from 'framer-motion'
import { Award, Briefcase, GraduationCap, Users } from 'lucide-react'

const STATS = [
  { icon: Users, value: '12,000+', label: 'Students Trained' },
  { icon: Award, value: '10+ Years', label: 'Experience' },
  { icon: Briefcase, value: 'Job', label: 'Assistance' },
  { icon: GraduationCap, value: 'Industry', label: 'Mentors' },
]

export function TrustIndicators() {
  return (
    <section className="section-padding pt-8 sm:pt-10">
      <div className="section-container">
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
          {STATS.map((s, i) => {
            const Icon = s.icon
            return (
              <motion.div
                key={s.label}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="flex flex-col items-center gap-2 rounded-2xl glass border border-border/30 p-5 text-center transition-all duration-300 hover:-translate-y-1 hover:border-primary/30 hover:shadow-[0_8px_32px_-8px] hover:shadow-primary/15"
              >
                <span className="flex size-10 items-center justify-center rounded-xl bg-primary/12 text-primary">
                  <Icon className="size-5" />
                </span>
                <span className="text-xl font-extrabold leading-tight tracking-tight">
                  {s.value}
                </span>
                <span className="text-xs font-medium text-muted-foreground">{s.label}</span>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
