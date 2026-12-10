// One card in the Home "Levels" row: shows the visitor's progress on that level's quests
// Checklist: props destructuring, JSX "if" before return, ternary, .map(), CSS-in-JS, useContext
import { Link } from 'react-router-dom';
import { useTheme } from '../context/ThemeContext.jsx';
import { useXP } from '../context/XPContext.jsx';
import { quests } from '../data/quests.js';

const LevelCard = ({ level, name, questIds, isArcade = false }) => {
  const { started, done, isMax } = useXP();
  const { theme } = useTheme();

  const levelQuests = quests.filter((q) => questIds.includes(q.id));
  const doneCount = levelQuests.filter((q) => done.includes(q.id)).length;
  const total = levelQuests.length;

  // JSX "if statement": work out the status before the return
  let status;
  if (isArcade) {
    status = isMax ? 'unlocked' : 'locked';
  } else if (total > 0 && doneCount === total) {
    status = 'cleared';
  } else if (started && doneCount > 0) {
    status = 'progress';
  } else {
    status = 'not-started';
  }

  const labels = {
    cleared: 'Cleared',
    progress: `In progress ${doneCount}/${total}`,
    'not-started': 'Not yet cleared',
    locked: 'Locked',
    unlocked: 'Unlocked',
  };

  // CSS-in-JS: status color changes with the status and the theme
  const green = theme === 'dark' ? '#39ff14' : '#0b6b00';
  const colors = {
    cleared: green,
    unlocked: green,
    progress: '#F2A900',
    'not-started': 'var(--muted)',
    locked: 'var(--error)',
  };

  // Stars fill up as quests are done (the Arcade level gets 3 when unlocked)
  const stars = isArcade ? (isMax ? 3 : 0) : Math.round((doneCount / total) * 3);

  return (
    <article className={`card level-card is-${status}`}>
      <p className="level-tag">
        LV {level}{' '}
        <span className="stars" aria-label={`${stars} of 3 stars`}>
          {'★'.repeat(stars)}
          {'☆'.repeat(3 - stars)}
        </span>
      </p>
      <h3>{name}</h3>

      {isArcade ? (
        <p className="level-card-note">
          {isMax ? 'Block Drop and more are waiting.' : 'Reach LV 3 to unlock the minigames.'}
        </p>
      ) : (
        <ul className="level-card-quests">
          {levelQuests.map((q) => (
            <li key={q.id} className={done.includes(q.id) ? 'is-done' : ''}>
              <span aria-hidden="true">{done.includes(q.id) ? '✔' : '□'}</span> {q.title}
            </li>
          ))}
        </ul>
      )}

      <p className="status" style={{ color: colors[status] }}>
        {labels[status]}
      </p>

      {isArcade && isMax && (
        <Link to="/arcade" className="btn btn-primary">Play</Link>
      )}
    </article>
  );
};

export default LevelCard;
