import { AnimatePresence, motion, type HTMLMotionProps } from 'framer-motion'
import { Mail, X } from 'lucide-react'
import { useEffect, type ReactNode } from 'react'
import { SOCIALS, type SocialName } from '../data'

export const ease: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function Reveal({ delay = 0, ...props }: HTMLMotionProps<'div'> & { delay?: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-60px' }}
      transition={{ duration: 0.7, ease, delay }}
      {...props}
    />
  )
}

export function Section({
  id,
  eyebrow,
  title,
  intro,
  children,
  className = '',
}: {
  id: string
  eyebrow: string
  title: string
  intro?: string
  children: ReactNode
  className?: string
}) {
  return (
    <section id={id} className={`scroll-mt-20 py-24 md:py-32 ${className}`}>
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <Reveal className="mb-14 max-w-2xl">
          <p className="eyebrow">{eyebrow}</p>
          <h2 className="font-display text-3xl font-semibold tracking-tight text-balance md:text-5xl">{title}</h2>
          {intro && <p className="mt-5 text-lg text-muted">{intro}</p>}
        </Reveal>
        {children}
      </div>
    </section>
  )
}

export function ExtLink({
  href,
  children,
  primary = false,
  className = '',
  label,
}: {
  href: string
  children: ReactNode
  primary?: boolean
  className?: string
  label?: string
}) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`${primary ? 'btn-primary' : 'btn-ghost'} ${className}`}
    >
      {children}
    </a>
  )
}

export function Lightbox({ src, alt, open, onClose }: { src: string; alt: string; open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={alt}
          className="fixed inset-0 z-50 grid place-items-center bg-bg/90 p-6 backdrop-blur-sm"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
        >
          <motion.img
            src={src}
            alt={alt}
            className="max-h-[85vh] max-w-full rounded-2xl shadow-2xl"
            initial={{ scale: 0.9, y: 20 }}
            animate={{ scale: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0 }}
            transition={{ duration: 0.35, ease }}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            autoFocus
            onClick={onClose}
            aria-label="Close"
            className="absolute top-5 right-5 grid size-11 place-items-center rounded-full border border-line bg-card/80 text-fg"
          >
            <X size={20} />
          </button>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function FacebookIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M24 12.07C24 5.41 18.63 0 12 0S0 5.41 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.04V9.41c0-3.02 1.8-4.7 4.54-4.7 1.31 0 2.68.24 2.68.24v2.97h-1.5c-1.5 0-1.96.93-1.96 1.89v2.26h3.32l-.53 3.49h-2.79V24C19.61 23.1 24 18.1 24 12.07z" />
    </svg>
  )
}

function InstagramIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" className={className}>
      <rect x="2.5" y="2.5" width="19" height="19" rx="5" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="17.4" cy="6.6" r="0.6" fill="currentColor" />
    </svg>
  )
}

export function SocialIcon({ name, className = '' }: { name: SocialName; className?: string }) {
  if (name === 'GitHub') return <GithubIcon className={className} />
  if (name === 'Facebook') return <FacebookIcon className={className} />
  if (name === 'Instagram') return <InstagramIcon className={className} />
  return <Mail className={className} aria-hidden="true" />
}

/** Social links. `compact` = round icon buttons (44px touch targets); otherwise cards with the handle. */
export function SocialLinks({ compact = false, className = '' }: { compact?: boolean; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-3 ${compact ? '' : 'sm:grid sm:grid-cols-2 lg:grid-cols-4'} ${className}`}>
      {SOCIALS.map(({ name, href, handle }) => {
        const external = !href.startsWith('mailto:')
        const label = name === 'Email' ? `Email ${handle}` : `${name}: ${handle} (opens in a new tab)`
        return (
          <li key={name} className={compact ? '' : 'min-w-0 flex-1'}>
            <motion.a
              href={href}
              aria-label={label}
              title={handle}
              target={external ? '_blank' : undefined}
              rel={external ? 'noopener noreferrer' : undefined}
              whileHover={{ y: -3 }}
              whileTap={{ scale: 0.96 }}
              className={
                compact
                  ? 'grid size-11 place-items-center rounded-full border border-line text-muted transition-colors hover:border-accent/60 hover:text-accent'
                  : 'card flex min-h-11 items-center gap-3 p-4 transition-colors hover:border-accent/50'
              }
            >
              <span className={compact ? '' : 'grid size-10 shrink-0 place-items-center rounded-xl bg-accent/10 text-accent'}>
                <SocialIcon name={name} className="size-[18px]" />
              </span>
              {!compact && (
                <span className="min-w-0">
                  <span className="block text-sm font-semibold">{name}</span>
                  <span className="block truncate text-xs text-muted">{handle}</span>
                </span>
              )}
            </motion.a>
          </li>
        )
      })}
    </ul>
  )
}

export function GithubIcon({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" className={className}>
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.1.79-.25.79-.56v-2.17c-3.2.7-3.87-1.37-3.87-1.37-.52-1.33-1.28-1.68-1.28-1.68-1.04-.71.08-.7.08-.7 1.15.08 1.76 1.19 1.76 1.19 1.03 1.76 2.69 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.42-2.7 5.39-5.26 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.67.8.56A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5Z" />
    </svg>
  )
}
