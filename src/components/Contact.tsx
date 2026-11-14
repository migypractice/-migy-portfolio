import { Mail } from 'lucide-react'
import { EMAIL, FULL_NAME } from '../data'
import { Reveal, SocialLinks } from './ui'

const YEAR = new Date().getFullYear()

export function Contact() {
  return (
    <section id="contact" className="relative scroll-mt-20 overflow-hidden py-28 md:py-40">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute bottom-0 left-1/2 h-[420px] w-[720px] max-w-[150vw] -translate-x-1/2 rounded-full bg-accent/10 blur-[140px]" />
      </div>
      <div className="mx-auto max-w-4xl px-5 md:px-8">
        <Reveal className="text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="font-display text-4xl font-semibold tracking-tight text-balance md:text-6xl">
            Have an Idea? Let's Build Something.
          </h2>
          <p className="mx-auto mt-6 max-w-xl text-lg text-muted">
            I'm always interested in learning, exploring new ideas, and connecting with people who enjoy building
            meaningful technology.
          </p>
          <a href={`mailto:${EMAIL}`} className="btn-primary mt-10">
            <Mail size={16} aria-hidden="true" /> {EMAIL}
          </a>
        </Reveal>
        <Reveal delay={0.15} className="mt-12">
          <SocialLinks />
        </Reveal>
      </div>

      <footer className="mx-auto mt-24 flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 pt-8 text-sm text-muted sm:flex-row md:px-8">
        <span>
          © {YEAR} {FULL_NAME} · <span className="text-fg">Beyond the Code</span>
        </span>
        <a href="#home" className="transition hover:text-fg">
          Back to top ↑
        </a>
      </footer>
    </section>
  )
}
