// Checklist: destructuring props, ternary, JSX "if" before return, props.children, CSS-in-JS
import { useTheme } from '../context/ThemeContext.jsx';

const ProjectCard = ({ title, course, description, year, featured, children }) => {
  const { theme } = useTheme();

  // JSX "if statement": decide the badge before the return
  let badge = null;
  if (featured) {
    badge = <span className="badge badge-featured">Featured</span>;
  }

  // CSS-in-JS: style object that changes with the theme
  const cardStyle = {
    borderTop: `4px solid ${featured ? '#F2A900' : theme === 'dark' ? '#4d7ab3' : '#003366'}`,
  };

  return (
    <article className="card project-card" style={cardStyle}>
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
