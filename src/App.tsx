import { profile } from './content'

function initials(name: string): string {
  return name
    .split(/\s+/)
    .map((part) => part[0]?.toUpperCase() ?? '')
    .slice(0, 2)
    .join('')
}

export default function App() {
  const { name, title, tagline, location, skills, links } = profile

  return (
    <main className="page">
      <article className="card" aria-labelledby="name">
        <header className="card__header">
          <div className="avatar" aria-hidden="true">
            {initials(name)}
          </div>
          <div>
            <h1 id="name">{name}</h1>
            <p className="title">{title}</p>
            <p className="location">{location}</p>
          </div>
        </header>

        <p className="tagline">{tagline}</p>

        <section aria-label="Skills">
          <ul className="chips">
            {skills.map((skill) => (
              <li key={skill}>{skill}</li>
            ))}
          </ul>
        </section>

        <section aria-label="Contact">
          <ul className="links">
            {links.map(({ label, href, display }) => (
              <li key={label}>
                <a href={href} target={href.startsWith('http') ? '_blank' : undefined} rel="noreferrer">
                  <span className="links__label">{label}</span>
                  <span>{display}</span>
                </a>
              </li>
            ))}
          </ul>
        </section>
      </article>
    </main>
  )
}
