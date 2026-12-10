// Checklist: CSS Modules, useContext (via useTheme), events, ternary
import { useState } from 'react';
import { NavLink } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import styles from './Header.module.css';

const links = [
  { to: '/home', label: 'Home' },
  { to: '/projects', label: 'Levels' },
  { to: '/gallery', label: 'Gallery' },
  { to: '/arcade', label: 'Arcade' },
  { to: '/guestbook', label: 'Save' },
  { to: '/credits', label: 'Credits' },
];

const Header = () => {
  const { theme, dispatch } = useTheme();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <NavLink to="/home" className={styles.logo} onClick={() => setMenuOpen(false)}>
          N<span>V</span>
        </NavLink>

        {/* Game HUD: XP bar (width set with CSS-in-JS) */}
        <div className={styles.hud} aria-hidden="true">
          <span className={styles.hudLabel}>XP</span>
          <div className={styles.bar}>
            <span style={{ width: '62%' }} />
          </div>
          <span className={styles.hudLabel}>LV 3</span>
        </div>

        <button
          type="button"
          className={styles.menuButton}
          aria-expanded={menuOpen}
          aria-controls="main-nav"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? 'Close' : 'Menu'}
        </button>

        <nav id="main-nav" className={`${styles.nav} ${menuOpen ? styles.open : ''}`} aria-label="Main">
          {links.map(({ to, label }) => (
            <NavLink
              key={to}
              to={to}
              onClick={() => setMenuOpen(false)}
              className={({ isActive }) => (isActive ? `${styles.link} ${styles.active}` : styles.link)}
            >
              {label}
            </NavLink>
          ))}
          <button
            type="button"
            className={styles.themeButton}
            onClick={() => dispatch({ type: 'TOGGLE' })}
            aria-label={`Switch to ${theme === 'light' ? 'dark' : 'light'} mode`}
          >
            {theme === 'light' ? '☾ Dark' : '☀ Light'}
          </button>
        </nav>
      </div>
    </header>
  );
};

export default Header;
