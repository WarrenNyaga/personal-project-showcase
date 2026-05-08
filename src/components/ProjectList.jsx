function ProjectList({ projects }) {
  return (
    <div className="project-list">
      {projects.map(project => (
        <div key={project.id} className="project-item">
          <h4>{project.title}</h4>
          <p>{project.description}</p>
        </div>
      ))}
    </div>
  );
}