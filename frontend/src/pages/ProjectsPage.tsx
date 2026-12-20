import { useApi } from '../api/useApi.ts'
import type { Project } from '../api/types.ts'
import styles from './ProjectsPage.module.css'
import Card from '../components/Card.tsx'

export default function ProjectsPage() {
  const projects = useApi<Project[]>('/api/projects')

  if (projects.status === 'loading') {
    return <p>Loading...</p>
  }

  if (projects.status === 'error') {
    return <p role="alert">Could not load projects. Please try again later.</p>
  }

  return (
    <section>
      <h1>Projects</h1>
      {projects.data.length === 0 ? (
        <p></p>
      ) : (
        projects.data.map((project) => (
          <Card key={project.slug}>
            <h2>{project.title}</h2>
            <p>{project.summary}</p>
            {project.description && <p>{project.description}</p>}
              <ul aria-label="Technologies" className={styles.tags}>
               {project.tags.map((tag) => (
                <li key={tag} className={styles.tag}>{tag}</li>
               ))}
              </ul>
              {project.repoUrl && (
                <p>
                  <a href={project.repoUrl} target="_blank" rel="noopener noreferer">
                    source code
                  </a>
                </p>
              )}
              {project.demoUrl && (
                <p>
                  <a href={project.demoUrl} target="_blank" rel="noopener noreferrer">
                    Live demo
                  </a>
                </p>
              )}
          </Card>
        ))
      )}
    </section>
  )
}
