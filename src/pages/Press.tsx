import { useState } from 'react'
import { asset } from '../asset'
import { italonUrl } from '../content'
import { italonLogo, press } from '../media'

const Flourish = () => (
  <svg className="flourish" viewBox="0 0 140 26" aria-hidden="true">
    <path
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      d="M70 13C55-4 40 24 22 18S2 2 12 4s4 10-1 6M70 13C85-4 100 24 118 18s20-16 10-14-4 10 1 6M70 13C55 30 40 2 22 8M70 13c15 17 30-11 48-5"
    />
  </svg>
)

export function Press() {
  const [index, setIndex] = useState(0)
  return (
    <main className="content">
      <Flourish />
      <ul className="press__thumbs">
        {press.map((src, i) => (
          <li key={src}>
            <button type="button" aria-label={`Публикация ${i + 1}`} aria-pressed={i === index} onClick={() => setIndex(i)}>
              <img src={asset(src)} alt="" />
            </button>
          </li>
        ))}
      </ul>
      <figure className="press__main">
        <img src={asset(press[index])} alt={`Публикация ${index + 1} из ${press.length}`} />
        <figcaption>ПЯТОЕ ИЗМЕРЕНИЕ</figcaption>
      </figure>
      <Flourish />
      <div className="press__site">
        <a href={italonUrl} target="_blank" rel="noreferrer">
          Публикация на сайте
        </a>
        <a href={italonUrl} target="_blank" rel="noreferrer">
          <img src={asset(italonLogo)} alt="Italon" />
        </a>
      </div>
    </main>
  )
}
