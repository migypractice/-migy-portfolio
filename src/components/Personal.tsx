import { useState, type ReactNode } from 'react'
import { motion } from 'framer-motion'
import { ArrowLeft, Disc3, MapPin, NotebookPen, SquareCheck } from 'lucide-react'
import { FULL_NAME, GITHUB } from '../data'
import { BUCKET, ENJOY, JOURNAL, MUSIC, NOW, PERSON, PLAYING } from '../personal'
import { ExtLink, GithubIcon, Lightbox, Reveal, SocialLinks, ease } from './ui'

const PORTRAIT = '/images/personal.jpg'
const YEAR = new Date().getFullYear()
const isPlaceholder = (s: string) => s.startsWith('[') && s.endsWith(']')

/** Bracketed strings from personal.ts render as visible notes-to-self until replaced. */
function Item({ text, className = '' }: { text: string; className?: string }) {
  return isPlaceholder(text) ? (
    <span className={`placeholder ${className}`}>{text.slice(1, -1)}</span>
  ) : (
    <span className={`pill ${className}`}>{text}</span>
  )
}

function Pills({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {items.map((t) => (
        <li key={t}>
          <Item text={t} />
        </li>
      ))}
    </ul>
  )
}

function PSection({ id, eyebrow, title, children, className = '' }: { id: string; eyebrow: string; title: string; children: ReactNode; className?: string }) {
  return (
    <section id={id} className={`scroll-mt-20 py-16 md:py-28 ${className}`}>
      <div className="mx-auto max-w-5xl px-5 md:px-8">
        <Reveal className="mb-8 max-w-2xl md:mb-10">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="font-serif text-[clamp(1.9rem,5.5vw,3rem)] leading-tight font-semibold tracking-tight text-balance">{title}</h2>
        </Reveal>
        {children}
      </div>
    </section>
  )
}

function Polaroid({
  src,
  alt,
  caption,
  rotate = -2,
  onClick,
  className = '',
  position = '50% 30%',
}: {
  src: string
  alt: string
  caption: string
  rotate?: number
  onClick?: () => void
  className?: string
  position?: string
}) {
  const img = <img src={src} alt={alt} loading="lazy" className="aspect-[4/5] w-full object-cover" style={{ objectPosition: position }} width={480} height={600} />
  return (
    <motion.div className={`polaroid ${className}`} style={{ rotate }} whileHover={{ rotate: 0, y: -6, scale: 1.02 }} transition={{ type: 'spring', stiffness: 220, damping: 18 }}>
      <span className="tape" aria-hidden="true" />
      {onClick ? (
        <button type="button" onClick={onClick} aria-label={`View larger: ${caption}`} className="block w-full cursor-zoom-in">
          {img}
        </button>
      ) : (
        img
      )}
      <p className="absolute inset-x-0 bottom-2 px-2 text-center font-hand text-xl text-[#151b2b] md:text-2xl">{caption}</p>
    </motion.div>
  )
}

function Note({ title, children, className = '' }: { title: string; children: ReactNode; className?: string }) {
  return (
    <Reveal className={`card p-5 transition-colors hover:border-accent/40 ${className}`}>
      <h3 className="mb-3 font-serif text-lg font-semibold">{title}</h3>
      {children}
    </Reveal>
  )
}

function Prose({ text }: { text: string }) {
  return isPlaceholder(text) ? <Item text={text} /> : <p className="leading-relaxed text-muted">{text}</p>
}

