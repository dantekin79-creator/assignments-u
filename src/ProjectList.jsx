import ProjectCard from './ProjectCard';

const ProjectList = ({ projects }) => (
  <section className="projects-grid">
    {projects.length > 0 ? (
      projects.map(project => <ProjectCard key={project.id} project={project} />)
    ) : (
      <p className="no-results">No projects found matching your search.</p>
    )}
  </section>
);

export default ProjectList;