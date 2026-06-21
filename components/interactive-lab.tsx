'use client'

import { motion } from 'framer-motion'
import { Router, Server, Shield, Network } from 'lucide-react'
import { SectionHeading } from '@/components/section-heading'

type Node = {
  id: string
  x: number
  y: number
  label: string
  icon: typeof Router
}

const NODES: Node[] = [
  { id: 'r1', x: 50, y: 18, label: 'Core Router', icon: Router },
  { id: 'fw', x: 50, y: 48, label: 'Firewall', icon: Shield },
  { id: 'sw1', x: 22, y: 80, label: 'Switch A', icon: Network },
  { id: 'sw2', x: 78, y: 80, label: 'Switch B', icon: Network },
]

const LINKS: [string, string][] = [
  ['r1', 'fw'],
  ['fw', 'sw1'],
  ['fw', 'sw2'],
]

function pos(id: string) {
  const n = NODES.find((n) => n.id === id)!
  return { x: n.x, y: n.y }
}

export function InteractiveLab() {
  return (
    <section id="labs" className="scroll-mt-20 section-padding">
      <div className="section-container">
        <SectionHeading
          eyebrow="Interactive Labs"
          title="Practice on real topologies"
          description="Configure routers, switches and firewalls. Watch packets flow across the network in real time."
        />

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-2 lg:items-center">
          {/* Lab diagram */}
          <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-2xl glass border border-border/30 p-3">
            <div className="pointer-events-none absolute inset-0 -z-10">
              <div className="absolute left-1/2 top-1/3 h-48 w-48 -translate-x-1/2 rounded-full bg-primary/12 blur-3xl" />
            </div>

            <svg
              viewBox="0 0 100 100"
              className="absolute inset-0 size-full"
              aria-hidden="true"
              preserveAspectRatio="none"
            >
              {LINKS.map(([a, b], i) => {
                const pa = pos(a)
                const pb = pos(b)
                return (
                  <g key={`${a}-${b}`}>
                    <line
                      x1={pa.x}
                      y1={pa.y}
                      x2={pb.x}
                      y2={pb.y}
                      stroke="var(--primary)"
                      strokeOpacity="0.25"
                      strokeWidth="0.5"
                      strokeDasharray="2 2"
                    />
                    <motion.circle
                      r="1.4"
                      fill="var(--neon)"
                      initial={{ cx: pa.x, cy: pa.y, opacity: 0 }}
                      animate={{
                        cx: [pa.x, pb.x],
                        cy: [pa.y, pb.y],
                        opacity: [0, 1, 1, 0],
                      }}
                      transition={{
                        duration: 1.8,
                        repeat: Number.POSITIVE_INFINITY,
                        delay: i * 0.5,
                        ease: 'easeInOut',
                      }}
                    />
                  </g>
                )
              })}
            </svg>

            {NODES.map((n) => {
              const Icon = n.icon
              return (
                <div
                  key={n.id}
                  style={{ left: `${n.x}%`, top: `${n.y}%` }}
                  className="absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1.5"
                >
                  <span className="flex size-12 items-center justify-center rounded-xl bg-card border border-border/40 text-primary neon-glow shadow-lg">
                    <Icon className="size-5" />
                  </span>
                  <span className="rounded-full bg-background/80 px-2 py-0.5 text-[10px] font-medium backdrop-blur-md border border-border/30">
                    {n.label}
                  </span>
                </div>
              )
            })}
          </div>

          {/* Info column */}
          <div className="flex flex-col gap-4">
            {[
              { icon: Router, label: 'Routers', desc: 'Configure routing protocols like OSPF, EIGRP and BGP on real hardware.' },
              { icon: Network, label: 'Switches', desc: 'Practice VLANs, STP and inter-VLAN routing in simulated environments.' },
              { icon: Server, label: 'Servers', desc: 'Deploy and manage services on enterprise-grade virtual servers.' },
            ].map((item) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, x: 20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  className="flex items-start gap-4 rounded-2xl glass border border-border/30 p-4 transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/30"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary/12 text-primary">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold">{item.label}</h3>
                    <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">{item.desc}</p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
