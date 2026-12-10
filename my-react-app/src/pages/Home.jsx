import { Link } from 'react-router-dom';
import { profile } from '../data/content.js';
import useReveal from '../hooks/useReveal.js';

const Home = () => {
  const aboutRef = useReveal();
  const { name, role, tagline, about, skills, email, github, linkedin } = profile;

  return (
    <>
      <section className="hero">
        <div className="container hero-inner">
          <div className="hero-text">
            <p className="eyebrow">{role}</p>
            <h1>
              Hi, I&apos;m <span className="highlight">{name.split(' ')[0]}</span>.
            </h1>
            <p className="lead">{tagline}</p>
            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">See my projects</Link>
              <Link to="/guestbook" className="btn btn-outline">Sign the guestbook</Link>
            </div>
          </div>
          <img
            src="/images/alien-cat.svg"
            alt="Pixel alien cat mascot"
            className="mascot"
            width="140"
            height="130"
          />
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
