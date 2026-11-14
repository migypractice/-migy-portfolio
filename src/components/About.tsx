import { motion } from 'framer-motion'
import { Blocks, Boxes, Database, GraduationCap, Layers, MousePointerClick } from 'lucide-react'
import { Reveal, Section, ease } from './ui'

const INTERESTS = [
  { icon: Boxes, label: 'Full-stack development' },
  { icon: Layers, label: 'Business & financial systems' },
  { icon: MousePointerClick, label: 'Frontend interaction & UX' },
  { icon: Database, label: 'Backend architecture & data flow' },
  { icon: Blocks, label: 'Software problem-solving' },
  { icon: GraduationCap, label: 'Continuous learning' },
]

// Ordered by what was built, not by date. Every line maps to a public repo.
const JOURNEY = [
  {
    title: 'Foundations',
    text: 'HTML, CSS and JavaScript: learning how pages are structured, styled, and made interactive.',
    tags: ['HTML', 'CSS', 'JavaScript'],
  },
  {
    title: 'First complete applications',
    text: 'A Flask login flow with one-time passcodes and sessions, then a React + TypeScript simulator game with state, timers and a results dashboard.',
    tags: ['Flask', 'React', 'TypeScript'],
  },
  {
    title: 'Business systems',
    text: 'A financial management system with connected modules (ledger, payables, receivables, collections, disbursements), now live for Archon Nell Incorporated, and a Laravel + React HR module for performance and development.',
    tags: ['Financial Management', 'Laravel', 'HRMS'],
  },
  {
    title: 'Now',
    text: 'Going deeper into full-stack architecture: how data moves between modules, and how to make systems that hold together as they grow.',
    tags: ['Architecture', 'Data flow'],
  },
]

export function About() {
  return (
    <Section id="about" eyebrow="About" title="More Than Just Writing Code." className="bg-bg2/60">
      <div className="grid gap-14 lg:grid-cols-[1fr_1fr]">
        <div>
          <Reveal className="space-y-5 text-lg text-muted">
            <p>
              I'm Carlos Miguel Ferreras, Migy to most people. I learn by building: most of what I know about software
              came from starting a project, hitting a problem I didn't understand yet, and working through it until
              the thing ran.
            </p>
            <p>
              I'm drawn to business systems and real-world workflows: the kind of software where a transaction in one
              place has to show up correctly in three others. I care about how modules and components fit together,
              and I enjoy both sides of that, from the interface people click to the data flow behind it.
            </p>
            <p>
              I value functionality, structure, usability, and problem-solving, and I keep picking up new technologies
              to get better at all four.
            </p>
          </Reveal>

          <Reveal delay={0.15} className="mt-10 grid grid-cols-2 gap-3 sm:grid-cols-3">
            {INTERESTS.map(({ icon: Icon, label }) => (
              <div key={label} className="card flex items-start gap-3 p-4 transition hover:border-accent/40">
                <Icon size={18} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                <span className="text-sm leading-snug">{label}</span>
              </div>
            ))}
          </Reveal>
        </div>

        <div>
          <Reveal className="mb-8">
            <p className="text-sm font-semibold tracking-wide text-muted uppercase">Development journey</p>
            <p className="mt-1 text-sm text-muted">In the order it happened, by project.</p>
          </Reveal>
          <ol className="relative border-l border-white/10 pl-8">
            {JOURNEY.map((step, i) => (
              <motion.li
                key={step.title}
                className="relative pb-10 last:pb-0"
                initial={{ opacity: 0, x: 24 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, margin: '-40px' }}
                transition={{ duration: 0.6, ease, delay: i * 0.12 }}
              >
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[2.4rem] grid size-5 place-items-center rounded-full border-2 border-accent bg-bg shadow-[0_0_0_5px_rgba(77,159,255,0.15)]"
                >
                  {i === JOURNEY.length - 1 && <span className="size-2 rounded-full bg-accent motion-safe:animate-pulse" />}
                </span>
                <h3 className="font-display text-xl font-semibold">{step.title}</h3>
                <p className="mt-2 text-muted">{step.text}</p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {step.tags.map((t) => (
                    <span key={t} className="chip">{t}</span>
                  ))}
                </div>
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </Section>
  )
}
