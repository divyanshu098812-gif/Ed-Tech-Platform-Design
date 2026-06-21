'use client'

import { motion } from 'framer-motion'
import { Play } from 'lucide-react'
import Image from 'next/image'
import { SectionHeading } from '@/components/section-heading'

const VIDEOS = [
  {
    name: 'Sneha & the CCNP journey',
    duration: '4:12',
    views: '24K views',
    image: '/images/students/student-2.png',
  },
  {
    name: 'From fresher to NOC engineer',
    duration: '6:48',
    views: '38K views',
    image: '/images/students/student-1.png',
  },
  {
    name: 'How labs helped me crack interviews',
    duration: '3:55',
    views: '19K views',
    image: '/images/students/student-3.png',
  },
]

export function VideoTestimonials() {
  return (
    <section className="section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Video Stories"
          title="Hear it from our students"
          description="Real student experiences and transformations — straight from the source."
        />

        {/* Horizontal scroll on mobile, grid on lg */}
        <div className="flex snap-x-mandatory gap-5 overflow-x-auto pb-4 hide-scrollbar lg:grid lg:grid-cols-3 lg:overflow-visible">
          {VIDEOS.map((v, i) => (
            <motion.button
              key={v.name}
              type="button"
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.07, duration: 0.45 }}
              className="group w-[78vw] max-w-[320px] shrink-0 snap-start overflow-hidden rounded-2xl glass border border-border/30 text-left transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_16px_48px_-12px] hover:shadow-primary/20 lg:w-auto lg:max-w-none"
            >
              <div className="relative aspect-video overflow-hidden">
                <Image
                  src={v.image || '/placeholder.svg'}
                  alt={v.name}
                  fill
                  sizes="(max-width: 640px) 78vw, (max-width: 1024px) 320px, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-gradient-to-t from-background/70 via-background/20 to-transparent" />
                <span className="absolute left-1/2 top-1/2 flex size-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-primary text-primary-foreground neon-glow shadow-xl transition-all duration-300 group-hover:scale-110">
                  <Play className="size-6 fill-current" />
                </span>
                <span className="absolute bottom-2.5 right-2.5 rounded-lg bg-background/85 px-2 py-1 text-[11px] font-semibold backdrop-blur-md border border-border/30">
                  {v.duration}
                </span>
              </div>
              <div className="p-4">
                <h3 className="text-sm font-bold leading-snug">{v.name}</h3>
                <p className="mt-1 text-xs text-muted-foreground">{v.views}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  )
}
