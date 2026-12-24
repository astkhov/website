import { useEffect, useRef, useState } from 'react'
import { asset } from '../asset'
import { partnerLogos } from '../media'

const names = ['Miele', 'Dolce Porte', 'Benjamin Moore', 'Сэтком', 'Crystal Stone', 'Sachsen Küchen', 'Тепло-Арт', 'Атмосфера', 'Кредит Керамика']

/** When the page is one column only the first logos are shown until the button is pressed. */
const FIRST_SHOWN = 6

export function Partners() {
  const [all, setAll] = useState(false)
  const firstRevealed = useRef<HTMLLIElement>(null)

  useEffect(() => {
    if (all) firstRevealed.current?.focus()
  }, [all])

  return (
    <main className="content">
      <ul className="partners">
        {partnerLogos.map((src, i) => {
          const extra = i >= FIRST_SHOWN && !all
          return (
            <li key={src} className={extra ? 'partners__extra' : undefined} ref={i === FIRST_SHOWN ? firstRevealed : undefined} tabIndex={i === FIRST_SHOWN ? -1 : undefined}>
              <img src={asset(src)} alt={names[i]} />
            </li>
          )
        })}
      </ul>
      {!all && (
        <button type="button" className="partners__more" onClick={() => setAll(true)}>
          Показать больше
        </button>
      )}
    </main>
  )
}
