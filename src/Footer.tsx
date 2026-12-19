import type { ReactNode } from 'react'
import { profile } from './content'

const icons: Record<string, ReactNode> = {
  Houzz: <path fill="#4dbc15" d="M7 3h9v10l17 5v19H24V26h-8v11H7z" />,
  Instagram: (
    <>
      <circle cx="20" cy="20" r="20" fill="#000" />
      <g fill="none" stroke="#fff" strokeWidth="2.4">
        <rect x="10" y="10" width="20" height="20" rx="6" />
        <circle cx="20" cy="20" r="5" />
      </g>
      <circle cx="26" cy="14" r="1.6" fill="#fff" />
    </>
  ),
  VK: (
    <>
      <rect x="2" y="2" width="36" height="36" rx="11" fill="#0077ff" />
      <text x="20" y="26" textAnchor="middle" fill="#fff" fontSize="16" fontWeight="700" fontFamily="Arial">
        VK
      </text>
    </>
  ),
  Telegram: (
    <>
      <circle cx="20" cy="20" r="20" fill="#29a9ea" />
      <path fill="#fff" d="M8 19.500L30 11l-4 19-8-6-4 4v-6.500l11-9-14 8z" />
    </>
  ),
}

export function Footer() {
  const { email, copyright, rights, socials } = profile
  return (
    <footer className="footer">
      <div className="footer__legal">
        <p>{copyright}</p>
        <p>{rights}</p>
      </div>
      <a className="footer__mail" href={`mailto:${email}`}>
        {email}
      </a>
      <div className="footer__social">
        <p>Соцсети</p>
        <ul>
          {socials.map(({ label, href }) => (
            <li key={label}>
              <a href={href} aria-label={label} className="social" target="_blank" rel="noreferrer">
                <svg viewBox="0 0 40 40" aria-hidden="true">
                  {icons[label]}
                </svg>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  )
}
