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
  nav: [
    { label: 'Главная', href: '#/' },
    { label: 'Портфолио', href: '#/proekty' },
    { label: 'Какой проект заказать дизайнеру?', href: '#/kakoj-proekt' },
    { label: 'Пресса', href: '#/pressa' },
    { label: 'Партнеры', href: '#/partnery' },
    { label: 'Контакты', href: '#/contacts' },
  ],
  email: 'lenaasta@mail.ru',
  copyright: `© ${new Date().getFullYear()}  Елена Астахова`,
  rights: 'ВСЕ ПРАВА ЗАЩИЩЕНЫ',
  socials: [
    { label: 'Houzz', href: 'https://www.houzz.ru/pro/lenaasta' },
    { label: 'Instagram', href: 'https://instagram.com/lenaasta' },
    { label: 'VK', href: 'https://vk.com/elenaastakhovadesign' },
    { label: 'Telegram', href: 'https://t.me/lenaasta' },
  ],
}

export interface ProjectDoc {
  label: string
  /** File name inside /public/docs */
  file: string
}

export interface ProjectType {
  id: string
  title: string
  color: string
  docs: ProjectDoc[]
}

export const projectTypes: ProjectType[] = [
  {
    id: '1',
    title: 'ПОЛНЫЙ ДИЗАЙН-ПРОЕКТ',
    color: '#c9cee8',
    docs: [
      { label: 'Визуализации', file: 'full-visualizations.pdf' },
      { label: 'Рабочие чертежы', file: 'full-drawings.pdf' },
    ],
  },
  { id: '2', title: 'АРХИТЕКТУРНЫЙ ДИЗАЙН-ПРОЕКТ', color: '#a5adce', docs: [{ label: 'Союзный чертежи', file: 'architectural.pdf' }] },
  { id: '3', title: 'МИНИ ДИЗАЙН-ПРОЕКТ', color: '#6e7cb6', docs: [{ label: 'Мини-проект', file: 'mini.pdf' }] },
  { id: '4', title: 'ПРОЕКТ ДОМА, КОТТЕДЖА, ДАЧИ', color: '#48537a', docs: [{ label: 'Концептуальный проект дачи', file: 'house.pdf' }] },
  { id: '5', title: 'ПЛАНИРОВОЧНОЕ РЕШЕНИЕ', color: '#25293d', docs: [{ label: 'Планировочное решение', file: 'layout.pdf' }] },
]

export const italonUrl =
  'https://www.italonceramica.ru/ru/realizovannye-proekty/velnes/medicinskij-centr-marina-v-sankt-peterburge/'

/** Browser tab titles, the same as on the original site. */
export function pageTitle(route: string) {
  if (route === '#/kakoj-proekt') return 'Какой проект заказать дизайнеру? | astakhova'
  const project = projectTypes.find((p) => route === `#/kakoj-proekt/${p.id}`)
  return project ? `${project.id} | astakhova` : 'Дизайнер интерьера | Санкт-Петербург | Астахова Елена'
}
