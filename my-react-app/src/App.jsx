import React, { useState, useEffect, useMemo, useCallback, useTransition, useContext, Suspense, lazy } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import { ThemeProvider, ThemeContext } from './context/Themecontext';
import headerStyles from './components/Header.module.css';
import LegacyBadge from './components/Legacybadge';
import ProjectCard from './components/Projectcard';
import Modal from './components/Modal';
import withLogger from './hoc/Withlogger';
import './styles/global.css';
import './styles/Variables.scss';

// React Suspense (Lazy loading the Contact Form)
const ContactForm = lazy(() => import('./components/Contactform'));

// Wrapping ProjectCard with our HOC
const LoggedProjectCard = withLogger(ProjectCard, 'Projectcard');

const PortfolioContent = () => {
  const { state, dispatch } = useContext(ThemeContext); // useContext
  const [selectedProject, setSelectedProject] = useState(null); // useState
  const [filter, setFilter] = useState('ALL');
  const [isPending, startTransition] = useTransition(); // React Transitions

  // Sample APC 2nd Year Projects
  const projects = [
    { id: 1, title: "APC Shuttle Tracker", course: "MOBPROG", techStack: ["React Native", "Firebase"], isCompleted: true },
    { id: 2, title: "Makati Cafeteria Queue App", course: "WEBPROG", techStack: ["React", "Node.js"], isCompleted: false },
    { id: 3, title: "SoCIT Org Portal", course: "SYSARCH", techStack: ["React", "Sass"], isCompleted: true }
  ];

  // useEffect Hook (Updates document title)
  useEffect(() => {
    document.title = state.darkMode ? "APC Portfolio (Dark)" : "APC Portfolio (Light)";
  }, [state.darkMode]);

  // useMemo Hook (Caches filtered list calculation)
  const filteredProjects = useMemo(() => {
    return projects.filter(p => filter === 'ALL' ? true : p.isCompleted);
  }, [filter]);

  // useCallback Hook (Memoizes event handler)
  const handleSelectProject = useCallback((title) => {
    setSelectedProject(title);
  }, []);

  // Using useTransition for non-urgent UI filter updates
  const handleFilterChange = (newFilter) => {
    startTransition(() => {
      setFilter(newFilter);
    });
  };

  return (
    <div style={{ 
      backgroundColor: state.darkMode ? '#121212' : '#f9f9f9', 
      color: state.darkMode ? '#ffffff' : '#121212',
      minHeight: '100vh' 
    }}>
      <LegacyBadge />
      
      {/* Navigation using CSS Modules & React Router */}
      <nav className={headerStyles.navbar}>
        <h2>Nathaniel Villaflor | APC</h2>
        <div>
          <Link to="/" style={{ color: 'white', marginRight: '15px' }}>Projects</Link>
          <Link to="/contact" style={{ color: 'white', marginRight: '15px' }}>Contact</Link>
          <button onClick={() => dispatch({ type: 'TOGGLE_THEME' })}>
            {state.darkMode ? '☀️ Light' : '🌙 Dark'}
          </button>
        </div>
      </nav>

      <main className="container">
        <Routes>
          <Route path="/" element={
            <>
              <div style={{ marginBottom: '1rem' }}>
                <button onClick={() => handleFilterChange('ALL')}>All Projects</button>
                <button onClick={() => handleFilterChange('COMPLETED')} style={{ marginLeft: '10px' }}>Completed Only</button>
                {isPending && <span> Filtering...</span>}
              </div>

              {/* React Lists using .map() */}
              <div className="project-grid">
                {filteredProjects.map((proj) => (
                  <LoggedProjectCard 
                    key={proj.id} 
                    {...proj} 
                    onSelect={handleSelectProject} 
                  />
                ))}
              </div>
            </>
          } />

          <Route path="/contact" element={
            <Suspense fallback={<div>Loading Contact Form...</div>}>
              <ContactForm />
            </Suspense>
          } />
        </Routes>
      </main>

      {/* React Portal Modal */}
      <Modal 
        isOpen={!!selectedProject} 
        onClose={() => setSelectedProject(null)} 
        projectTitle={selectedProject} 
      />
    </div>
  );
};

export default function App() {
  return (
    <ThemeProvider>
      <Router>
        <PortfolioContent />
      </Router>
    </ThemeProvider>
  );
}
