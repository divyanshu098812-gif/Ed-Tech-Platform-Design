'use client'

import { BookOpen, GraduationCap, Home, Sparkles, Trophy } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useEnroll } from '@/lib/enroll-context'

const ITEMS = [
  { label: 'Home', href: '#top', icon: Home },
  { label: 'Courses', href: '#courses', icon: BookOpen },
  { label: 'Advisor', href: '#advisor', icon: Sparkles },
  { label: 'Jobs', href: '#placements', icon: Trophy },
  { label: 'Enroll', href: '#courses', icon: GraduationCap },
]

export function BottomNav() {
  const [active, setActive] = useState('#top')
  const { openModal } = useEnroll()

  useEffect(() => {
    const ids = ['top', 'courses', 'advisor', 'placements']
    const observer = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          if (e.isIntersecting) setActive(`#${e.target.id}`)
        }
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )
    ids.forEach((id) => {
      const el = document.getElementById(id)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [])

  return (
    <nav className="fixed inset-x-0 bottom-0 z-50 px-3 pb-3 md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-between rounded-3xl glass px-2 py-2">
        {ITEMS.map((item) => {
          const Icon = item.icon
          const isActive = active === item.href && item.label !== 'Enroll'
          const isCta = item.label === 'Enroll'
          if (isCta) {
            return (
              <button
                key={item.label}
                type="button"
                onClick={() => openModal()}
                className="flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-medium transition-colors mx-0.5 bg-primary text-primary-foreground neon-glow active:scale-95 cursor-pointer"
              >
                <Icon className="size-5" />
                {item.label}
              </button>
            )
          }

          return (
            <a
              key={item.label}
              href={item.href}
              className={`flex flex-1 flex-col items-center gap-0.5 rounded-2xl py-1.5 text-[10px] font-medium transition-colors ${
                isActive
                  ? 'text-primary'
                  : 'text-muted-foreground'
              }`}
            >
              <Icon className="size-5" />
              {item.label}
            </a>
          )
        })}
      </div>
    </nav>
  )
}
