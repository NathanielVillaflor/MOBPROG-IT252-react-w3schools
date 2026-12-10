// Arcade: locked until the visitor reaches the max level, then a game select screen
import { useState } from 'react';
import { Link } from 'react-router-dom';
import BlockDrop from '../components/BlockDrop.jsx';
import { useXP } from '../context/XPContext.jsx';
import { quests } from '../data/quests.js';

const games = [
  {
    id: 'block-drop',
    name: 'Block Drop',
    blurb: 'Stack the falling blocks and clear rows.',
    ready: true,
  },
  {
    id: 'mystery',
    name: '???',
    blurb: 'A second game is coming soon.',
    ready: false,
  },
];

const Arcade = () => {
  const { started, isMax, level, xp, done, dispatch } = useXP();
  const [game, setGame] = useState(null);

  // Locked screen: show what is left to do
  if (!isMax) {
    return (
      <section className="container section narrow">
        <h1>Arcade locked</h1>
        <div className="card arcade-locked">
          <p className="arcade-lock-icon" aria-hidden="true">🔒</p>
          <p>
            Reach <strong>LV 3</strong> to unlock the arcade. You are LV {level} with {xp} XP.
          </p>
          {started ? (
            <ul className="arcade-quests">
              {quests.map((q) => (
                <li key={q.id} className={done.includes(q.id) ? 'is-done' : ''}>
                  {done.includes(q.id) ? '✔' : '□'} {q.title} (+{q.xp} XP)
                </li>
              ))}
            </ul>
          ) : (
            <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: 'START' })}>
              Press start
            </button>
          )}
          <p>
            <Link to="/home">Back to home</Link>
          </p>
        </div>
      </section>
    );
  }

  // Playing a game
  if (game === 'block-drop') {
    return (
      <section className="container section">
        <h1>Block Drop</h1>
        <p className="muted arcade-keys">
          Keys: ← → move · ↑ rotate · ↓ soft drop · Space hard drop · P pause
        </p>
        <BlockDrop />
        <p className="arcade-back">
          <button type="button" className="btn btn-outline" onClick={() => setGame(null)}>
            ◀ Back to games
          </button>
        </p>
      </section>
    );
  }

  // Game select screen
  return (
    <section className="container section">
      <h1>Arcade</h1>
      <p className="muted">You reached the max level. Pick a game!</p>
      <div className="card-grid">
        {games.map(({ id, name, blurb, ready }) => (
          <article key={id} className={ready ? 'card game-card' : 'card game-card is-locked'}>
            <p className="level-tag">{ready ? 'Unlocked' : 'Locked'}</p>
            <h2>{name}</h2>
            <p>{blurb}</p>
            {ready ? (
              <button type="button" className="btn btn-primary" onClick={() => setGame(id)}>
                Play
              </button>
            ) : (
              <p className="muted">Coming soon</p>
            )}
          </article>
        ))}
      </div>
    </section>
  );
};

export default Arcade;
