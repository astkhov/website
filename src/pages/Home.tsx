import { asset } from '../asset'
import { profile } from '../content'
import { homeImages } from '../media'
import { bio } from '../texts'

const badges = [
  { key: 'diploma1', src: homeImages.diploma1, label: 'Pinwin: финалист конкурса «Лучшее — детям»' },
  { key: 'diploma2', src: homeImages.diploma2, label: 'Pinwin: финалист конкурса «Природа — муза архитектуры»' },
  { key: 'idea', src: homeImages.idea, label: 'Идеи для ремонта: лучший профессионал' },
  { key: 'houzz2019', src: homeImages.houzz2019, label: 'Best of Houzz 2019' },
  { key: 'houzz2020', src: homeImages.houzz2020, label: 'Best of Houzz 2020' },
]

export function Home() {
  const { headline, tagline } = profile
  return (
    <main className="content">
      <div className="about">
        <div className="intro">
          <p>{headline}</p>
          <p>{tagline}</p>
          <div className="intro__story">
            {bio.map(({ text, indent }) => (
              <p key={text} className={indent ? 'indent' : undefined}>
                {text}
              </p>
            ))}
          </div>
        </div>
        <img className="portrait" src={asset(homeImages.portrait)} alt={profile.name} />
      </div>
      <div className="badges">
        {badges.map(({ key, src, label }) => (
          <img key={key} className={`badge badge--${key}`} src={asset(src)} alt={label} />
        ))}
      </div>
      <div className="hero">
        <img src={asset(homeImages.hero)} alt="Интерьер гостиной" />
      </div>
    </main>
  )
}
