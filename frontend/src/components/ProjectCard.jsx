export default function ProjectCard({ project }) {
  return (
    <article className="project-card">
      <div className="project-card-top">
        <span className={`status-pill status-${project.visibility_status}`}>
          {project.visibility_status}
        </span>
        <span className="likes-pill">{project.likes_count ?? 0} likes</span>
      </div>
      <h3>{project.title}</h3>
      <p>{project.description}</p>
      <p className="muted">
        {project.owner.full_name} • Batch {project.owner.batch}
      </p>
      <div className="chip-row">
        {project.tech_stacks.map((item) => (
          <span className="chip" key={`${project.id}-${item.name}`}>
            {item.name}
          </span>
        ))}
      </div>
      <div className="chip-row">
        {project.categories.map((item) => (
          <span className="chip chip-muted" key={`${project.id}-cat-${item.name}`}>
            {item.name}
          </span>
        ))}
      </div>
      <div className="link-row">
        <a href={project.github_url}>GitHub</a>
        {project.demo_url ? <a href={project.demo_url}>Live Demo</a> : null}
      </div>
    </article>
  );
}
