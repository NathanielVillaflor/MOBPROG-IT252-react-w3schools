// XP and quest progress for the whole site
// Checklist: useReducer, useContext, useEffect, useCallback, props.children, spread operator
// Progress is kept in sessionStorage: it survives a refresh, and is gone when the tab closes.
import { createContext, useCallback, useContext, useEffect, useMemo, useReducer } from 'react';
import { levelFromXp, MAX_LEVEL, quests, XP_PER_LEVEL } from '../data/quests.js';

const XPContext = createContext(null);
const STORAGE_KEY = 'nv-xp';

const startState = { started: false, xp: 0, done: [], guideOpen: true, toasts: [], nextToast: 1 };

const loadState = () => {
  try {
    const saved = JSON.parse(sessionStorage.getItem(STORAGE_KEY));
    if (saved && Array.isArray(saved.done)) return { ...startState, ...saved, toasts: [] };
  } catch {
    // storage blocked or empty: start fresh
  }
  return startState;
};

// Adds pop-up messages; each gets its own number so React can tell them apart
const withToasts = (state, messages) => {
  let next = state.nextToast;
  const added = messages.map((text) => ({ id: next++, text }));
  return { ...state, toasts: [...state.toasts, ...added], nextToast: next };
};

const xpReducer = (state, action) => {
  switch (action.type) {
    case 'START':
      if (state.started) return { ...state, guideOpen: true };
      return withToasts({ ...state, started: true, guideOpen: true }, ['Quest started!']);

    case 'GAIN': {
      const quest = quests.find((q) => q.id === action.id);
      // Only counts after Press start, and only once per quest
      if (!state.started || !quest || state.done.includes(quest.id)) return state;

      const oldLevel = levelFromXp(state.xp);
      const xp = state.xp + quest.xp;
      const level = levelFromXp(xp);
      const messages = [`+${quest.xp} XP: ${quest.title}`];
      if (level > oldLevel) messages.push(level === MAX_LEVEL ? 'Max level! Arcade unlocked' : `Level up! LV ${level}`);

      return withToasts({ ...state, xp, done: [...state.done, quest.id] }, messages);
    }

    case 'DISMISS_TOAST':
      return { ...state, toasts: state.toasts.filter((t) => t.id !== action.id) };

    case 'TOGGLE_GUIDE':
      return { ...state, guideOpen: !state.guideOpen };

    case 'RESET':
      return { ...startState };

    default:
      return state;
  }
};

export const XPProvider = ({ children }) => {
  const [state, dispatch] = useReducer(xpReducer, undefined, loadState);

  useEffect(() => {
    const { started, xp, done, guideOpen } = state;
    try {
      sessionStorage.setItem(STORAGE_KEY, JSON.stringify({ started, xp, done, guideOpen }));
    } catch {
      // ignore storage errors
    }
  }, [state]);

  const gain = useCallback((id) => dispatch({ type: 'GAIN', id }), []);

  const value = useMemo(() => {
    const level = levelFromXp(state.xp);
    const isMax = level === MAX_LEVEL;
    return {
      ...state,
      dispatch,
      gain,
      level,
      isMax,
      // how full the XP bar is inside the current level (0–100)
      progress: isMax ? 100 : state.xp % XP_PER_LEVEL,
      nextQuest: quests.find((q) => !state.done.includes(q.id)) ?? null,
    };
  }, [state, gain]);

  return <XPContext.Provider value={value}>{children}</XPContext.Provider>;
};

export const useXP = () => useContext(XPContext);
