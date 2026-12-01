import { useEffect, useMemo, useRef, useState } from 'react'
import ReactMarkdown, { defaultUrlTransform } from 'react-markdown'
import rehypeRaw from 'rehype-raw'
import { projects } from './data/projects.js'
import './styles.css'

const writeups = import.meta.glob('./content/projects/*.md', {
  eager: true,
  query: '?raw',
  import: 'default',
})

function transformMarkdownUrl(url) {
  const webUrl = url.startsWith('/public/') ? url.slice('/public'.length) : url
  return defaultUrlTransform(webUrl)
}

function readSavedTheme() {
  const saved = localStorage.getItem('works-theme')
  return saved === 'light' || saved === 'dark' ? saved : 'dark'
}

function ProjectDialog({ project, onClose }) {
  const dialogRef = useRef(null)

  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog) return
    if (project && !dialog.open) dialog.showModal()
    if (!project && dialog.open) dialog.close()
  }, [project])

  const markdown = project ? writeups[`./content/projects/${project.writeup}`] : ''

  return (
    <dialog
      className="project-dialog"
      ref={dialogRef}
      aria-labelledby="dialog-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      {project && (
        <article className="writeup">
          <header className="writeup-header">
            <div>
              <p className="eyebrow">Project notes</p>
              <h2 id="dialog-title">{project.title}</h2>
            </div>
            <button className="icon-button close-button" onClick={onClose} aria-label="Close project details">×</button>
          </header>
          <div className="markdown-body">
            <ReactMarkdown
              rehypePlugins={[rehypeRaw]}
              urlTransform={transformMarkdownUrl}
            >
              {markdown || 'Writeup coming soon.'}
            </ReactMarkdown>
          </div>
        </article>
      )}
    </dialog>
  )
}

function ProjectActions({ project }) {
  if (!project.preview && !project.repo) return null

  return (
    <div className="project-actions">
      {project.preview && (
        <a className="project-preview" href={project.preview} target="_blank" rel="noreferrer">
          Open project ↗
        </a>
      )}
      {project.repo && (
        <a className="project-preview" href={project.repo} target="_blank" rel="noreferrer">
          Open repository ↗
        </a>
      )}
    </div>
  )
}

function ordinalSuffix(number) {
  const lastTwoDigits = number % 100

  if (lastTwoDigits >= 11 && lastTwoDigits <= 13) return 'th'

  return { 1: 'st', 2: 'nd', 3: 'rd' }[number % 10] || 'th'
}

function App() {
  const [activeTag, setActiveTag] = useState('All')
  const [selectedProject, setSelectedProject] = useState(null)
  const [projectView, setProjectView] = useState('cards')
  const [theme] = useState(readSavedTheme)
  const [visitorCount, setVisitorCount] = useState(null)
  const tags = useMemo(() => ['All', ...new Set(projects.flatMap(({ tags: itemTags }) => itemTags))], [])
  const filteredProjects = activeTag === 'All'
    ? projects
    : projects.filter((project) => project.tags.includes(activeTag))

  useEffect(() => {
    document.documentElement.dataset.theme = theme
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', theme === 'dark' ? '#233329' : '#b6c197')
    localStorage.setItem('works-theme', theme)
  }, [theme])

  useEffect(() => {
    let cancelled = false
    fetch('https://meymeyw.goatcounter.com/counter//.json').then((response) => {
        if (!response.ok) throw new Error('Could not load visitor count')
        return response.json()
      }).then(({ count }) => {
        if (!cancelled) setVisitorCount(Number(String(count).replace(/\D/g, '')))
      }).catch(() => {
        if (!cancelled) setVisitorCount(null)
      })

    return () => { cancelled = true }
  }, [])

  return (
    <div className="page-shell">
      <header className="section-heading">
        <div className="section-heading-left">
          <a className="wordmark" href="#top" aria-label="Works home">
            <img src="/media/MW%20logo%20light.svg" alt="" />
          </a>
          <h2 id="work-heading">Selected work <span className="count">{String(filteredProjects.length).padStart(2, '0')}</span></h2>
        </div>
        <div className="section-tools">
          <div className="filters" role="group" aria-label="Filter projects by category">
            {tags.map((tag) => (
              <button
                className={`filter-chip${activeTag === tag ? ' selected' : ''}`}
                key={tag}
                onClick={() => setActiveTag(tag)}
                aria-pressed={activeTag === tag}
              >
                {tag}
              </button>
            ))}
          </div>
          <div className="view-toggle" role="group" aria-label="Selected work layout">
            <button
              className={projectView === 'cards' ? 'active' : ''}
              aria-label="Card view"
              aria-pressed={projectView === 'cards'}
              onClick={() => setProjectView('cards')}
            >▦</button>
            <button
              className={projectView === 'list' ? 'active' : ''}
              aria-label="List view"
              aria-pressed={projectView === 'list'}
              onClick={() => setProjectView('list')}
            >☷</button>
          </div>
        </div>
      </header>

      <main className="project-view" aria-labelledby="work-heading">
          <div className={`project-grid project-grid--${projectView}`}>
            {filteredProjects.map((project) => (
              <article className="project-card" key={project.id}>
                <button
                  className="project-card-open"
                  aria-label={`Open ${project.title} project details${project.ongoing ? ', in progress' : ''}`}
                  onClick={() => setSelectedProject(project)}
                >
                  <span
                    className={`project-art ${project.image ? '' : project.art || ''}`}
                    style={{ '--image-background': project.imageBackground || 'transparent' }}
                  >
                    {project.image && project.imageBackdrop === 'blur' && (
                      <img className="project-image-backdrop" src={project.image} alt="" aria-hidden="true" />
                    )}
                    {project.image && (
                      <img
                        className={`project-image image-${project.imageFit || 'cover'}`}
                        src={project.image}
                        alt={`${project.title} project`}
                      />
                    )}
                    {project.ongoing && <span className="project-status">Ongoing</span>}
                  </span>
                  <span className="card-copy">
                    <span className="card-title-row">
                      <span className="card-title">{project.title}</span>
                      <span className="card-year">{project.year}</span>
                    </span>
                    <span className="card-summary">{project.summary}</span>
                  <div className="project-meta">
                    {projectView === 'cards' && <ProjectActions project={project} />}
                    <span className="card-tags">
                      {project.tags.map((tag) => <span key={tag}>{tag}</span>)}
                      {project.tags.length > 1 && <span className="card-tags-more" aria-label="More project tags">…</span>}
                    </span>
                    {projectView === 'list' && <ProjectActions project={project} />}
                  </div>
                  </span>
                </button>
              </article>
            ))}
          </div>
      </main>

      <footer className="site-footer">
        <span>Meya Wikner :)</span>
        <span>
          Welcome, you&apos;re the{' '} {
            visitorCount === null ? '…'
            : <>{visitorCount}<sup className="ordinal-suffix">{ordinalSuffix(visitorCount)}</sup></>
          } {' '} to swing by!
        </span>
        <a href="mailto:meya.wikner@gmail.com">Say hello ↗</a>
      </footer>
      <ProjectDialog project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}

export default App
