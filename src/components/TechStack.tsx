import { motion } from 'framer-motion'
import { CodeXml, Server, Wrench } from 'lucide-react'
import { TECH } from '../data'
import { Reveal, Section, ease } from './ui'

const ICONS = { Frontend: CodeXml, Backend: Server, Tools: Wrench } as const

export function TechStack() {
  return (
    <Section
      id="stack"
      eyebrow="Tech stack"
      title="Tools I've actually shipped with."
      intro="Every item here appears in at least one of my public repositories."
      className="bg-bg2/60"
    >
      <div className="grid gap-6 md:grid-cols-3">
        {TECH.map(({ category, items }, ci) => {
          const Icon = ICONS[category as keyof typeof ICONS]
          return (
            <Reveal key={category} delay={ci * 0.1} className="card p-6">
              <div className="mb-5 flex items-center gap-3">
                <span className="grid size-10 place-items-center rounded-xl bg-accent/10 text-accent">
                  <Icon size={20} aria-hidden="true" />
                </span>
                <h3 className="font-display text-lg font-semibold">{category}</h3>
              </div>
              <ul className="flex flex-wrap gap-2">
                {items.map((t, i) => (
                  <motion.li
                    key={t}
                    className="cursor-default rounded-full border border-white/10 bg-bg/50 px-3.5 py-1.5 text-sm font-medium"
                    initial={{ opacity: 0, scale: 0.85 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.4, ease, delay: ci * 0.1 + i * 0.05 }}
                    whileHover={{ y: -3, borderColor: 'rgba(77,159,255,0.6)', color: '#4D9FFF' }}
                  >
                    {t}
                  </motion.li>
                ))}
              </ul>
            </Reveal>
          )
        })}
      </div>
    </Section>
  )
}