export function Personal({ onBack }: { onBack: () => void }) {
  const [lightbox, setLightbox] = useState<{ src: string; alt: string } | null>(null)

  return (
    <>
      {/* Hello */}
      <section id="home" className="dotgrid relative overflow-hidden pt-28 pb-14 md:pt-40 md:pb-24">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 md:grid-cols-[1fr_0.75fr] md:gap-12 md:px-8">
          <div>
            <motion.p className="eyebrow" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease }}>
              Personal side
            </motion.p>
            <motion.h1
              className="font-serif text-[clamp(2.4rem,9vw,4.5rem)] leading-[1.05] font-semibold tracking-tight text-balance"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, ease, delay: 0.1 }}
            >
              {FULL_NAME}
            </motion.h1>
            <motion.p className="mt-3 font-hand text-2xl text-accent md:text-3xl" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.6, delay: 0.5 }}>
              but you can call me Migy
            </motion.p>
            <motion.p className="mt-6 max-w-md text-lg text-muted md:text-xl" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.6 }}>
              {PERSON.intro}
            </motion.p>
            <motion.div className="mt-8 flex flex-wrap gap-3" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease, delay: 0.75 }}>
              <a href="#person" className="btn-primary">Meet the person</a>
              <ExtLink href={GITHUB}>
                <GithubIcon className="size-4" /> GitHub
              </ExtLink>
            </motion.div>
          </div>
          <motion.div initial={{ opacity: 0, scale: 0.92, rotate: 6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} transition={{ duration: 0.9, ease, delay: 0.3 }}>
            <Polaroid
              src={PORTRAIT}
              alt={`${FULL_NAME}, personal portrait`}
              caption="hi, it's me"
              rotate={3}
              onClick={() => setLightbox({ src: PORTRAIT, alt: `${FULL_NAME}, personal portrait` })}
              className="mx-auto w-full max-w-[280px] md:max-w-xs"
            />
          </motion.div>
        </div>
      </section>

      {/* 1. About the person */}
      <PSection id="person" eyebrow="About the person" title="The parts of me that don't show up in a commit log.">
        <div className="grid gap-4 md:grid-cols-2 md:gap-5">
          <Note title="Personality"><Prose text={PERSON.personality} /></Note>
          <Note title="Interests"><Pills items={PERSON.interests} /></Note>
          <Note title="Things that make me happy"><Prose text={PERSON.happy} /></Note>
          <Note title="Outside programming"><Prose text={PERSON.outside} /></Note>
        </div>
      </PSection>

      {/* 2. Currently playing */}
      <PSection id="playing" eyebrow="Currently playing" title="Controller in hand." className="bg-bg2">
        <div className="grid gap-8 md:grid-cols-[1fr_1fr] md:gap-10">
          <div className="space-y-4 md:space-y-5">
            <Note title="Playing now"><Pills items={PLAYING.current} /></Note>
            <Note title="All-time favourites"><Prose text={PLAYING.favorites} /></Note>
            <Reveal className="card relative overflow-hidden p-5">
              <div aria-hidden="true" className="absolute -top-10 -right-10 size-40 rounded-full border-[14px] border-accent/10" />
              <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-accent/10 text-accent"><Disc3 size={18} aria-hidden="true" className="motion-safe:animate-[spin_6s_linear_infinite]" /></span>
                <h3 className="font-serif text-lg font-semibold">Into right now</h3>
              </div>
              <p className="leading-relaxed text-muted">{MUSIC.text}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {MUSIC.genres.map((g) => <li key={g} className="pill">{g}</li>)}
              </ul>
              <ol className="mt-4 divide-y divide-line border-t border-line">
                {MUSIC.artists.map((a, i) => (
                  <li key={a} className="flex items-center gap-4 py-2.5">
                    <span className="w-6 font-hand text-xl text-accent">{String(i + 1).padStart(2, '0')}</span>
                    <span className="font-serif text-lg">{a}</span>
                  </li>
                ))}
              </ol>
            </Reveal>
          </div>
          <div className="self-start pt-2 md:pt-6">
            {PLAYING.memories.map((m, i) => (
              <Reveal key={m.src} delay={0.1 * i}>
                <Polaroid
                  src={m.src}
                  alt={m.caption}
                  caption={m.caption}
                  rotate={i % 2 ? 3 : -3}
                  position="50% 50%"
                  onClick={() => setLightbox({ src: m.src, alt: m.caption })}
                  className="mx-auto w-full max-w-[300px] md:max-w-sm"
                />
              </Reveal>
            ))}
          </div>
        </div>
      </PSection>

      {/* 3. What I enjoy */}
      <PSection id="enjoy" eyebrow="What I enjoy" title="Small joys, sorted.">
        <div className="grid gap-4 sm:grid-cols-2 md:gap-5">
          {ENJOY.map(({ category, icon: Icon, items }) => (
            <Reveal key={category} className="card p-5 transition-colors hover:border-accent/40">
              <div className="mb-3 flex items-center gap-3">
                <span className="grid size-9 place-items-center rounded-xl bg-accent/10 text-accent"><Icon size={18} aria-hidden="true" /></span>
                <h3 className="font-serif text-lg font-semibold">{category}</h3>
              </div>
              {items.length === 1 && items[0].length > 60 ? <Prose text={items[0]} /> : <Pills items={items} />}
            </Reveal>
          ))}
        </div>
      </PSection>

      {/* 4. Currently... */}
      <PSection id="now" eyebrow="Currently…" title="What's on my desk this season." className="bg-bg2">
        <ol className="grid gap-4 md:grid-cols-2 md:gap-5">
          {NOW.map(({ label, text }, i) => (
            <motion.li
              key={label}
              className="card flex gap-4 p-5"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, ease, delay: i * 0.08 }}
            >
              <span className="w-24 shrink-0 font-hand text-2xl leading-tight text-accent md:text-3xl">{label}</span>
              <p className="text-muted">{text}</p>
            </motion.li>
          ))}
        </ol>
      </PSection>

      {/* 5. Bucket list */}
      <PSection id="bucket" eyebrow="My bucket list" title="Things I Want to Experience.">
        <div className="grid gap-4 md:grid-cols-3 md:gap-5">
          <Note title="Want to learn"><Prose text={BUCKET.learn} /></Note>
          <Note title="Experiences"><Prose text={BUCKET.experiences} /></Note>
          <Note title="Personal goals"><Prose text={BUCKET.goals} /></Note>
        </div>
        <Reveal className="mt-8 md:mt-10">
          <h3 className="mb-4 flex items-center gap-2 font-serif text-lg font-semibold">
            <MapPin size={18} className="text-accent" aria-hidden="true" /> Places I want to visit
          </h3>
          <ul className="grid grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">
            {BUCKET.places.map(({ name, from, to, photo }, i) => (
              <motion.li
                key={name}
                className="group relative aspect-[3/4] overflow-hidden rounded-2xl border border-line shadow-[0_10px_30px_rgba(21,27,43,0.08)]"
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, ease, delay: i * 0.08 }}
                whileHover={{ y: -6 }}
              >
                {photo ? (
                  <img src={photo} alt={name} loading="lazy" className="absolute inset-0 size-full object-cover transition duration-700 group-hover:scale-105" />
                ) : (
                  <div aria-hidden="true" className="absolute inset-0 transition duration-700 group-hover:scale-105" style={{ background: `linear-gradient(160deg, ${from}, ${to})` }}>
                    <div className="absolute inset-x-0 bottom-0 h-1/3 bg-[radial-gradient(ellipse_at_bottom,rgba(255,255,255,0.35),transparent_70%)]" />
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.25),transparent_45%)]" />
                  </div>
                )}
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent p-3 md:p-4">
                  <SquareCheck size={16} className="mb-1 text-white/70" aria-hidden="true" />
                  <span className="font-serif text-lg font-semibold text-white md:text-xl">{name}</span>
                </div>
              </motion.li>
            ))}
          </ul>
        </Reveal>
      </PSection>

      {/* 6. Journal */}
      <PSection id="journal" eyebrow="Personal journal" title="Notes to My Future Self." className="bg-bg2">
        <div className="grid gap-5 md:grid-cols-3 md:gap-6">
          {JOURNAL.map((entry, i) => (
            <Reveal key={entry.title} delay={i * 0.1} className="card ruled relative overflow-hidden px-6 pt-5 pb-7">
              <span aria-hidden="true" className="tape !w-16" />
              <NotebookPen size={16} className="absolute top-4 right-4 text-muted/60" aria-hidden="true" />
              {entry.date && <p className="font-hand text-xl text-accent">{entry.date}</p>}
              <h3 className="pr-6 font-serif text-xl font-semibold">{entry.title}</h3>
              <p className="mt-2 text-muted">{entry.text}</p>
            </Reveal>
          ))}
        </div>
      </PSection>

      {/* 7. Back to developer side */}
      <section className="py-16 md:py-28">
        <div className="mx-auto max-w-5xl px-5 md:px-8">
          <Reveal className="relative overflow-hidden rounded-3xl bg-[#080b12] px-6 py-12 text-center text-[#f5f7fa] shadow-[0_30px_80px_rgba(21,27,43,0.25)] md:px-16 md:py-14">
            <div aria-hidden="true" className="pointer-events-none absolute -top-20 left-1/2 h-60 w-[520px] max-w-[150vw] -translate-x-1/2 rounded-full bg-[#4d9fff]/25 blur-[100px]" />
            <p className="mb-3 text-xs font-semibold tracking-[0.22em] text-[#4d9fff] uppercase">Back to my developer side</p>
            <h2 className="font-display text-[clamp(1.8rem,5vw,3rem)] leading-tight font-semibold tracking-tight text-balance">
              That's the person. <span className="text-[#4d9fff]">Now see what he builds.</span>
            </h2>
            <button
              type="button"
              onClick={onBack}
              className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-full bg-[#4d9fff] px-6 py-3 text-sm font-semibold text-[#080b12] shadow-[0_8px_30px_rgba(77,159,255,0.4)] transition hover:-translate-y-0.5"
            >
              <ArrowLeft size={16} /> Switch to Developer Side
            </button>
          </Reveal>
          <footer className="mt-12 flex flex-col items-center justify-between gap-5 border-t border-line pt-8 text-sm text-muted sm:flex-row">
            <span>© {YEAR} {FULL_NAME}</span>
            <SocialLinks compact />
          </footer>
        </div>
      </section>

      <Lightbox src={lightbox?.src ?? ''} alt={lightbox?.alt ?? ''} open={lightbox !== null} onClose={() => setLightbox(null)} />
    </>
  )
}
