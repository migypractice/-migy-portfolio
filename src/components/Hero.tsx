import { Suspense, lazy, useRef, useState, type ReactNode } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { ArrowRight, Download } from 'lucide-react'
import { CV_URL, FULL_NAME, GITHUB } from '../data'
import { Companion } from './Companion'
import { ExtLink, GithubIcon, Lightbox, ease } from './ui'

const HeroScene = lazy(() => import('./HeroScene'))
const PORTRAIT = '/images/developer.jpg'
const NAME = 'MIGY.'
const HEADLINE = 'Building Ideas Into Digital Experiences.'

/** Static fallback for phones, reduced motion, and while the 3D scene loads. */
function Orb() {
  return (
    <div aria-hidden="true" className="absolute inset-0 grid place-items-center">
      <div className="size-[72%] rounded-full bg-[radial-gradient(circle_at_30%_30%,rgba(77,159,255,0.35),transparent_60%),radial-gradient(circle_at_70%_70%,rgba(139,124,255,0.3),transparent_60%)] blur-2xl" />
      <div className="absolute size-[86%] rounded-full border border-dashed border-accent/25 motion-safe:animate-[spin_60s_linear_infinite]" />
      <div className="absolute size-[96%] rounded-full border border-violet/15" />
    </div>
  )
}

function Chip({ children, className, delay }: { children: ReactNode; className: string; delay: number }) {
  return (
    <motion.span
      aria-hidden="true"
      className={`glass absolute rounded-full border border-line px-3.5 py-1.5 text-xs font-medium text-fg ${className}`}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1, y: [0, -8, 0] }}
      transition={{
        opacity: { delay: 1 + delay * 0.2, duration: 0.5 },
        scale: { delay: 1 + delay * 0.2, duration: 0.5 },
        y: { duration: 4 + delay, repeat: Infinity, ease: 'easeInOut', delay },
      }}
    >
      {children}
    </motion.span>
  )
}

const fadeUp = (delay: number) => ({
  initial: { opacity: 0, y: 14 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.6, ease, delay },
})

export function Hero() {
  const [open, setOpen] = useState(false)
  const exploreRef = useRef<HTMLAnchorElement>(null)
  // Decided once on load: desktop + motion allowed. Phones and reduced-motion get the static orb.
  const [show3d] = useState(
    () => matchMedia('(min-width: 768px)').matches && !matchMedia('(prefers-reduced-motion: reduce)').matches,
  )
  const { scrollY } = useScroll()
  const glowY = useTransform(scrollY, [0, 600], [0, 140])
  const portraitY = useTransform(scrollY, [0, 600], [0, 60])

  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 md:pt-40 md:pb-28">
      <motion.div aria-hidden="true" style={{ y: glowY }} className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-40 left-1/2 h-[520px] w-[820px] max-w-[150vw] -translate-x-1/2 rounded-full bg-accent/15 blur-[140px]" />
        <div className="absolute right-0 bottom-0 size-[380px] rounded-full bg-violet/10 blur-[120px]" />
      </motion.div>

      <div className="mx-auto grid max-w-6xl items-center gap-14 px-5 md:px-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div>
          <motion.p className="eyebrow" {...fadeUp(0)}>
            Hey, I'm {FULL_NAME}.
          </motion.p>

          <h1 aria-label="Migy" className="font-display text-[clamp(4.5rem,15vw,10rem)] leading-[0.9] font-bold tracking-tighter">
            <span className="block overflow-hidden pb-2">
              {NAME.split('').map((ch, i) => (
                <motion.span
                  key={i}
                  aria-hidden="true"
                  className={`inline-block ${ch === '.' ? 'text-accent' : ''}`}
                  initial={{ y: '110%', opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ duration: 0.8, ease, delay: 0.15 + i * 0.07 }}
                >
                  {ch}
                </motion.span>
              ))}
            </span>
          </h1>

          <motion.p className="mt-4 font-display text-xl font-medium md:text-2xl" {...fadeUp(0.55)}>
            But you can call me Migy. <span className="text-accent">Aspiring Full-Stack Developer.</span>
          </motion.p>

          <p className="mt-8 max-w-xl font-display text-2xl font-medium text-balance md:text-4xl">
            {HEADLINE.split(' ').map((w, i) => (
              <motion.span
                key={i}
                className="mr-[0.28em] inline-block"
                initial={{ opacity: 0, y: 18 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, ease, delay: 0.7 + i * 0.05 }}
              >
                {w}
              </motion.span>
            ))}
          </p>

          <motion.p className="mt-6 max-w-lg text-lg text-muted" {...fadeUp(1.05)}>
            I'm a developer passionate about building functional applications, exploring technology, and turning
            complex ideas into practical digital solutions.
          </motion.p>

          <motion.div className="mt-10 flex flex-wrap gap-3" {...fadeUp(1.2)}>
            <a ref={exploreRef} href="#projects" className="btn-primary">
              Explore My Work <ArrowRight size={16} />
            </a>
            <ExtLink href={GITHUB}>
              <GithubIcon className="size-4" /> Visit My GitHub
            </ExtLink>
            {CV_URL ? (
              <motion.a href={CV_URL} download="Migy-CV.pdf" className="btn-ghost" whileTap={{ scale: 0.96 }}>
                <Download size={16} /> Download CV
              </motion.a>
            ) : (
              <button
                type="button"
                disabled
                title="CV is being prepared"
                className="btn-ghost cursor-not-allowed opacity-50 hover:translate-y-0"
              >
                <Download size={16} /> CV coming soon
              </button>
            )}
          </motion.div>
        </div>

        <motion.div
          style={{ y: portraitY }}
          className="relative mx-auto aspect-square w-full max-w-[440px]"
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease, delay: 0.3 }}
        >
          <div className="absolute -inset-[12%]">
            {show3d ? (
              <Suspense fallback={<Orb />}>
                <HeroScene />
              </Suspense>
            ) : (
              <Orb />
            )}
          </div>

          <motion.button
            type="button"
            onClick={() => setOpen(true)}
            aria-label="View portrait larger"
            className="group absolute top-[19%] left-[19%] size-[62%] rounded-full bg-[conic-gradient(from_180deg,#4D9FFF,#8B7CFF,#4D9FFF)] p-[3px] shadow-[0_0_80px_rgba(77,159,255,0.25)]"
            whileHover={{ scale: 1.04, rotate: 2 }}
            whileTap={{ scale: 0.98 }}
            transition={{ type: 'spring', stiffness: 260, damping: 18 }}
          >
            <img
              src={PORTRAIT}
              alt={`Portrait of ${FULL_NAME}`}
              width={600}
              height={600}
              className="size-full rounded-full object-cover transition duration-500 group-hover:brightness-110"
            />
          </motion.button>

          <Chip className="top-[16%] left-0" delay={0}>Full-Stack</Chip>
          <Chip className="top-[34%] right-0" delay={1}>Business Systems</Chip>
          <Chip className="right-[4%] bottom-[12%]" delay={2}>Beyond the Code</Chip>
          <Companion glanceAt={exploreRef} className="absolute -bottom-2 -left-1 size-24 md:size-28" />
        </motion.div>
      </div>

      <Lightbox src={PORTRAIT} alt={`Portrait of ${FULL_NAME}`} open={open} onClose={() => setOpen(false)} />
    </section>
  )
}
