export const FULL_NAME = 'Carlos Miguel Ferreras'
export const GITHUB = 'https://github.com/migypractice'
export const EMAIL = 'ferrerasmigy@gmail.com'

export const SOCIALS = [
  { name: 'GitHub', href: GITHUB, handle: 'migypractice' },
  { name: 'Facebook', href: 'https://www.facebook.com/migy.ferreras11', handle: 'migy.ferreras11' },
  { name: 'Instagram', href: 'https://www.instagram.com/clsmgl', handle: '@clsmgl' },
  { name: 'Email', href: `mailto:${EMAIL}`, handle: EMAIL },
] as const
export type SocialName = (typeof SOCIALS)[number]['name']
export const ARCHON_URL = 'https://finance.archonnellincorporated.com/dashboard'

/** Set to '/documents/Migy-CV.pdf' once the real PDF is in public/documents/. null keeps the button disabled. */
export const CV_URL: string | null = '/documents/Migy-CV.pdf'

export type Mode = 'developer' | 'personal'

export const DEV_NAV = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'projects', label: 'Projects' },
  { id: 'stack', label: 'Tech Stack' },
  { id: 'philosophy', label: 'Philosophy' },
  { id: 'contact', label: 'Contact' },
] as const

// Verified against the live app title and the capstone-project repo navigation.
export const ARCHON_MODULES = [
  'Dashboard & financial overview',
  'General Ledger',
  'Accounts Payable',
  'Accounts Receivable',
  'Collections & disbursements',
  'Connected transaction workflows',
]
export const ARCHON_EXTRA_MODULES = ['Budget', 'Cash Management', 'Tax Management', 'Financial Reports']
export const ARCHON_STACK = ['HTML', 'CSS', 'JavaScript', 'Node.js', 'Vercel']

export type Project = {
  slug: 'capstone' | 'logistic' | 'hrm' | 'medical'
  name: string
  description: string
  stack: string[]
  repo: string
  live?: string
  /** accent hue for this card's thumbnail */
  hue: number
}

// Descriptions come from reading each repo's source, not from the repo names.
export const PROJECTS: Project[] = [
  {
    slug: 'capstone',
    name: 'Capstone Project',
    description:
      'Source of the Financial Management System (Transaction Core): ten finance modules (dashboard, general ledger, payables, receivables, collection, disbursement, budget, cash management, tax, reports) in plain HTML, CSS and JavaScript, served by a small Node.js server. This is the codebase behind the Archon Nell showcase.',
    stack: ['HTML', 'CSS', 'JavaScript', 'Node.js'],
    repo: `${GITHUB}/capstone-project`,
    live: ARCHON_URL,
    hue: 212,
  },
  {
    slug: 'logistic',
    name: 'Logistic Login',
    description:
      'Login and session flow for a logistics site: email and password sign-in, a 6-digit OTP that expires after 5 minutes, remember-me cookies, input sanitising, and a dashboard page after sign-in. Flask backend with HTML, CSS and JavaScript templates.',
    stack: ['Python', 'Flask', 'HTML', 'CSS', 'JavaScript'],
    repo: `${GITHUB}/Logistic-Login`,
    hue: 262,
  },
  {
    slug: 'hrm',
    name: 'Green GSM HRM',
    description:
      'Performance & Development module of an HR management system: review cycles, training plans, employee recognition and stat cards with charts. A Laravel backend serves a React front-end built with Vite.',
    stack: ['Laravel', 'PHP', 'React', 'Recharts', 'Vite'],
    repo: `${GITHUB}/green-gsm-hrm`,
    live: 'https://green-gsm-hrm.vercel.app',
    hue: 158,
  },
  {
    slug: 'medical',
    name: 'Medical Encoder Simulator',
    description:
      'A timed encoding game: read generated Philippine ID cards and vital-sign records, type them in accurately, build combos against the clock, then review your run on a results dashboard.',
    stack: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'Framer Motion', 'Zustand'],
    repo: `${GITHUB}/medical-encoder-sim`,
    live: 'https://medical-encoder-sim.vercel.app',
    hue: 190,
  },
]

// Every entry below appears in at least one of the repositories above.
export const TECH: { category: string; items: string[] }[] = [
  { category: 'Frontend', items: ['HTML', 'CSS', 'JavaScript', 'TypeScript', 'React', 'Tailwind CSS', 'Framer Motion'] },
  { category: 'Backend', items: ['PHP', 'Laravel', 'Python', 'Flask', 'Node.js'] },
  { category: 'Tools', items: ['Git', 'GitHub', 'Vite', 'Vercel'] },
]
