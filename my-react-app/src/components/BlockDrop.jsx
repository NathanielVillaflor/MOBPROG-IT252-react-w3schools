// Block Drop: a falling-block puzzle game drawn on a <canvas>
// Checklist: useReducer (game state), useRef (canvas), useEffect (game loop, keyboard, drawing),
// useCallback, useState, events, conditional rendering, .map()
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import useSound from '../hooks/useSound.js';

const COLS = 10;
const ROWS = 20;
const CELL = 24; // pixels per block

// The 7 block shapes. The number in each shape picks its color.
const SHAPES = [
  [[1, 1, 1, 1]],
  [[2, 2], [2, 2]],
  [[0, 3, 0], [3, 3, 3]],
  [[4, 0, 0], [4, 4, 4]],
  [[0, 0, 5], [5, 5, 5]],
  [[6, 6, 0], [0, 6, 6]],
  [[0, 7, 7], [7, 7, 0]],
];
const COLORS = [null, '#39ff14', '#F2A900', '#00e5ff', '#b8ffb0', '#c792ff', '#ff5c5c', '#1fa80a'];
const LINE_POINTS = [0, 100, 300, 500, 800];

const randomType = () => Math.floor(Math.random() * SHAPES.length);
const emptyBoard = () => Array.from({ length: ROWS }, () => Array(COLS).fill(0));

const makePiece = (type) => {
  const shape = SHAPES[type].map((row) => [...row]);
  return { shape, x: Math.floor((COLS - shape[0].length) / 2), y: 0 };
};

// Turn a shape 90° clockwise
const rotate = (shape) => shape[0].map((_, i) => shape.map((row) => row[i]).reverse());

// True if the shape would go off the board or overlap a placed block
const collides = (board, shape, x, y) =>
  shape.some((row, dy) =>
    row.some((cell, dx) => {
      if (!cell) return false;
      const bx = x + dx;
      const by = y + dy;
      return bx < 0 || bx >= COLS || by >= ROWS || (by >= 0 && board[by][bx]);
    })
  );

const initialState = {
  board: emptyBoard(),
  piece: null,
  next: 0,
  score: 0,
  lines: 0,
  level: 1,
  best: 0, // best score this visit (not saved anywhere)
  status: 'idle', // idle | playing | paused | over
};

// Put the falling piece into the board, clear full rows, then bring in the next piece.
// nextType comes from the action so the reducer itself stays pure (no Math.random inside).
const lockPiece = (state, nextType, bonus = 0) => {
  const board = state.board.map((row) => [...row]);
  state.piece.shape.forEach((row, dy) =>
    row.forEach((cell, dx) => {
      if (cell && state.piece.y + dy >= 0) board[state.piece.y + dy][state.piece.x + dx] = cell;
    })
  );

  const kept = board.filter((row) => row.some((cell) => !cell));
  const cleared = ROWS - kept.length;
  const newBoard = [...Array.from({ length: cleared }, () => Array(COLS).fill(0)), ...kept];
  const lines = state.lines + cleared;
  const level = 1 + Math.floor(lines / 10);
  const score = state.score + bonus + LINE_POINTS[cleared] * state.level;

  const piece = makePiece(state.next);
  const status = collides(newBoard, piece.shape, piece.x, piece.y) ? 'over' : 'playing';
  const best = status === 'over' ? Math.max(state.best, score) : state.best;

  return { ...state, board: newBoard, piece, next: nextType, lines, level, score, status, best };
};

