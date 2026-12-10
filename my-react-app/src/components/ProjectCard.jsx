// Checklist: destructuring props, ternary, JSX "if" before return, props.children
const ProjectCard = ({ level, title, course, description, year, featured, stars = 1, children }) => {
  // JSX "if statement": decide the badge before the return
  let badge = null;
  if (featured) {
    badge = <span className="badge badge-featured">Featured</span>;
  }

  return (
    <article className="card project-card">
      <p className="level-tag">
        LV {level}{' '}
        <span className="stars" aria-label={`${stars} of 3 stars`}>
          {'\u2605'.repeat(stars)}
          {'\u2606'.repeat(3 - stars)}
        </span>
      </p>
      <div className="project-card-top">
        <h3>{title}</h3>
        {badge}
      </div>
      <p className="muted">
        {course} · {year}
      </p>
      <p>{description}</p>
      {children}
    </article>
  );
};

export default ProjectCard;
