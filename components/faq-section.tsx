'use client'

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion'
import { SectionHeading } from '@/components/section-heading'

const FAQS = [
  {
    q: 'Do I need prior experience to join?',
    a: 'No. Our CCNA bootcamp starts from absolute fundamentals, so complete beginners can join and become job-ready.',
  },
  {
    q: 'Are the classes online or offline?',
    a: 'We offer both live online and in-person batches, with recorded sessions and 24/7 lab access for flexibility.',
  },
  {
    q: 'Do you provide certification preparation?',
    a: 'Yes. Every course is mapped to official Cisco and industry certifications, including mock exams and exam vouchers guidance.',
  },
  {
    q: 'Is job assistance really included?',
    a: 'Absolutely. You get resume building, mock interviews, and direct referrals to our hiring partners across India.',
  },
  {
    q: 'Can I access the labs from my phone?',
    a: 'Yes. Our lab platform is fully mobile-responsive, so you can practice configurations anytime, anywhere.',
  },
]

export function FaqSection() {
  return (
    <section className="py-8">
      <SectionHeading
        eyebrow="FAQ"
        title="Questions, answered"
        description="Everything you need to know before enrolling."
      />
      <div className="px-4">
        <div className="mx-auto max-w-md rounded-3xl glass px-5 py-2">
          <Accordion>
            {FAQS.map((f, i) => (
              <AccordionItem key={f.q} value={`item-${i}`}>
                <AccordionTrigger className="py-4 text-base font-semibold">
                  {f.q}
                </AccordionTrigger>
                <AccordionContent className="text-sm leading-relaxed text-muted-foreground">
                  {f.a}
                </AccordionContent>
              </AccordionItem>
            ))}
          </Accordion>
        </div>
      </div>
    </section>
  )
}
