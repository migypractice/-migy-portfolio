import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { Activity, ArrowUpRight, ChartColumn, Lock, Receipt } from 'lucide-react'
import type { MouseEvent, ReactNode } from 'react'
import { GITHUB, PROJECTS, type Project } from '../data'
import { ExtLink, GithubIcon, Reveal, Section, ease } from './ui'

function TiltCard({ children, className = '' }: { children: ReactNode; className?: string }) {
  const x = useMotionValue(0)
  const y = useMotionValue(0)
  const rotateX = useSpring(useTransform(y, [-0.5, 0.5], [7, -7]), { stiffness: 220, damping: 22 })
  const rotateY = useSpring(useTransform(x, [-0.5, 0.5], [-7, 7]), { stiffness: 220, damping: 22 })

  const onMove = (e: MouseEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect()
    x.set((e.clientX - r.left) / r.width - 0.5)
    y.set((e.clientY - r.top) / r.height - 0.5)
  }
  const reset = () => {
    x.set(0)
    y.set(0)
  }

  return (
    <motion.div
      onMouseMove={onMove}
      onMouseLeave={reset}
      style={{ rotateX, rotateY, transformPerspective: 1000 }}
      className={className}
    >
      {children}
    </motion.div>
  )
}

/** Small per-project illustration so each card has its own identity. */
function Thumb({ slug, hue }: Pick<Project, 'slug' | 'hue'>) {
  const bg = `linear-gradient(135deg, hsl(${hue} 80% 60% / 0.22), hsl(${hue + 40} 70% 55% / 0.08)), var(--color-bg2)`
  return (
    <div style={{ background: bg }} className="relative h-44 overflow-hidden rounded-xl border border-white/5">
      <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
        {slug === 'capstone' && (
          <div className="w-3/4 space-y-2">
            {[0.9, 0.65, 0.8].map((w, i) => (
              <div key={i} className="flex items-center gap-2 rounded-lg bg-bg/60 px-3 py-2">
                <Receipt size={14} style={{ color: `hsl(${hue} 90% 70%)` }} />
                <span className="h-1.5 rounded bg-white/15" style={{ width: `${w * 60}%` }} />
                <span className="ml-auto h-1.5 w-8 rounded" style={{ background: `hsl(${hue} 90% 70% / .7)` }} />
              </div>
            ))}
          </div>
        )}
        {slug === 'logistic' && (
          <div className="flex flex-col items-center gap-4">
            <Lock size={28} style={{ color: `hsl(${hue} 90% 75%)` }} />
            <div className="flex gap-1.5">
              {'482910'.split('').map((d, i) => (
                <span key={i} className="grid size-8 place-items-center rounded-md border border-white/10 bg-bg/60 font-mono text-sm" style={{ color: i < 4 ? `hsl(${hue} 90% 78%)` : 'transparent' }}>
                  {d}
                </span>
              ))}
            </div>
          </div>
        )}
        {slug === 'hrm' && (
          <div className="flex h-24 items-end gap-2">
            {[0.4, 0.7, 0.55, 0.9, 0.65, 0.8].map((h, i) => (
              <span key={i} className="w-5 rounded-t" style={{ height: `${h * 100}%`, background: `hsl(${hue} 70% ${55 + i * 3}% / .8)` }} />
            ))}
            <ChartColumn size={18} className="mb-1 ml-2" style={{ color: `hsl(${hue} 80% 70%)` }} />
          </div>
        )}
        {slug === 'medical' && (
          <div className="w-3/4 rounded-xl border border-white/10 bg-bg/60 p-3">
            <div className="flex items-center gap-3">
              <span className="size-9 rounded-md" style={{ background: `hsl(${hue} 70% 60% / .4)` }} />
              <div className="space-y-1.5">
                <span className="block h-1.5 w-24 rounded bg-white/20" />
                <span className="block h-1.5 w-16 rounded bg-white/10" />
              </div>
            </div>
            <div className="mt-3 flex items-center gap-2">
              <Activity size={14} style={{ color: `hsl(${hue} 90% 70%)` }} />
              <svg viewBox="0 0 120 20" className="h-5 flex-1" fill="none" stroke={`hsl(${hue} 90% 70%)`} strokeWidth="1.5">
                <path d="M0 10h30l5-8 6 16 6-12 4 4h69" />
              </svg>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export function Projects() {
  return (
    <Section
      id="more-projects"
      eyebrow="GitHub portfolio"
      title="Other things I've built."
      intro="Descriptions come from reading each repository's source, not from guesswork."
    >
      <motion.ul
        className="grid gap-6 md:grid-cols-2"
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, margin: '-60px' }}
        variants={{ show: { transition: { staggerChildren: 0.12 } } }}
      >
        {PROJECTS.map((p) => (
          <motion.li
            key={p.slug}
            variants={{ hidden: { opacity: 0, y: 36 }, show: { opacity: 1, y: 0, transition: { duration: 0.7, ease } } }}
          >
            <TiltCard className="card group h-full p-5 transition-colors hover:border-accent/40">
              <Thumb slug={p.slug} hue={p.hue} />
              <h3 className="mt-5 font-display text-xl font-semibold">{p.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.description}</p>
              <div className="mt-4 flex flex-wrap gap-2">
                {p.stack.map((t) => (
                  <span key={t} className="chip">{t}</span>
                ))}
              </div>
              <div className="mt-6 flex flex-wrap gap-3">
                <ExtLink href={p.repo} className="!px-4 !py-2" label={`${p.name} repository (opens in a new tab)`}>
                  <GithubIcon className="size-4" /> Repository
                </ExtLink>
                {p.live && (
                  <ExtLink href={p.live} primary className="!px-4 !py-2" label={`${p.name} live demo (opens in a new tab)`}>
                    Live Demo <ArrowUpRight size={14} />
                  </ExtLink>
                )}
              </div>
            </TiltCard>
          </motion.li>
        ))}
      </motion.ul>

      <Reveal className="mt-10 text-center">
        <ExtLink href={GITHUB}>
          <GithubIcon className="size-4" /> See everything on GitHub
        </ExtLink>
      </Reveal>
    </Section>
  )
}
