// Checklist: useState, useTransition, useMemo, useCallback, .map(), events
import { useCallback, useMemo, useState, useTransition } from 'react';
import ProjectCard from '../components/ProjectCard.jsx';
import { projects, categories } from '../data/content.js';
import { useXP } from '../context/XPContext.jsx';

const Projects = () => {
  const [category, setCategory] = useState('all');
  const [query, setQuery] = useState('');
  const [isPending, startTransition] = useTransition();
  const { gain } = useXP();

  // useCallback: stable handler passed down to every filter button
  const handleFilter = useCallback((cat) => {
    // useTransition: filtering is marked non-urgent so the UI stays responsive
    startTransition(() => setCategory(cat));
    gain('filter-projects');
  }, [gain]);

  // useMemo: only recompute when category or search text changes
  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter(
      (p) => (category === 'all' || p.category === category) && (q === '' || p.title.toLowerCase().includes(q))
    );
  }, [category, query]);

  return (
    <section className="container section">
      <h1>Projects</h1>
      <p className="muted">School and personal work. Filter by category or search by title.</p>

      <div className="toolbar">
        <div className="filter-bar" role="group" aria-label="Filter projects">
          {categories.map((cat) => (
            <button
              key={cat}
              type="button"
              className={cat === category ? 'chip chip-active' : 'chip'}
              aria-pressed={cat === category}
              onClick={() => handleFilter(cat)}
            >
              {cat}
            </button>
          ))}
        </div>
        <label className="search">
          <span className="visually-hidden">Search projects</span>
          <input type="search" placeholder="Search projects…" value={query} onChange={(e) => {
              setQuery(e.target.value);
              gain('filter-projects');
            }} />
        </label>
      </div>

      {isPending && <p className="muted">Updating…</p>}

      <div className="card-grid" style={{ opacity: isPending ? 0.6 : 1 }}>
        {filtered.length > 0 ? (
          filtered.map(({ id, ...project }) => <ProjectCard key={id} level={id} {...project} />)
        ) : (
          <p>No projects match your filter.</p>
        )}
      </div>
    </section>
  );
};

export default Projects;
