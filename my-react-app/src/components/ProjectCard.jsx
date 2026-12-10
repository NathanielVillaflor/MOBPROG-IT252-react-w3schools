// Checklist: destructuring props, ternary, JSX "if" before return, props.children, CSS-in-JS
import { useTheme } from '../context/ThemeContext.jsx';

const ProjectCard = ({ level, title, course, description, year, featured, stars = 1, status, compact = false, children }) => {
  const { theme } = useTheme();

  // JSX "if statement": decide the badge before the return
  let badge = null;
  if (featured && !compact) {
    badge = <span className="badge badge-featured">Featured</span>;
  }

  // CSS-in-JS: status color depends on the status and the theme
  const statusStyle = {
    color: status === 'boss' ? 'var(--error)' : theme === 'dark' ? '#39ff14' : '#0b6b00',
  };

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
      {!compact && (
        <>
          <p className="muted">
            {course} · {year}
          </p>
          <p>{description}</p>
        </>
      )}
      {status && (
        <p className="status" style={statusStyle}>
          {status === 'boss' ? 'Boss fight' : 'Cleared'}
        </p>
      )}
      {children}
    </article>
  );
};

export default ProjectCard;
