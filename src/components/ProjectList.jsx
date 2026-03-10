import React from 'react'
import ProjectCard from './ProjectCard.jsx'

function ProjectList({ projects }) {
  return (
    <section className="projects-panel" aria-label="Project list">
      <div className="projects-panel-header">
        <div className="projects-title">Project library</div>
        <div className="projects-meta">
          <span className="projects-meta-count">{projects.length}</span>{' '}
          {projects.length === 1 ? 'case study' : 'case studies'}
        </div>
      </div>

      {projects.length === 0 ? (
        <div className="projects-empty">
          <strong>No projects match this search.</strong>
          <br />
          Try a different keyword or add a new project on the right.
        </div>
      ) : (
        <div className="projects-grid">
          {projects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      )}
    </section>
  )
}

export default ProjectList

