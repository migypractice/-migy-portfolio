import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { FULL_NAME, GITHUB, type Mode } from '../data'
import { GithubIcon } from './ui'

type Item = { readonly id: string; readonly label: string }

function ModeToggle({ mode, onMode, id, className = '' }: { mode: Mode; onMode: (m: Mode) => void; id: string; className?: string }) {
  return (
    <div role="group" aria-label="Choose experience" className={`flex rounded-full border border-line bg-card/70 p-1 text-xs font-semibold ${className}`}>
      {(['developer', 'personal'] as const).map((m) => {
        const on = mode === m
        return (
          <button
            key={m}
            type="button"
            aria-pressed={on}
            onClick={() => onMode(m)}
            className={`relative flex min-h-9 items-center gap-1.5 rounded-full px-3 py-1.5 transition-colors ${on ? 'text-bg' : 'text-muted hover:text-fg'}`}
          >
            {on && (
              <motion.span
                layoutId={`mode-pill-${id}`}
                className="absolute inset-0 -z-10 rounded-full bg-accent"
                transition={{ type: 'spring', stiffness: 400, damping: 30 }}
              />
            )}
            {m === 'developer' ? <Moon size={13} aria-hidden="true" /> : <Sun size={13} aria-hidden="true" />}
            {m === 'developer' ? 'Developer Side' : 'Personal Side'}
          </button>
        )
      })}
    </div>
  )
}

export function Nav({ mode, onMode, items }: { mode: Mode; onMode: (m: Mode) => void; items: readonly Item[] }) {
  const [active, setActive] = useState<string>('home')
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    onScroll()
    addEventListener('scroll', onScroll, { passive: true })
    return () => removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-40% 0px -55% 0px' },
    )
    // Sections mount after the page transition, so observe on the next frame.
    const raf = requestAnimationFrame(() =>
      items.forEach(({ id }) => {
        const el = document.getElementById(id)
        if (el) io.observe(el)
      }),
    )
    return () => {
      cancelAnimationFrame(raf)
      io.disconnect()
    }
  }, [items])

  const dev = mode === 'developer'

  return (
    <header className={`fixed inset-x-0 top-0 z-40 transition-colors duration-300 ${scrolled || open ? 'glass border-b border-line' : ''}`}>
      <nav aria-label="Primary" className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5 md:px-8">
        <a href="#home" className={`min-w-0 truncate font-semibold tracking-tight ${dev ? 'font-display text-lg' : 'font-serif text-base md:text-lg'}`}>
          {dev ? (
            <>
              Migy<span className="text-accent">.</span>
            </>
          ) : (
            FULL_NAME
          )}
        </a>

        <ul className="hidden items-center gap-1 lg:flex">
          {items.map(({ id, label }) => (
            <li key={id}>
              <a
                href={`#${id}`}
                aria-current={active === id ? 'true' : undefined}
                className={`relative rounded-full px-3 py-2 text-sm transition-colors ${active === id ? 'text-fg' : 'text-muted hover:text-fg'}`}
              >
                {active === id && (
                  <motion.span
                    layoutId="nav-pill"
                    className="absolute inset-0 -z-10 rounded-full bg-fg/[0.06]"
                    transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                  />
                )}
                {label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex shrink-0 items-center gap-2">
          <ModeToggle mode={mode} onMode={onMode} id="desktop" className="hidden md:flex" />
          <a
            href={GITHUB}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-accent/60 hover:text-fg"
          >
            <GithubIcon className="size-[18px]" />
          </a>
          <button
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Close menu' : 'Open menu'}
            className="grid size-10 place-items-center rounded-full border border-line lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden border-t border-line lg:hidden"
          >
            <ul>
              {items.map(({ id, label }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    onClick={() => setOpen(false)}
                    className={`block px-6 py-3.5 text-base ${active === id ? 'text-accent' : 'text-muted'}`}
                  >
                    {label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="px-6 pt-2 pb-5 md:hidden">
              <ModeToggle
                mode={mode}
                onMode={(m) => {
                  onMode(m)
                  setOpen(false)
                }}
                id="mobile"
                className="w-fit"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
