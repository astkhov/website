import { profile } from './content'

export function Sidebar({ active }: { active: string }) {
  const { name, subtitle, nav } = profile
  return (
    <div className="sidebar">
      <header className="brand">
        <h1 className="brand__name">{name}</h1>
        <p className="brand__subtitle">{subtitle}</p>
      </header>

      <nav className="menu" aria-label="Main">
        <ul>
          {nav.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className={href === active ? 'active' : undefined}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
