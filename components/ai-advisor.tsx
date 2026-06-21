'use client'

import { motion } from 'framer-motion'
import { Send, Sparkles } from 'lucide-react'
import { useEffect, useRef, useState } from 'react'
import { SectionHeading } from '@/components/section-heading'

type Message = { role: 'bot' | 'user'; text: string }

const QUICK = [
  'I want a high-paying job',
  'I am a complete beginner',
  'Interested in cybersecurity',
  'I want to work with cloud',
]

function advise(input: string): string {
  const q = input.toLowerCase()
  if (q.includes('security') || q.includes('cyber'))
    return 'Great choice. Start with CCNA for fundamentals, then move to our Network Security & Firewalls track. Security roles average ₹9-14 LPA in India.'
  if (q.includes('cloud'))
    return 'I recommend the Cloud Networking on AWS course after CCNA basics. Cloud network engineers are in huge demand right now.'
  if (q.includes('beginner') || q.includes('fresher') || q.includes('start'))
    return 'Perfect starting point. The CCNA 200-301 Bootcamp builds your foundation with hands-on labs. Most beginners finish job-ready in 12 weeks.'
  if (q.includes('job') || q.includes('salary') || q.includes('pay'))
    return 'For the best packages, follow CCNA → CCNP Enterprise. Our CCNP graduates land roles up to ₹14 LPA with job assistance included.'
  if (q.includes('ccie') || q.includes('expert'))
    return 'Aiming high! The CCIE Expert track is our most advanced program. Pair it with the CCNP path for a complete mastery roadmap.'
  return 'Tell me your goal — a high-paying job, cybersecurity, cloud, or starting from scratch — and I will suggest the perfect learning path for you.'
}

export function AiAdvisor() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: 'bot',
      text: 'Hi! I am your AI Career Advisor. What is your career goal in networking?',
    },
  ])
  const [input, setInput] = useState('')
  const [typing, setTyping] = useState(false)
  const endRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
  }, [messages, typing])

  const send = (text: string) => {
    const value = text.trim()
    if (!value) return
    setMessages((m) => [...m, { role: 'user', text: value }])
    setInput('')
    setTyping(true)
    setTimeout(() => {
      setMessages((m) => [...m, { role: 'bot', text: advise(value) }])
      setTyping(false)
    }, 800)
  }

  return (
    <section id="advisor" className="scroll-mt-20 py-8">
      <SectionHeading
        eyebrow="AI Career Advisor"
        title="Find your perfect path"
        description="Tell our advisor your goals and get instant, personalised course recommendations."
      />

      <div className="px-4">
        <div className="mx-auto flex max-w-md flex-col rounded-3xl glass p-3">
          <div className="flex items-center gap-2 border-b border-border px-2 pb-3">
            <span className="flex size-9 items-center justify-center rounded-full bg-primary text-primary-foreground neon-glow">
              <Sparkles className="size-4" />
            </span>
            <div>
              <p className="text-sm font-semibold leading-tight">
                Career Advisor
              </p>
              <p className="flex items-center gap-1 text-[11px] text-chart-3">
                <span className="size-1.5 rounded-full bg-chart-3" />
                Online now
              </p>
            </div>
          </div>

          <div className="flex max-h-72 flex-col gap-2.5 overflow-y-auto py-3 hide-scrollbar">
            {messages.map((m, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                className={`max-w-[82%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                  m.role === 'user'
                    ? 'self-end rounded-br-md bg-primary text-primary-foreground'
                    : 'self-start rounded-bl-md bg-card'
                }`}
              >
                {m.text}
              </motion.div>
            ))}
            {typing && (
              <div className="flex max-w-[82%] items-center gap-1 self-start rounded-2xl rounded-bl-md bg-card px-4 py-3">
                {[0, 1, 2].map((d) => (
                  <span
                    key={d}
                    className="size-1.5 animate-bounce rounded-full bg-muted-foreground"
                    style={{ animationDelay: `${d * 0.15}s` }}
                  />
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <div className="flex gap-2 overflow-x-auto pb-2 hide-scrollbar">
            {QUICK.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="shrink-0 rounded-full bg-accent px-3 py-1.5 text-xs font-medium text-accent-foreground transition-transform active:scale-95"
              >
                {q}
              </button>
            ))}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault()
              send(input)
            }}
            className="flex items-center gap-2 rounded-2xl bg-card px-2 py-1.5"
          >
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Type your goal..."
              className="flex-1 bg-transparent px-2 py-2 text-sm outline-none placeholder:text-muted-foreground"
            />
            <button
              type="submit"
              aria-label="Send message"
              className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-transform active:scale-90"
            >
              <Send className="size-4" />
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
