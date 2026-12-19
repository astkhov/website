import { asset } from '../asset'
import { projectTypes, type ProjectType } from '../content'
import { ProjectText } from '../ProjectText'
import { projectTexts } from '../texts'

export function ProjectTypes() {
  return (
    <main className="content">
      <ul className="types">
        {projectTypes.map(({ id, title, color }) => (
          <li key={id} style={{ background: color }}>
            <a href={`#/kakoj-proekt/${id}`}>{title}</a>
          </li>
        ))}
      </ul>
    </main>
  )
}

export function ProjectPage({ project }: { project: ProjectType }) {
  return (
    <main className="content project">
      <h2>{project.title}</h2>
      <ProjectText blocks={projectTexts[project.id]} />
      <h3>Пример проекта</h3>
      <ul className="project__docs">
        {project.docs.map(({ label, file }) => (
          <li key={file}>
            <a href={asset(`docs/${file}`)} target="_blank" rel="noreferrer">
              <span className="pdf" aria-hidden="true">
                PDF
              </span>
              <span className="project__label">{label}</span>
            </a>
          </li>
        ))}
      </ul>
      <a className="project__back" href="#/kakoj-proekt">
        Другие варианты проектов
      </a>
    </main>
  )
}
