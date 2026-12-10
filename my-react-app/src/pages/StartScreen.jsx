// Title screen + fake loading bar before the home page
// Checklist: useState, useEffect (key listener + timer), events, conditional rendering, .map()
import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';

const tips = [
  'TIP: Visit every page to level up.',
  'TIP: The alien cat is hiding a secret.',
  'TIP: Sign the guestbook at the save point.',
  'TIP: Night mode is where the cats live.',
];

const StartScreen = () => {
  const [phase, setPhase] = useState('title'); // 'title' or 'loading'
  const [progress, setProgress] = useState(0);
  const navigate = useNavigate();

  const goHome = () => navigate('/home', { replace: true });

  // Pressing Enter on the title screen starts the game
  useEffect(() => {
    if (phase !== 'title') return undefined;
    const onKey = (e) => {
      if (e.key === 'Enter') setPhase('loading');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [phase]);

  // While loading, add a random amount to the bar every 180ms
  useEffect(() => {
    if (phase !== 'loading') return undefined;
    const timer = setInterval(() => {
      setProgress((p) => Math.min(100, p + Math.ceil(Math.random() * 12)));
    }, 180);
    return () => clearInterval(timer);
  }, [phase]);

  // At 100%, wait a moment, then go to the home page
  useEffect(() => {
    if (progress < 100) return undefined;
    const done = setTimeout(goHome, 400);
    return () => clearTimeout(done);
  }, [progress]); // eslint-disable-line react-hooks/exhaustive-deps

  const filled = Math.round(progress / 10);
  const tip = tips[Math.floor(progress / 26) % tips.length];

  if (phase === 'title') {
    return (
      <section className="start-screen">
        <img src="/images/alien-cat.svg" alt="Pixel alien cat mascot" className="mascot" width="140" height="130" />
        <h1 className="start-title">Nathaniel.exe</h1>
        <p className="start-sub">A portfolio adventure</p>
        <button type="button" className="btn btn-primary" onClick={() => setPhase('loading')}>
          <span className="blink" aria-hidden="true">▶</span> Press start
        </button>
        <p className="start-sub">or press Enter</p>
      </section>
    );
  }

  return (
    <section className="start-screen">
      <h1 className="start-title">Loading</h1>
      <div
        className="loading-bar"
        role="progressbar"
        aria-label="Loading"
        aria-valuemin="0"
        aria-valuemax="100"
        aria-valuenow={progress}
      >
        {Array.from({ length: 10 }).map((_, i) => (
          <span key={i} className={i < filled ? 'on' : ''} />
        ))}
      </div>
      <p className="loading-pct">{progress}%</p>
      <p className="start-tip">{tip}</p>
      <button type="button" className="skip-btn" onClick={goHome}>
        Skip ▶▶
      </button>
    </section>
  );
};

export default StartScreen;