const gameReducer = (state, action) => {
  if (action.type === 'START') {
    return {
      ...initialState,
      best: state.best,
      piece: makePiece(action.firstType),
      next: action.nextType,
      status: 'playing',
    };
  }
  if (action.type === 'PAUSE') {
    if (state.status === 'playing') return { ...state, status: 'paused' };
    if (state.status === 'paused') return { ...state, status: 'playing' };
    return state;
  }
  if (state.status !== 'playing') return state;

  const { board, piece } = state;
  switch (action.type) {
    case 'MOVE': {
      const x = piece.x + action.dx;
      return collides(board, piece.shape, x, piece.y) ? state : { ...state, piece: { ...piece, x } };
    }
    case 'ROTATE': {
      const shape = rotate(piece.shape);
      // "Wall kick": if it doesn't fit, try nudging it sideways
      for (const kick of [0, -1, 1, -2, 2]) {
        if (!collides(board, shape, piece.x + kick, piece.y)) {
          return { ...state, piece: { ...piece, shape, x: piece.x + kick } };
        }
      }
      return state;
    }
    case 'TICK':
    case 'SOFT_DROP': {
      if (!collides(board, piece.shape, piece.x, piece.y + 1)) {
        const score = action.type === 'SOFT_DROP' ? state.score + 1 : state.score;
        return { ...state, score, piece: { ...piece, y: piece.y + 1 } };
      }
      return lockPiece(state, action.nextType);
    }
    case 'HARD_DROP': {
      let y = piece.y;
      while (!collides(board, piece.shape, piece.x, y + 1)) y += 1;
      return lockPiece({ ...state, piece: { ...piece, y } }, action.nextType, (y - piece.y) * 2);
    }
    default:
      return state;
  }
};

const drawCell = (ctx, x, y, color, size) => {
  ctx.fillStyle = color;
  ctx.fillRect(x * size, y * size, size, size);
  // Darker bottom/right edge gives each block a chunky pixel look
  ctx.fillStyle = 'rgba(0, 0, 0, 0.35)';
  ctx.fillRect(x * size, y * size + size - 4, size, 4);
  ctx.fillRect(x * size + size - 4, y * size, 4, size);
};

