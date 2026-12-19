import { useEffect, useSyncExternalStore } from 'react'
import { Footer } from './Footer'
import { Sidebar } from './Sidebar'
import { pageTitle, projectTypes } from './content'
import { Contacts } from './pages/Contacts'
import { Home } from './pages/Home'
import { Partners } from './pages/Partners'
import { Portfolio } from './pages/Portfolio'
import { Press } from './pages/Press'
import { ProjectPage, ProjectTypes } from './pages/Projects'

const subscribe = (onChange: () => void) => {
  window.addEventListener('hashchange', onChange)
  return () => window.removeEventListener('hashchange', onChange)
}

function resolve(route: string) {
  const project = projectTypes.find((p) => route === `#/kakoj-proekt/${p.id}`)
  if (project) return { name: 'project', active: '#/kakoj-proekt', content: <ProjectPage project={project} /> }
  switch (route) {
    case '#/proekty':
      return { name: 'portfolio', active: route, content: <Portfolio /> }
    case '#/kakoj-proekt':
      return { name: 'types', active: route, content: <ProjectTypes /> }
    case '#/pressa':
      return { name: 'press', active: route, content: <Press /> }
    case '#/partnery':
      return { name: 'partners', active: route, content: <Partners /> }
    case '#/contacts':
      return { name: 'contacts', active: route, content: <Contacts /> }
    default:
      return { name: 'home', active: '#/', content: <Home /> }
  }
}

export default function App() {
  const route = useSyncExternalStore(subscribe, () => window.location.hash)
  const { name, active, content } = resolve(route)

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [route])

  useEffect(() => {
    document.title = pageTitle(route)
  }, [route])

  return (
    <div className="site">
      <div className={`stage stage--${name}`}>
        <Sidebar active={active} />
        {content}
      </div>
      <Footer />
    </div>
  )
}
