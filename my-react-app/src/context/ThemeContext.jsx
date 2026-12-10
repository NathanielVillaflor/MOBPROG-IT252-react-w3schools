// Checklist: useReducer, props.children, useContext (consumed in App/Header)
// Personal research: theme saved in localStorage so it survives a page refresh
import { createContext, useContext, useEffect, useReducer } from 'react';

const ThemeContext = createContext(null);

const STORAGE_KEY = 'nv-theme';

const getInitialTheme = () => {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // localStorage can be blocked (private mode) — fall back below
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
};

// Reducer handles every theme action in one place
const themeReducer = (state, action) => {
  switch (action.type) {
    case 'TOGGLE':
      return { ...state, mode: state.mode === 'light' ? 'dark' : 'light' };
    case 'SET':
      return { ...state, mode: action.payload };
    case 'RESET':
      return { ...state, mode: 'light' };
    default:
      return state;
  }
};

export const ThemeProvider = ({ children }) => {
  const [state, dispatch] = useReducer(themeReducer, undefined, () => ({ mode: getInitialTheme() }));

  useEffect(() => {
    document.documentElement.dataset.theme = state.mode;
    try {
      localStorage.setItem(STORAGE_KEY, state.mode);
    } catch {
      // ignore storage errors
    }
  }, [state.mode]);

  return (
    <ThemeContext.Provider value={{ theme: state.mode, dispatch }}>
      {children}
    </ThemeContext.Provider>
  );
};

// Small custom hook so components don't import the context object directly
export const useTheme = () => useContext(ThemeContext);
