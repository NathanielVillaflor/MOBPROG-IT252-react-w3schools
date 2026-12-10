// Game-style pop-ups ("+25 XP", "Level up!") rendered with a Portal so they sit above everything
import { useCallback, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useXP } from '../context/XPContext.jsx';

const Toast = ({ id, text, onDone }) => {
  // Each pop-up removes itself after 3 seconds
  useEffect(() => {
    const timer = setTimeout(() => onDone(id), 3000);
    return () => clearTimeout(timer);
  }, [id, onDone]);

  const isBig = text.startsWith('Level') || text.startsWith('Max');
  return <div className={isBig ? 'xp-toast xp-toast-big' : 'xp-toast'}>{text}</div>;
};

const XPToasts = () => {
  const { toasts, dispatch } = useXP();
  // useCallback keeps the same function, so each toast's timer isn't restarted on every render
  const dismiss = useCallback((id) => dispatch({ type: 'DISMISS_TOAST', id }), [dispatch]);

  return createPortal(
    <div className="xp-toasts" aria-live="polite">
      {toasts.map(({ id, text }) => (
        <Toast key={id} id={id} text={text} onDone={dismiss} />
      ))}
    </div>,
    document.body
  );
};

export default XPToasts;
