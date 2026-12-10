// The alien cat guide: shows the current quest after the visitor presses start
import { Link, useLocation } from 'react-router-dom';
import { useXP } from '../context/XPContext.jsx';
import { quests } from '../data/quests.js';

const QuestGuide = () => {
  const { started, guideOpen, nextQuest, done, isMax, xp, level, dispatch } = useXP();
  const { pathname } = useLocation();

  // Hidden before Press start, and on the Arcade once it is unlocked
  if (!started || (isMax && pathname === '/arcade')) return null;

  // Minimized: a small button to bring the guide back
  if (!guideOpen) {
    return (
      <button type="button" className="quest-guide-tab" onClick={() => dispatch({ type: 'TOGGLE_GUIDE' })}>
        {isMax ? '▶ Arcade open' : `▶ Quest ${done.length + 1}/${quests.length}`}
      </button>
    );
  }

  return (
    <aside className="quest-guide" aria-label="Quest guide">
      <img src="/images/alien-cat.svg" alt="" className="quest-guide-cat" width="56" height="52" />
      <div className="quest-guide-body">
        {isMax ? (
          <>
            <p className="quest-guide-label">All quests cleared · {xp} XP</p>
            <p className="quest-guide-text">You reached the max level! The Arcade is open.</p>
            <Link to="/arcade" className="btn btn-primary">Play arcade</Link>
          </>
        ) : (
          <>
            <p className="quest-guide-label">
              LV {level} · {xp} XP · Quest {done.length + 1}/{quests.length}
            </p>
            <p className="quest-guide-text">
              {nextQuest.title} <span className="quest-guide-reward">+{nextQuest.xp} XP</span>
            </p>
            <p className="quest-guide-hint">{nextQuest.hint}</p>
            {nextQuest.to && (
              <Link to={nextQuest.to} className="btn btn-primary">Go</Link>
            )}
          </>
        )}
      </div>
      <button
        type="button"
        className="quest-guide-close"
        onClick={() => dispatch({ type: 'TOGGLE_GUIDE' })}
        aria-label="Minimize quest guide"
      >
        _
      </button>
    </aside>
  );
};

export default QuestGuide;
