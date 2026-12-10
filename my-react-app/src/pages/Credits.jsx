// Criterion #6 (Resource documentation) + #12 (AI links)
import { credits, aiLinks } from '../data/content.js';

const Credits = () => (
  <section className="container section narrow">
    <h1>Credits &amp; Resources</h1>
    <p className="muted">Websites, libraries, tools and assets used to build this site.</p>
    <ul className="credit-list">
      {credits.map(({ name, url, use }) => (
        <li key={name} className="card">
          <a href={url} target="_blank" rel="noreferrer">{name}</a>
          <span className="muted"> — {use}</span>
        </li>
      ))}
    </ul>

    <h2>AI assistance</h2>
    <p>AI was used to help plan the component structure and debug styling. Every suggestion was reviewed and edited by me.</p>
    <ul className="credit-list">
      {aiLinks.map(({ label, url }) => (
        <li key={label} className="card">
          <a href={url} target="_blank" rel="noreferrer">{label}</a>
        </li>
      ))}
    </ul>
  </section>
);

export default Credits;
