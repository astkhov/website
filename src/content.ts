// All editable card content lives here. Replace the placeholders with real details.

export interface ContactLink {
  label: string
  href: string
  /** Text shown next to the label */
  display: string
}

export interface Profile {
  name: string
  title: string
  tagline: string
  location: string
  skills: string[]
  links: ContactLink[]
}

export const profile: Profile = {
  name: 'Your Name',
  title: 'Software Engineer',
  tagline: 'I build fast, accessible and well-crafted software.',
  location: 'City, Country',
  skills: ['TypeScript', 'React', 'Node.js', 'Java', 'Cloud'],
  links: [
    { label: 'Email', href: 'mailto:hello@example.com', display: 'hello@example.com' },
    { label: 'Phone', href: 'tel:+10000000000', display: '+1 000 000 0000' },
    { label: 'GitHub', href: 'https://github.com/your-handle', display: 'github.com/your-handle' },
    { label: 'LinkedIn', href: 'https://linkedin.com/in/your-handle', display: 'linkedin.com/in/your-handle' },
  ],
}
