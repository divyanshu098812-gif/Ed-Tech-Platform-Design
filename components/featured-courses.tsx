'use client'

import { motion } from 'framer-motion'
import { BadgeCheck, Clock, Star } from 'lucide-react'
import Image from 'next/image'
import { useEffect, useState } from 'react'
import { SectionHeading } from '@/components/section-heading'
import { useEnroll } from '@/lib/enroll-context'

type Category = 'All' | 'Networking' | 'Security' | 'Cloud'

const COURSES = [
  {
    title: 'CCNA 200-301 Bootcamp',
    category: 'Networking' as const,
    duration: '12 weeks',
    cert: 'CCNA',
    rating: 4.9,
    price: '₹18,999',
    image: '/images/courses/ccna.png',
  },
  {
    title: 'CCNP Enterprise',
    category: 'Networking' as const,
    duration: '16 weeks',
    cert: 'CCNP',
    rating: 4.8,
    price: '₹34,999',
    image: '/images/courses/ccnp.png',
  },
  {
    title: 'Network Security & Firewalls',
    category: 'Security' as const,
    duration: '14 weeks',
    cert: 'Security',
    rating: 4.9,
    price: '₹29,999',
    image: '/images/courses/security.png',
  },
  {
    title: 'Cloud Networking on AWS',
    category: 'Cloud' as const,
    duration: '10 weeks',
    cert: 'AWS',
    rating: 4.7,
    price: '₹24,999',
    image: '/images/courses/cloud.png',
  },
]

const FILTERS: Category[] = ['All', 'Networking', 'Security', 'Cloud']

export function FeaturedCourses() {
  const { openModal } = useEnroll()
  const [active, setActive] = useState<Category>('All')
  const [loading, setLoading] = useState(false)

  useEffect(() => {
    setLoading(true)
    const t = setTimeout(() => setLoading(false), 420)
    return () => clearTimeout(t)
  }, [active])

  const filtered =
    active === 'All'
      ? COURSES
      : COURSES.filter((c) => c.category === active)

  return (
    <section id="courses" className="scroll-mt-20 section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Featured Courses"
          title="Certification-ready courses"
          description="Industry-aligned curriculum with hands-on labs and certification prep."
        />

        {/* Filter pills */}
        <div className="mb-7 flex gap-2 overflow-x-auto pb-1 hide-scrollbar">
          {FILTERS.map((f) => (
            <button
              key={f}
              type="button"
              onClick={() => setActive(f)}
              className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all duration-200 ${
                active === f
                  ? 'bg-primary text-primary-foreground neon-glow shadow-md'
                  : 'glass border border-border/30 text-muted-foreground hover:border-primary/30 hover:text-foreground'
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* Course grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {loading
            ? Array.from({ length: 4 }).map((_, i) => (
                <div
                  key={i}
                  className="overflow-hidden rounded-2xl glass border border-border/30"
                  aria-hidden="true"
                >
                  <div className="h-[160px] animate-pulse bg-muted" />
                  <div className="space-y-2.5 p-4">
                    <div className="h-4 w-3/4 animate-pulse rounded bg-muted" />
                    <div className="h-3 w-1/2 animate-pulse rounded bg-muted" />
                    <div className="h-9 w-full animate-pulse rounded-full bg-muted" />
                  </div>
                </div>
              ))
            : filtered.map((c, i) => (
                <motion.article
                  key={c.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.07, duration: 0.45 }}
                  className="group flex flex-col justify-between overflow-hidden rounded-2xl glass border border-border/30 transition-all duration-300 hover:-translate-y-1.5 hover:border-primary/30 hover:shadow-[0_16px_48px_-12px] hover:shadow-primary/20"
                >
                  {/* Thumbnail */}
                  <div>
                    <div className="relative h-[160px] overflow-hidden">
                      <Image
                        src={c.image || '/placeholder.svg'}
                        alt={`${c.title} course thumbnail`}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                        priority={i < 2}
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-background/40 to-transparent" />
                      <span className="absolute left-3 top-3 flex items-center gap-1 rounded-lg bg-background/85 px-2.5 py-1 text-[11px] font-semibold backdrop-blur-md border border-border/40">
                        <BadgeCheck className="size-3.5 text-primary" />
                        {c.cert}
                      </span>
                    </div>

                    <div className="p-4">
                      <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                        <span className="flex items-center gap-1">
                          <Clock className="size-3" />
                          {c.duration}
                        </span>
                        <span className="flex items-center gap-1 font-semibold text-foreground">
                          <Star className="size-3 fill-chart-5 text-chart-5" />
                          {c.rating}
                        </span>
                      </div>
                      <h3 className="mt-2 text-sm font-bold leading-snug line-clamp-2 text-foreground">
                        {c.title}
                      </h3>
                    </div>
                  </div>

                  {/* Price + CTA */}
                  <div className="p-4 pt-0">
                    <div className="flex items-center justify-between border-t border-border/30 pt-3">
                      <span className="text-base font-extrabold text-primary">
                        {c.price}
                      </span>
                      <button
                        type="button"
                        onClick={() => openModal(c.title)}
                        className="rounded-full bg-primary px-4 py-2 text-xs font-bold text-primary-foreground transition-all duration-200 hover:opacity-90 hover:shadow-md active:scale-95 cursor-pointer"
                      >
                        Enroll
                      </button>
                    </div>
                  </div>
                </motion.article>
              ))}
        </div>
      </div>
    </section>
  )
}
