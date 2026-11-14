import { useEffect, useState } from 'react'
import { AnimatePresence, MotionConfig, motion } from 'framer-motion'
import { DEV_NAV, type Mode } from './data'
import { PERSONAL_NAV } from './personal'
import { Nav } from './components/Nav'
import { Hero } from './components/Hero'
import { About } from './components/About'
import { Featured } from './components/Featured'
import { Projects } from './components/Projects'
import { TechStack } from './components/TechStack'
import { Philosophy } from './components/Philosophy'
import { Contact } from './components/Contact'
import { Personal } from './components/Personal'
import { BackToTop } from './components/BackToTop'
import { ease } from './components/ui'

const swap = {
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -24 },
  transition: { duration: 0.45, ease },
}

export default function App() {
  // The inline script in index.html already chose the theme; start from what it set.
  const [mode, setMode] = useState<Mode>(() => (document.documentElement.dataset.theme === 'light' ? 'personal' : 'developer'))

  useEffect(() => {
    document.documentElement.dataset.theme = mode === 'personal' ? 'light' : 'dark'
    try {
      localStorage.setItem('mode', mode)
    } catch {
      /* storage blocked: the choice simply does not persist */
    }
  }, [mode])

  const switchMode = (m: Mode) => {
    if (m === mode) return
    setMode(m)
    window.scrollTo({ top: 0 })
  }

  return (
    <MotionConfig reducedMotion="user">
      <a
        href="#home"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-4 focus:py-2 focus:text-bg"
      >
        Skip to content
      </a>
      <Nav mode={mode} onMode={switchMode} items={mode === 'developer' ? DEV_NAV : PERSONAL_NAV} />
      <AnimatePresence mode="wait">
        {mode === 'developer' ? (
          <motion.main key="developer" {...swap}>
            <Hero />
            <About />
            <Featured />
            <Projects />
            <TechStack />
            <Philosophy />
            <Contact />
          </motion.main>
        ) : (
          <motion.main key="personal" {...swap}>
            <Personal onBack={() => switchMode('developer')} />
          </motion.main>
        )}
      </AnimatePresence>
      <BackToTop />
    </MotionConfig>
  )
}
