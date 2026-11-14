import { motion } from 'framer-motion'
import { ArrowUpRight, BadgeCheck } from 'lucide-react'
import { ARCHON_EXTRA_MODULES, ARCHON_MODULES, ARCHON_STACK, ARCHON_URL, GITHUB } from '../data'
import { ExtLink, GithubIcon, Reveal, Section, ease } from './ui'

const SIDEBAR = ['Dashboard', 'General Ledger', 'Accounts Payable', 'Accounts Receivable', 'Collection', 'Disbursement']
const BARS = [0.55, 0.8, 0.45, 0.9, 0.65, 0.7, 0.5]

/** Custom interface illustration of the live app (not a screenshot). */
function Preview() {
  return (
    <a
      href={ARCHON_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Open the Archon Nell Financial Management System (opens in a new tab)"
      className="group block"
    >
      <motion.div
        className="card relative overflow-hidden bg-bg2 p-3 shadow-[0_30px_80px_rgba(0,0,0,0.45)]"
        whileHover={{ y: -6, rotateX: 2, rotateY: -3 }}
        transition={{ type: 'spring', stiffness: 200, damping: 20 }}
        style={{ transformPerspective: 1200 }}
      >
        <div aria-hidden="true" className="flex h-[300px] gap-3 text-[10px] md:h-[340px]">
          <div className="hidden w-36 shrink-0 flex-col gap-1 rounded-xl bg-bg/70 p-3 sm:flex">
            <div className="mb-3 flex items-center gap-2 px-1">
              <span className="size-4 rounded bg-accent/80" />
              <span className="h-2 w-16 rounded bg-white/30" />
            </div>
            {SIDEBAR.map((s, i) => (
              <div key={s} className={`flex items-center gap-2 rounded-lg px-2 py-1.5 ${i === 0 ? 'bg-accent/15 text-accent' : 'text-muted'}`}>
                <span className={`size-1.5 rounded-full ${i === 0 ? 'bg-accent' : 'bg-white/20'}`} />
                <span>{s}</span>
              </div>
            ))}
          </div>
          <div className="flex min-w-0 flex-1 flex-col gap-3">
            <div className="grid grid-cols-3 gap-2">
              {['Total Revenue', 'Payables', 'Receivables'].map((k, i) => (
                <div key={k} className="rounded-xl bg-bg/70 p-3">
                  <div className="text-muted">{k}</div>
                  <div className="mt-1.5 h-3 w-3/4 rounded bg-white/25" />
                  <div className={`mt-2 h-1 w-1/2 rounded ${i === 1 ? 'bg-violet/70' : 'bg-accent/70'}`} />
                </div>
              ))}
            </div>
            <div className="flex flex-1 flex-col rounded-xl bg-bg/70 p-3">
              <div className="mb-2 flex items-center justify-between text-muted">
                <span>Cash flow</span>
                <span className="h-2 w-10 rounded bg-white/15" />
              </div>
              <div className="flex flex-1 items-end gap-2">
                {BARS.map((h, i) => (
                  <motion.div
                    key={i}
                    className="flex-1 origin-bottom rounded-t bg-gradient-to-t from-accent/30 to-accent"
                    style={{ height: `${h * 100}%` }}
                    initial={{ scaleY: 0 }}
                    whileInView={{ scaleY: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease, delay: 0.3 + i * 0.07 }}
                  />
                ))}
              </div>
            </div>
            <div className="rounded-xl bg-bg/70 p-3">
              {[0, 1, 2].map((r) => (
                <div key={r} className="flex items-center gap-3 py-1.5 text-muted">
                  <span className="h-2 w-10 rounded bg-white/15" />
                  <span className="h-2 flex-1 rounded bg-white/10" />
                  <span className={`h-2 w-12 rounded ${r === 1 ? 'bg-violet/50' : 'bg-accent/50'}`} />
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-accent/10 opacity-0 transition group-hover:opacity-100" />
        <span className="absolute right-4 bottom-4 inline-flex items-center gap-1 rounded-full bg-accent px-3 py-1.5 text-xs font-semibold text-bg opacity-0 shadow-lg transition group-hover:opacity-100">
          Open live app <ArrowUpRight size={14} />
        </span>
      </motion.div>
    </a>
  )
}

export function Featured() {
  return (
    <Section
      id="projects"
      eyebrow="Featured project"
      title="Financial Management System — Archon Nell Incorporated"
      intro="A financial management system designed around connected financial transactions, business workflows, and financial reporting."
    >
      <div className="grid items-start gap-12 lg:grid-cols-[1.15fr_1fr]">
        <Reveal>
          <Preview />
        </Reveal>

        <Reveal delay={0.15} className="space-y-8">
          <a
            href={ARCHON_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Archon Nell Incorporated — open the live application"
            className="inline-block rounded-2xl bg-white p-5 shadow-[0_10px_40px_rgba(0,0,0,0.3)] transition hover:-translate-y-0.5 hover:shadow-[0_14px_50px_rgba(77,159,255,0.25)]"
          >
            <img src="/archon-nell-logo.png" alt="Archon Nell Incorporated" width={290} height={80} className="h-16 w-auto object-contain" />
          </a>

          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">What it covers</p>
            <ul className="grid gap-2 sm:grid-cols-2">
              {ARCHON_MODULES.map((m) => (
                <li key={m} className="flex items-start gap-2 text-sm">
                  <BadgeCheck size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
                  {m}
                </li>
              ))}
            </ul>
            <p className="mt-3 text-sm text-muted">Also: {ARCHON_EXTRA_MODULES.join(', ')}.</p>
          </div>

          <div>
            <p className="mb-3 text-sm font-semibold tracking-wide text-muted uppercase">Built with</p>
            <div className="flex flex-wrap gap-2">
              {ARCHON_STACK.map((t) => (
                <span key={t} className="chip">{t}</span>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <ExtLink href={ARCHON_URL} primary>
              View Live Application <ArrowUpRight size={16} />
            </ExtLink>
            <ExtLink href={`${GITHUB}/capstone-project`}>
              <GithubIcon className="size-4" /> Source
            </ExtLink>
          </div>
        </Reveal>
      </div>
    </Section>
  )
}
