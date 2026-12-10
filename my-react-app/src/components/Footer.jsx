import { Link } from 'react-router-dom';
import { profile } from '../data/content.js';
import LegacyBadge from './LegacyBadge.jsx';

const Footer = () => {
  const year = new Date().getFullYear();
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <p>
          © {year} {profile.name} · Built with React for MOBPROG · <Link to="/credits">Credits &amp; resources</Link>
        </p>
        <LegacyBadge label="APC · IT252" />
      </div>
    </footer>
  );
};

export default Footer;
