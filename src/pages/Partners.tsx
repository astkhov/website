import { asset } from '../asset'
import { partnerLogos } from '../media'

const names = ['Miele', 'Dolce Porte', 'Benjamin Moore', 'Сэтком', 'Crystal Stone', 'Sachsen Küchen', 'Тепло-Арт', 'Атмосфера', 'Кредит Керамика']

export function Partners() {
  return (
    <main className="content">
      <ul className="partners">
        {partnerLogos.map((src, i) => (
          <li key={src}>
            <img src={asset(src)} alt={names[i]} />
          </li>
        ))}
      </ul>
    </main>
  )
}
