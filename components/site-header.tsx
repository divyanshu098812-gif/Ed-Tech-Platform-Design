'use client'

import { motion } from 'framer-motion'
import { Menu, Network, X } from 'lucide-react'
import { useEffect, useState } from 'react'
import { ThemeToggle } from '@/components/theme-toggle'
import { useEnroll } from '@/lib/enroll-context'

const NAV = [
  { label: 'Paths', href: '#paths' },
  { label: 'Courses', href: '#courses' },
  { label: 'Labs', href: '#labs' },
  { label: 'Placements', href: '#placements' },
  { label: 'Resources', href: '#resources' },
]

export function SiteHeader() {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const { openModal } = useEnroll()

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
          scrolled ? 'py-2' : 'py-3'
        }`}
      >
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Logo */}
          <a
            href="#top"
            className={`flex items-center gap-2.5 rounded-2xl px-3 py-2 transition-all duration-200 ${
              scrolled ? 'glass border border-border/30' : ''
            }`}
          >
            <span className="flex size-8 items-center justify-center rounded-xl bg-primary text-primary-foreground neon-glow shadow-md">
              <Network className="size-4.5" />
            </span>
            <span className="hidden text-sm font-bold leading-tight sm:block">
              Core Networking
              <span className="block text-[10px] font-medium text-muted-foreground">
                Classes
              </span>
            </span>
          </a>

          {/* Desktop nav */}
          <nav className="hidden items-center gap-0.5 rounded-2xl glass border border-border/20 px-2 py-1.5 md:flex">
            {NAV.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="rounded-xl px-3.5 py-2 text-sm font-medium text-muted-foreground transition-all duration-150 hover:bg-accent hover:text-foreground"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right actions */}
          <div className="flex items-center gap-2.5">
            <ThemeToggle />
            <button
              type="button"
              onClick={() => openModal()}
              className="hidden rounded-full bg-primary px-5 py-2.5 text-sm font-bold text-primary-foreground neon-glow shadow-md transition-all duration-200 hover:opacity-90 hover:shadow-lg active:scale-95 md:inline-block cursor-pointer"
            >
              Enroll Now
            </button>
            <button
              type="button"
              aria-label="Open menu"
              onClick={() => setOpen(true)}
              className="glass flex size-10 items-center justify-center rounded-full border border-border/30 md:hidden"
            >
              <Menu className="size-4.5" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile bottom-sheet menu */}
      {open && (
        <div className="fixed inset-0 z-[70] md:hidden">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setOpen(false)}
            className="absolute inset-0 bg-background/70 backdrop-blur-sm"
          />
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="absolute inset-x-0 bottom-0 rounded-t-3xl glass border-t border-border/30 p-5 pb-10"
          >
            <div className="mx-auto mb-4 h-1 w-10 rounded-full bg-muted-foreground/30" />
            <div className="mb-3 flex items-center justify-between">
              <span className="text-sm font-semibold text-muted-foreground">
                Navigate
              </span>
              <button
                type="button"
                aria-label="Close menu"
                onClick={() => setOpen(false)}
                className="flex size-9 items-center justify-center rounded-full bg-accent transition-colors hover:bg-accent/80"
              >
                <X className="size-4.5" />
              </button>
            </div>
            <div className="grid gap-1.5">
              {NAV.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  className="rounded-2xl bg-card/60 px-4 py-3.5 text-base font-medium transition-colors hover:bg-accent active:bg-accent"
                >
                  {item.label}
                </a>
              ))}
            </div>
            <button
              type="button"
              onClick={() => {
                setOpen(false)
                openModal()
              }}
              className="mt-4 block w-full rounded-2xl bg-primary px-5 py-4 text-center text-base font-bold text-primary-foreground neon-glow shadow-lg cursor-pointer"
            >
              Enroll Now
            </button>
          </motion.div>
        </div>
      )}
    </>
  )
}
