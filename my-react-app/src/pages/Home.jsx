import { Link } from 'react-router-dom';
import ProjectCard from '../components/ProjectCard.jsx';
import { profile, projects } from '../data/content.js';
import useReveal from '../hooks/useReveal.js';
import { useXP } from '../context/XPContext.jsx';

const Home = () => {
  const aboutRef = useReveal();
  const { started, isMax, dispatch } = useXP();
  const { name, role, tagline, about, skills, email, github, linkedin } = profile;

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <img
            src="/images/alien-cat.svg"
            alt="Pixel alien cat mascot"
            className="mascot"
            width="140"
            height="130"
          />
          <div className="dialog-box">
            <p className="eyebrow">Player 1: {name.split(' ')[0]}</p>
            {/* Real page heading for screen readers and the HTML validator */}
            <h1 className="visually-hidden">{name}</h1>
            <p className="lead">
              {tagline}
              <span className="blink" aria-hidden="true">_</span>
            </p>
            <div className="hero-actions">
              {/* Press start begins the quest; the guide then appears at the bottom */}
              {isMax ? (
                <Link to="/arcade" className="btn btn-primary">Play arcade</Link>
              ) : (
                <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: 'START' })}>
                  {started ? 'Show quest' : 'Press start'}
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="container section">
        <h2>Select level</h2>
        <div className="card-grid">
          {projects
            .filter((project) => project.onHome)
            .map(({ id, ...project }, index) => (
              <ProjectCard key={id} level={index + 1} compact {...project} />
            ))}
        </div>
      </section>

      <section className="container section reveal" ref={aboutRef}>
        <h2>About me</h2>
        {about.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <h3>Skills</h3>
        <ul className="skill-list">
          {skills.map((skill) => (
            <li key={skill}>{skill}</li>
          ))}
        </ul>
        <h3>Contact</h3>
        <ul className="contact-list">
          <li><a href={`mailto:${email}`}>{email}</a></li>
          <li><a href={github} target="_blank" rel="noreferrer">GitHub</a></li>
          <li><a href={linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
        </ul>
      </section>
    </>
  );
};

export default Home;
