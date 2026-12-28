import { useEffect, useState } from 'react'
import { profile } from './content'

/** The menu button toggles the menu when the page is one column; on desktop the menu is always shown. */
export function Sidebar({ active }: { active: string }) {
  const { name, subtitle, nav } = profile
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const close = () => setOpen(false)
    const onKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }
    window.scrollTo(0, 0)
    document.documentElement.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    window.addEventListener('hashchange', close)
    // the menu button is gone on desktop, so leave the open state behind
    const desktop = window.matchMedia('(min-width: 1001px)')
    const onResize = () => desktop.matches && close()
    desktop.addEventListener('change', onResize)
    return () => {
      desktop.removeEventListener('change', onResize)
      document.documentElement.style.overflow = ''
      window.removeEventListener('keydown', onKey)
      window.removeEventListener('hashchange', close)
    }
  }, [open])

  return (
    <div className="sidebar">
      <header className="brand">
        <a className="brand__link" href="#/" onClick={() => setOpen(false)}>
          <h1 className="brand__name">{name}</h1>
          <p className="brand__subtitle">{subtitle}</p>
        </a>
      </header>

      <button type="button" className="menu-toggle" aria-label="Меню" aria-expanded={open} aria-controls="site-menu" onClick={() => setOpen(!open)}>
        <svg viewBox="0 0 28 28" aria-hidden="true">
          {open ? <path d="M5 5l18 18M23 5L5 23" /> : <path d="M3 7h22M3 14h22M3 21h22" />}
        </svg>
      </button>

      <nav
        id="site-menu"
        className={open ? 'menu menu--open' : 'menu'}
        aria-label="Main"
        onClick={(event) => {
          if (event.target === event.currentTarget) setOpen(false)
        }}
      >
        <ul>
          {nav.map(({ label, href }) => (
            <li key={label}>
              <a href={href} className={href === active ? 'active' : undefined} onClick={() => setOpen(false)}>
                {label}
              </a>
            </li>
          ))}
        </ul>
      </nav>
    </div>
  )
}
