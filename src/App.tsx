import { profile } from './content'

function Photo({ src, className, label }: { src: string; className: string; label: string }) {
  return src ? (
    <img className={className} src={src} alt={label} />
  ) : (
    <div className={`${className} placeholder`} role="img" aria-label={label} />
  )
}

export default function App() {
  const { name, subtitle, headline, tagline, bio, portrait, hero, badges, nav, email, copyright, rights, socials } =
    profile

  return (
    <div className="site" id="home">
      <div className="stage">
        <section className="panel">
          <header className="brand">
            <h1 className="brand__name">{name}</h1>
            <p className="brand__subtitle">{subtitle}</p>
          </header>

          <nav className="menu" aria-label="Main">
            <ul>
              {nav.map(({ label, href }, i) => (
                <li key={label}>
                  <a href={href} className={i === 0 ? 'active' : undefined}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div className="intro">
            <p>{headline}</p>
            <p>{tagline}</p>
            {bio.map((paragraph) => (
              <p key={paragraph} className="intro__bio">
                {paragraph}
              </p>
            ))}
            <div className="badges">
              {badges.slice(0, 3).map((src, i) => (
                <Photo key={i} src={src} className="badge" label={`Badge ${i + 1}`} />
              ))}
            </div>
          </div>

          <Photo src={portrait} className="portrait" label={name} />
        </section>

        <Photo src={hero} className="hero" label="Interior" />
      </div>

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
                <a href={href} aria-label={label} className="social" target="_blank" rel="noreferrer" />
              </li>
            ))}
          </ul>
        </div>
      </footer>
    </div>
  )
}
