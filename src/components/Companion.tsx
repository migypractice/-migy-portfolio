import { useEffect, useRef, type RefObject } from 'react'
import { motion } from 'framer-motion'

const MAX_TRAVEL = 4.5 // pupil travel limit, in SVG units
const EYES = [46, 74] // eye centre x positions
const EYE_Y = 62

/**
 * Small floating companion whose pupils follow the cursor.
 * All continuous motion writes to DOM refs inside one rAF loop; React never re-renders for it.
 */
export function Companion({ glanceAt, className = '' }: { glanceAt: RefObject<HTMLElement | null>; className?: string }) {
  const svg = useRef<SVGSVGElement>(null)
  const pupils = useRef<(SVGGElement | null)[]>([])
  const lids = useRef<(SVGGElement | null)[]>([])

  useEffect(() => {
    const el = svg.current
    if (!el || matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const touch = matchMedia('(hover: none)').matches
    const target = { x: innerWidth / 2, y: innerHeight / 2 }
    const cur = { x: 0, y: 0 }
    let glance: { x: number; y: number } | null = null
    let glanceUntil = 0
    let nextGlance = 4500
    let blinkUntil = 0
    let nextBlink = 2200
    let last = performance.now()
    let raf = 0

    const onMove = (e: PointerEvent) => {
      target.x = e.clientX
      target.y = e.clientY
    }
    if (!touch) addEventListener('pointermove', onMove, { passive: true })

    const tick = (now: number) => {
      const dt = now - last
      last = now
      const r = el.getBoundingClientRect()
      const cx = r.left + r.width / 2
      const cy = r.top + r.height / 2

      // Every few seconds, glance at the main call to action.
      nextGlance -= dt
      if (nextGlance <= 0 && glanceAt.current) {
        const b = glanceAt.current.getBoundingClientRect()
        glance = { x: b.left + b.width / 2, y: b.top + b.height / 2 }
        glanceUntil = now + 1200
        nextGlance = 5000 + Math.random() * 4000
      }
      if (glance && now > glanceUntil) glance = null

      // Touch screens have no cursor: look gently down toward the content instead.
      const t = glance ?? (touch ? { x: cx, y: cy + 240 } : target)
      const dx = t.x - cx
      const dy = t.y - cy
      const dist = Math.hypot(dx, dy) || 1
      const k = Math.min(dist / 260, 1) * MAX_TRAVEL
      cur.x += ((dx / dist) * k - cur.x) * 0.12
      cur.y += ((dy / dist) * k - cur.y) * 0.12
      const tf = `translate(${cur.x.toFixed(2)} ${cur.y.toFixed(2)})`
      pupils.current.forEach((p) => p?.setAttribute('transform', tf))

      nextBlink -= dt
      if (nextBlink <= 0) {
        blinkUntil = now + 140
        nextBlink = 2800 + Math.random() * 3200
      }
      const closed = now < blinkUntil
      lids.current.forEach((l) => l && (l.style.transform = closed ? 'scaleY(0.08)' : 'scaleY(1)'))

      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('pointermove', onMove)
    }
  }, [glanceAt])

  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none ${className}`}
      initial={{ opacity: 0, scale: 0.5, y: 24 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      transition={{ type: 'spring', stiffness: 170, damping: 15, delay: 1.5 }}
    >
      <svg ref={svg} viewBox="0 0 120 120" className="size-full drop-shadow-[0_12px_30px_rgba(77,159,255,0.35)] motion-safe:animate-float">
        <defs>
          <linearGradient id="cmp-body" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stopColor="#1b2740" />
            <stop offset="1" stopColor="#0c1424" />
          </linearGradient>
          <radialGradient id="cmp-glow">
            <stop offset="0" stopColor="#4D9FFF" />
            <stop offset="1" stopColor="#4D9FFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="60" cy="19" r="11" fill="url(#cmp-glow)" opacity="0.7" />
        <line x1="60" y1="21" x2="60" y2="31" stroke="#4D9FFF" strokeWidth="2" strokeLinecap="round" />
        <circle cx="60" cy="19" r="3" fill="#4D9FFF" />
        <rect x="16" y="30" width="88" height="66" rx="24" fill="url(#cmp-body)" stroke="#4D9FFF" strokeOpacity="0.5" />
        <rect x="26" y="42" width="68" height="40" rx="16" fill="#070b14" />
        {EYES.map((x, i) => (
          <g
            key={x}
            ref={(node) => {
              lids.current[i] = node
            }}
            style={{ transformOrigin: `${x}px ${EYE_Y}px`, transition: 'transform 0.08s ease' }}
          >
            <circle cx={x} cy={EYE_Y} r="9.5" fill="#e9f1ff" />
            <g
              ref={(node) => {
                pupils.current[i] = node
              }}
            >
              <circle cx={x} cy={EYE_Y} r="4.6" fill="#0a1120" />
              <circle cx={x + 1.6} cy={EYE_Y - 1.6} r="1.4" fill="#fff" />
            </g>
          </g>
        ))}
        <ellipse cx="60" cy="110" rx="26" ry="4" fill="#4D9FFF" opacity="0.12" />
      </svg>
    </motion.div>
  )
}
