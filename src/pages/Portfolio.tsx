import { useState } from 'react'
import { asset } from '../asset'
import { portfolio } from '../media'

export function Portfolio() {
  const [index, setIndex] = useState(0)
  const move = (step: number) => setIndex((i) => (i + step + portfolio.length) % portfolio.length)

  return (
    <main className="content">
      <section
        className="slideshow"
        aria-label="Портфолио"
        aria-roledescription="carousel"
        onKeyDown={(e) => {
          if (e.key === 'ArrowLeft') move(-1)
          if (e.key === 'ArrowRight') move(1)
        }}
      >
        <img className="slideshow__image" src={asset(portfolio[index])} alt={`Фото ${index + 1} из ${portfolio.length}`} />
        <button type="button" className="arrow arrow--prev" aria-label="Назад" onClick={() => move(-1)}>
          ‹
        </button>
        <button type="button" className="arrow arrow--next" aria-label="Вперед" onClick={() => move(1)}>
          ›
        </button>
      </section>
    </main>
  )
}
