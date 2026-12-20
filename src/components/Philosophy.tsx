import { motion } from 'framer-motion'
import { Blocks, Briefcase, Database, Layers, ShieldCheck, Workflow } from 'lucide-react'
import { Reveal, Section, ease } from './ui'

const POINTS = [
  { icon: Briefcase, title: 'Real-world business scenarios', text: 'Software should mirror how the business actually works, not an idealised version of it.' },
  { icon: Workflow, title: 'Workflow automation', text: 'If a person repeats the same steps every day, the system should carry them.' },
  { icon: Database, title: 'Data consistency', text: 'A number recorded in one module has to mean the same thing everywhere it shows up.' },
  { icon: Blocks, title: 'Module integration', text: 'Payables, receivables, collections and reports are not separate apps. They are one flow.' },
  { icon: ShieldCheck, title: 'Exception handling', text: 'The interesting cases are the ones that go wrong: a reversed payment, a partial collection, a late entry.' },
  { icon: Layers, title: 'Beyond basic CRUD', text: 'Create, read, update and delete is the start. The value is in what connects those operations.' },
]

// A transaction at the centre, the modules it touches around it.
const NODES = [
  { label: 'General Ledger', angle: -90 },
  { label: 'Payables', angle: -30 },
  { label: 'Receivables', angle: 30 },
  { label: 'Reports', angle: 90 },
  { label: 'Disbursements', angle: 150 },
  { label: 'Collections', angle: 210 },
]
const R = 150
const C = 210

function Diagram() {
  return (
    <svg viewBox="0 0 420 420" role="img" aria-label="Diagram: a transaction connected to general ledger, payables, receivables, reports, disbursements and collections" className="mx-auto w-full max-w-[460px]">
      <defs>
        <radialGradient id="core" cx="50%" cy="50%">
          <stop offset="0%" stopColor="#4D9FFF" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#4D9FFF" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx={C} cy={C} r={R} fill="none" stroke="rgba(255,255,255,0.06)" strokeDasharray="3 6" />
      {NODES.map(({ label, angle }, i) => {
        const a = (angle * Math.PI) / 180
        const x = C + Math.cos(a) * R
        const y = C + Math.sin(a) * R
        return (
          <g key={label}>
            <motion.line
              x1={C}
              y1={C}
              x2={x}
              y2={y}
              stroke="rgba(77, 159, 255, 0.45)"
              strokeWidth="1.5"
              initial={{ pathLength: 0, opacity: 0 }}
              whileInView={{ pathLength: 1, opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.9, ease, delay: 0.2 + i * 0.1 }}
            />
            <motion.circle
              r="3"
              fill="#F5F7FA"
              initial={{ cx: C, cy: C, opacity: 0 }}
              whileInView={{ cx: [C, x], cy: [C, y], opacity: [0, 1, 0] }}
              viewport={{ once: false }}
              transition={{ duration: 2.4, repeat: Infinity, repeatDelay: 1.2, ease: 'easeInOut', delay: i * 0.4 }}
            />
            <motion.g
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease, delay: 0.6 + i * 0.1 }}
              style={{ transformOrigin: `${x}px ${y}px` }}
            >
              <circle cx={x} cy={y} r="34" fill="#141B28" stroke="rgba(77,159,255,0.35)" />
              <text x={x} y={y + 4} textAnchor="middle" fontSize="10.5" fontWeight="600" fill="#F5F7FA" fontFamily="Inter, system-ui, sans-serif">
                {label}
              </text>
            </motion.g>
          </g>
        )
      })}
      <motion.circle cx={C} cy={C} r="60" fill="url(#core)" animate={{ opacity: [0.35, 0.7, 0.35] }} transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut' }} />
      <circle cx={C} cy={C} r="40" fill="#101521" stroke="#4D9FFF" strokeWidth="1.5" />
      <text x={C} y={C - 2} textAnchor="middle" fontSize="11" fontWeight="700" fill="#F5F7FA" fontFamily="Space Grotesk, Inter, sans-serif">
        Transaction
      </text>
      <text x={C} y={C + 12} textAnchor="middle" fontSize="8.5" fill="#929BAA" fontFamily="Inter, system-ui, sans-serif">
        one event, many effects
      </text>
    </svg>
  )
}

export function Philosophy() {
  return (
    <Section id="philosophy" eyebrow="Development philosophy" title="I Don't Just Build Features. I Think About Systems.">
      <div className="grid items-center gap-14 lg:grid-cols-[1fr_1fr]">
        <Reveal>
          <Diagram />
        </Reveal>
        <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          {POINTS.map(({ icon: Icon, title, text }, i) => (
            <motion.li
              key={title}
              className="flex gap-4"
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.6, ease, delay: i * 0.08 }}
            >
              <span className="mt-0.5 grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent">
                <Icon size={18} aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-semibold">{title}</h3>
                <p className="mt-1 text-sm text-muted">{text}</p>
              </div>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  )
}
