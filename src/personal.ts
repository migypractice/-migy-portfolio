import { Activity, Cpu, Headphones, Tv, type LucideIcon } from 'lucide-react'

/**
 * Personal Side content. Edit this file, not the components.
 * Anything written in [square brackets] renders as a visible "to be written" note.
 */

export const PERSONAL_NAV = [
  { id: 'home', label: 'Hello' },
  { id: 'person', label: 'About' },
  { id: 'playing', label: 'Playing' },
  { id: 'enjoy', label: 'Enjoy' },
  { id: 'now', label: 'Currently' },
  { id: 'bucket', label: 'Bucket List' },
  { id: 'journal', label: 'Journal' },
] as const

export const PERSON = {
  intro: 'You know the developer. Now meet the person behind the code.',
  personality:
    'Curious, persistent, ambitious, and thoughtful. I enjoy figuring things out, asking questions, and improving little by little.',
  interests: [
    'Building full-stack applications',
    'Exploring new technologies',
    'Business systems and real-world workflows',
    'Software integration',
    'Gaming',
    'Creative problem-solving',
  ],
  happy:
    "Playing games, listening to music, playing basketball, completing something I've worked hard on, and making my parents proud.",
  outside: 'Gaming, anime, music, basketball, and exploring anything that catches my curiosity.',
}

export const PLAYING = {
  current: ['Roblox', 'Mobile Legends', 'Other games I discover along the way'],
  favorites: "I don't have just one forever-favorite. I love coming back to the games I enjoy.",
  /** Scrapbook photos. Files live in public/images/. */
  memories: [{ src: '/images/game-memory.jpg', caption: 'A little piece of my gaming memories.' }],
}

export const MUSIC = {
  text: 'I enjoy indie pop, indie rock, and alternative music.',
  genres: ['Indie pop', 'Indie rock', 'Alternative'],
  artists: ['Rex Orange County', 'Arctic Monkeys'],
}

export const ENJOY: { category: string; icon: LucideIcon; items: string[] }[] = [
  { category: 'Anime', icon: Tv, items: ['The Great Jahy Will Not Be Defeated! (Jahy-sama wa Kujikenai!)'] },
  { category: 'Entertainment', icon: Headphones, items: ['Music is always welcome. I especially enjoy Rex Orange County and Arctic Monkeys.'] },
  {
    category: 'Technology',
    icon: Cpu,
    items: ['Trying new frameworks and tools', 'Learning how different systems fit together', 'Exploring APIs and software integrations'],
  },
  { category: 'Other hobbies', icon: Activity, items: ['Basketball'] },
]

export const NOW = [
  { label: 'Learning', text: 'Full-stack architecture: how data moves between modules and how to keep a system consistent as it grows.' },
  { label: 'Building', text: 'This portfolio, and the projects on my GitHub.' },
  { label: 'Exploring', text: 'Backend data flow, frontend interaction, and where the two meet.' },
  { label: 'Interested in', text: 'Business and financial management systems.' },
]

export const BUCKET = {
  learn: 'Become really good at software integration: connecting APIs, services, and modules so everything works together reliably.',
  experiences:
    'To feel more at peace with myself, worry less about things outside my control, and enjoy life without putting too much pressure on myself.',
  goals: 'Make my mom and dad proud, not just through what I achieve, but through the person I become.',
  /** Add `photo: '/images/places/norway.jpg'` to show a photograph instead of the gradient. */
  places: [
    { name: 'Norway', from: '#0b2a4a', to: '#2fb7a3', photo: undefined as string | undefined },
    { name: 'Iceland', from: '#1b2b5a', to: '#8fd3ff', photo: undefined as string | undefined },
    { name: 'Finland', from: '#13233f', to: '#5ee3a1', photo: undefined as string | undefined },
    { name: 'Sweden', from: '#0f2d6b', to: '#f2c85b', photo: undefined as string | undefined },
  ],
}

export const JOURNAL: { date?: string; title: string; text: string }[] = [
  {
    title: 'A memorable moment',
    text: "One memorable part of my journey is becoming friends with Rebot. He's a real friend, and I'm glad our paths crossed. It's one of those friendships and experiences I want to look back on someday.",
  },
  {
    title: 'Something I learned',
    text: "I don't need to know everything before I start. I can ask questions, make mistakes, fix things, and improve one step at a time. Progress isn't about being perfect. It's about continuing.",
  },
  {
    title: 'A note to my future self',
    text: "Keep learning. Don't compare your timeline with everyone else's. Remember why you started. Build a life your parents can be proud of, and one that you enjoy living, too.",
  },
]