const BlockDrop = () => {
  const [game, dispatch] = useReducer(gameReducer, initialState);
  const [muted, setMuted] = useState(true); // start quiet; the visitor can turn sound on
  const boardRef = useRef(null);
  const nextRef = useRef(null);
  const lastLines = useRef(0);
  const play = useSound(muted);

  const { board, piece, next, score, lines, level, status, best } = game;

  const start = useCallback(() => {
    lastLines.current = 0;
    dispatch({ type: 'START', firstType: randomType(), nextType: randomType() });
    play('start');
  }, [play]);

  // One function for every control, used by the keyboard and the on-screen buttons
  const control = useCallback(
    (name) => {
      if (name === 'pause') return dispatch({ type: 'PAUSE' });
      if (status !== 'playing') return undefined;
      if (name === 'left') { dispatch({ type: 'MOVE', dx: -1 }); play('move'); }
      if (name === 'right') { dispatch({ type: 'MOVE', dx: 1 }); play('move'); }
      if (name === 'rotate') { dispatch({ type: 'ROTATE' }); play('rotate'); }
      if (name === 'down') dispatch({ type: 'SOFT_DROP', nextType: randomType() });
      if (name === 'drop') { dispatch({ type: 'HARD_DROP', nextType: randomType() }); play('drop'); }
      return undefined;
    },
    [status, play]
  );

  // Game loop: the piece falls faster each level
  useEffect(() => {
    if (status !== 'playing') return undefined;
    const speed = Math.max(100, 800 - (level - 1) * 70);
    const timer = setInterval(() => dispatch({ type: 'TICK', nextType: randomType() }), speed);
    return () => clearInterval(timer);
  }, [status, level]);

  // Keyboard controls
  useEffect(() => {
    const keys = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'rotate', ArrowDown: 'down', ' ': 'drop', p: 'pause', P: 'pause' };
    const onKey = (e) => {
      const name = keys[e.key];
      if (!name || status === 'idle' || status === 'over') return;
      e.preventDefault(); // stop the arrow keys and space from scrolling the page
      control(name);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, control]);

  // Sounds react to changes in the game state
  useEffect(() => {
    if (lines > lastLines.current) play('clear');
    lastLines.current = lines;
  }, [lines, play]);

  const lastStatus = useRef(status);
  useEffect(() => {
    // only when the game has just ended (not when the sound button is toggled afterwards)
    if (status === 'over' && lastStatus.current !== 'over') play('over');
    lastStatus.current = status;
  }, [status, play]);

  // Draw the board every time the game state changes
  useEffect(() => {
    const ctx = boardRef.current.getContext('2d');
    ctx.fillStyle = '#050805';
    ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

    // faint grid
    ctx.strokeStyle = 'rgba(57, 255, 20, 0.08)';
    for (let x = 1; x < COLS; x += 1) {
      ctx.beginPath();
      ctx.moveTo(x * CELL, 0);
      ctx.lineTo(x * CELL, ROWS * CELL);
      ctx.stroke();
    }

    board.forEach((row, y) => row.forEach((cell, x) => cell && drawCell(ctx, x, y, COLORS[cell], CELL)));

    if (piece) {
      // Ghost piece: shows where the piece will land
      let ghostY = piece.y;
      while (!collides(board, piece.shape, piece.x, ghostY + 1)) ghostY += 1;
      ctx.globalAlpha = 0.25;
      piece.shape.forEach((row, dy) =>
        row.forEach((cell, dx) => cell && drawCell(ctx, piece.x + dx, ghostY + dy, COLORS[cell], CELL))
      );
      ctx.globalAlpha = 1;
      piece.shape.forEach((row, dy) =>
        row.forEach((cell, dx) => cell && piece.y + dy >= 0 && drawCell(ctx, piece.x + dx, piece.y + dy, COLORS[cell], CELL))
      );
    }

    // Next piece preview
    const nctx = nextRef.current.getContext('2d');
    const size = 16;
    nctx.clearRect(0, 0, 80, 56);
    const shape = SHAPES[next];
    const ox = (80 - shape[0].length * size) / 2;
    const oy = (56 - shape.length * size) / 2;
    shape.forEach((row, dy) =>
      row.forEach((cell, dx) => {
        if (!cell) return;
        nctx.fillStyle = COLORS[cell];
        nctx.fillRect(ox + dx * size, oy + dy * size, size - 2, size - 2);
      })
    );
  }, [board, piece, next]);

  const overlayText = {
    idle: 'Press start',
    paused: 'Paused',
    over: 'Game over',
  }[status];

  return (
    <div className="block-drop">
      <div className="block-drop-board">
        <canvas
          ref={boardRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          aria-label="Block Drop game board"
          role="img"
        />
        {overlayText && (
          <div className="block-drop-overlay">
            <p className="block-drop-overlay-title">{overlayText}</p>
            {status === 'over' && <p>Score: {score}</p>}
            {status === 'paused' ? (
              <button type="button" className="btn btn-primary" onClick={() => control('pause')}>Resume</button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={start}>
                {status === 'over' ? 'Play again' : 'Start'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="block-drop-side">
        <div className="block-drop-stat">
          <p className="block-drop-label">Next</p>
          <canvas ref={nextRef} width="80" height="56" aria-hidden="true" />
        </div>
        {[
          ['Score', score],
          ['Lines', lines],
          ['Level', level],
          ['Best', best],
        ].map(([label, value]) => (
          <div className="block-drop-stat" key={label}>
            <p className="block-drop-label">{label}</p>
            <p className="block-drop-value">{value}</p>
          </div>
        ))}
        <button
          type="button"
          className="btn btn-outline"
          onClick={() => control('pause')}
          disabled={status === 'idle' || status === 'over'}
        >
          {status === 'paused' ? 'Resume' : 'Pause'}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => setMuted((m) => !m)}>
          {muted ? 'Sound: off' : 'Sound: on'}
        </button>
      </div>

      {/* On-screen buttons for phones */}
      <div className="block-drop-pad" aria-label="Game controls">
        <button type="button" onClick={() => control('left')} aria-label="Move left">◀</button>
        <button type="button" onClick={() => control('rotate')} aria-label="Rotate">⟳</button>
        <button type="button" onClick={() => control('down')} aria-label="Move down">▼</button>
        <button type="button" onClick={() => control('drop')} aria-label="Drop">⤓</button>
        <button type="button" onClick={() => control('right')} aria-label="Move right">▶</button>
      </div>
    </div>
  );
};

export default BlockDrop;
