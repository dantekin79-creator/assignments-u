const ProjectCard = ({ project }) => (
  <div className="project-card">
    <div className="project-image">
      {project.image ? (
        <img src={project.image} alt={project.title} />
      ) : (
        <div className="image-placeholder">No Image</div>
      )}
    </div>
    <div className="project-content">
      <h3>{project.title}</h3>
      <p className="category">{project.category}</p>
      <p>{project.description}</p>
    </div>
  </div>
);

export default ProjectCard;