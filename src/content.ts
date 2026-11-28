// All editable site content lives here. Put your own photos into /public and reference them below.

export interface NavItem {
  label: string
  href: string
}

export interface SocialLink {
  label: string
  href: string
}

export interface Profile {
  name: string
  subtitle: string
  headline: string
  tagline: string
  bio: string[]
  /** Path to portrait photo in /public, e.g. '/portrait.jpg'. Empty string shows a placeholder. */
  portrait: string
  /** Path to the large hero photo in /public. Empty string shows a placeholder. */
  hero: string
  /** Award / rating badges in /public. Empty strings show placeholders. */
  badges: string[]
  nav: NavItem[]
  email: string
  copyright: string
  rights: string
  socials: SocialLink[]
}

export const profile: Profile = {
  name: 'ELENA ASTAKHOVA',
  subtitle: 'ARCHITECTURE & INTERIOR DESIGN',
  headline: 'Елена Астахова — Архитектор, Дизайнер интерьера.',
  tagline: 'Создаю интерьеры продуманные до мелочей.',
  // Replace with your own text.
  bio: [
    'Здесь расскажите о своём образовании и опыте работы.',
    'Здесь расскажите о подходе к проектированию интерьеров.',
  ],
  portrait: '',
  hero: '',
  badges: ['', '', ''],
  nav: [
    { label: 'Главная', href: '#home' },
    { label: 'Портфолио', href: '#portfolio' },
    { label: 'Какой проект заказать дизайнеру?', href: '#projects' },
    { label: 'Пресса', href: '#press' },
    { label: 'Партнеры', href: '#partners' },
    { label: 'Контакты', href: '#contacts' },
  ],
  email: 'lenaasta@mail.ru',
  copyright: '© 2023  Елена Астахова',
  rights: 'ВСЕ ПРАВА ЗАЩИЩЕНЫ',
  socials: [
    { label: 'Houzz', href: '#' },
    { label: 'Instagram', href: '#' },
    { label: 'VK', href: '#' },
    { label: 'Telegram', href: '#' },
  ],
}
