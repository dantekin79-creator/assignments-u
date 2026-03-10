import React from 'react'

function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-header-row">
        <div className="project-kicker">
          <span className="project-dot" aria-hidden="true" />
          <span className="project-category">{project.category || 'Project'}</span>
        </div>
        {project.dateCompleted && (
          <div className="project-date">
            {new Date(project.dateCompleted).toLocaleDateString(undefined, {
              month: 'short',
              year: 'numeric',
            })}
          </div>
        )}
      </div>

      <h3 className="project-title">{project.title}</h3>

      {project.client && <p className="project-client">for {project.client}</p>}

      <p className="project-description">{project.description}</p>

      {(project.technologies && project.technologies.length > 0) || project.link ? (
        <div className="project-footer-row">
          {project.technologies && project.technologies.length > 0 && (
            <ul className="project-tags" aria-label="Technologies used">
              {project.technologies.map((tech) => (
                <li key={tech} className="project-tag">
                  {tech}
                </li>
              ))}
            </ul>
          )}
          {project.link && (
            <a
              href={project.link}
              className="project-link"
              target="_blank"
              rel="noreferrer"
            >
              View case study
            </a>
          )}
        </div>
      ) : null}
    </article>
  )
}

export default ProjectCard

