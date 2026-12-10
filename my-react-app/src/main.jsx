import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import { ThemeProvider } from './context/ThemeContext.jsx';
import { XPProvider } from './context/XPContext.jsx';
import App from './App.jsx';
import './styles/global.css';
import './styles/main.scss';

createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* basename makes routes work under /<repo-name>/ on GitHub Pages */}
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <ThemeProvider>
        <XPProvider>
          <App />
        </XPProvider>
      </ThemeProvider>
    </BrowserRouter>
  </StrictMode>
);
