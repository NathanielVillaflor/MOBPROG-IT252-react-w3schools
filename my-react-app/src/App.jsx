// Checklist: React Router, React.lazy + Suspense, useContext, useEffect (document title), CSS-in-JS
import { lazy, Suspense, useEffect } from 'react';
import { Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import QuestGuide from './components/QuestGuide.jsx';
import XPToasts from './components/XPToasts.jsx';
import { useXP } from './context/XPContext.jsx';
import { visitQuests } from './data/quests.js';
import { useTheme } from './context/ThemeContext.jsx';
import Home from './pages/Home.jsx';
import StartScreen from './pages/StartScreen.jsx';

// Lazy-loaded pages: their code downloads only when the route is visited
const Projects = lazy(() => import('./pages/Projects.jsx'));
const GalleryPage = lazy(() => import('./pages/GalleryPage.jsx'));
const Guestbook = lazy(() => import('./pages/GuestBook.jsx'));
const Credits = lazy(() => import('./pages/Credits.jsx'));
const Arcade = lazy(() => import('./pages/Arcade.jsx'));
const NotFound = lazy(() => import('./pages/NotFound.jsx'));

const titles = {
  '/': 'Press start',
  '/home': 'Home',
  '/projects': 'Projects',
  '/gallery': 'Gallery',
  '/guestbook': 'Guestbook',
  '/credits': 'Credits',
  '/arcade': 'Arcade',
};

const App = () => {
  const { theme } = useTheme();
  const { pathname } = useLocation();
  const isStart = pathname === '/';
  const { gain } = useXP();

  // Visiting some pages completes a quest (only counts after Press start)
  useEffect(() => {
    if (visitQuests[pathname]) gain(visitQuests[pathname]);
  }, [pathname, gain]);

  // useEffect: update the browser tab title and scroll to top on every page change
  useEffect(() => {
    document.title = `${titles[pathname] ?? 'Page'} | Nathaniel Villaflor`;
    window.scrollTo(0, 0);
  }, [pathname]);

  // CSS-in-JS: inline style object driven by theme state
  const loaderStyle = {
    padding: '4rem 1rem',
    textAlign: 'center',
    color: theme === 'dark' ? '#cbd5e1' : '#003366',
  };

  return (
    <div className="app">
      {!isStart && <a href="#main" className="skip-link">Skip to content</a>}
      {!isStart && <Header />}
      <main id="main">
        <Suspense fallback={<p style={loaderStyle}>Loading…</p>}>
          <Routes>
            <Route path="/" element={<StartScreen />} />
            <Route path="/home" element={<Home />} />
            <Route path="/projects" element={<Projects />} />
            <Route path="/gallery" element={<GalleryPage />} />
            <Route path="/guestbook" element={<Guestbook />} />
            <Route path="/credits" element={<Credits />} />
            <Route path="/arcade" element={<Arcade />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </Suspense>
      </main>
      {!isStart && <Footer />}
      {!isStart && <QuestGuide />}
      <XPToasts />
    </div>
  );
};

export default App;
