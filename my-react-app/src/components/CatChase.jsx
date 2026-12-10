// Cat Chase: an original maze-chase game starring the alien cat mascot
// Eat every data pellet while 3 bugs chase you. Gold power pellets let you eat the bugs.
// Checklist: useReducer (game state), useRef (canvas), useEffect (game loop, keys, drawing),
// useCallback, useState, events, conditional rendering, .map(), spread operator
import { useCallback, useEffect, useReducer, useRef, useState } from 'react';
import useSound from '../hooks/useSound.js';

// # wall · . pellet · o power pellet · - bug house door · G bug start · P cat start
const MAP = [
  '###################',
  '#........#........#',
  '#o##.###.#.###.##o#',
  '#.................#',
  '#.##.#.#####.#.##.#',
  '#....#...#...#....#',
  '####.### # ###.####',
  '   #.#       #.#   ',
  '####.# ##-## #.####',
  '    .  #GGG#  .    ',
  '####.# ##### #.####',
  '   #.#       #.#   ',
  '####.# ##### #.####',
  '#........#........#',
  '#.##.###.#.###.##.#',
  '#o.#.....P.....#.o#',
  '##.#.#.#####.#.#.##',
  '#....#...#...#....#',
  '#.######.#.######.#',
  '#.................#',
  '###################',
];
const ROWS = MAP.length;
const COLS = MAP[0].length;
const CELL = 28; // pixels per tile

const DIRS = { up: { x: 0, y: -1 }, down: { x: 0, y: 1 }, left: { x: -1, y: 0 }, right: { x: 1, y: 0 } };
const OPPOSITE = { up: 'down', down: 'up', left: 'right', right: 'left' };
const BUG_COLORS = ['#ff5c5c', '#c792ff', '#00e5ff'];
const FRIGHT_TICKS = 50; // how long bugs stay blue after a power pellet
const HOUSE_EXIT = { x: 9, y: 7 }; // where a bug appears when it leaves the house

const findAll = (ch) => {
  const found = [];
  MAP.forEach((row, y) => [...row].forEach((c, x) => c === ch && found.push({ x, y })));
  return found;
};
const PLAYER_START = findAll('P')[0];
const HOUSE = findAll('G');

const wrapX = (x) => (x + COLS) % COLS; // the middle row is a tunnel: walk off one side, appear on the other
const isWall = (x, y) => y < 0 || y >= ROWS || '#-'.includes(MAP[y][wrapX(x)]);

const makePellets = () => MAP.map((row) => [...row].map((c) => (c === '.' ? 1 : c === 'o' ? 2 : 0)));
const countPellets = (pellets) => pellets.reduce((n, row) => n + row.filter(Boolean).length, 0);
const makeBugs = () =>
  HOUSE.map((pos, i) => ({ ...pos, dir: 'left', released: false, releaseAt: 5 + i * 20, recovered: true, color: BUG_COLORS[i] }));

// Put the cat and bugs back at the start (used after losing a life and on a new level)
const resetPositions = (state) => ({
  ...state,
  player: { ...PLAYER_START, dir: 'left', want: 'left' },
  bugs: makeBugs(),
  fright: 0,
  combo: 0,
  roundTick: 0,
  pause: 10, // short "get ready" pause
});

const initialState = resetPositions({
  pellets: makePellets(),
  left: countPellets(makePellets()),
  score: 0,
  lives: 3,
  level: 1,
  best: 0,
  tick: 0,
  status: 'idle', // idle | playing | paused | over
  sfx: { id: 0, names: [] },
});

const distance = (a, b) => Math.abs(a.x - b.x) + Math.abs(a.y - b.y);

// Decide where one bug moves this tick. r1 and r2 are random numbers from the action.
const moveBug = (bug, index, player, fright, state, r1, r2) => {
  if (!bug.released) {
    return state.roundTick >= bug.releaseAt ? { ...bug, ...HOUSE_EXIT, released: true, dir: 'left' } : bug;
  }
  const scared = fright > 0 && !bug.recovered;
  // Scared bugs move every other tick; normal bugs rest every 4th tick until level 3
  if (scared ? state.tick % 2 === 0 : state.level < 3 && state.tick % 4 === 0) return bug;

  const open = Object.keys(DIRS).filter((d) => d !== OPPOSITE[bug.dir] && !isWall(bug.x + DIRS[d].x, bug.y + DIRS[d].y));
  const choices = open.length ? open : [OPPOSITE[bug.dir]];

  let dir;
  if (scared || r1 < 0.25) {
    dir = choices[Math.floor(r2 * choices.length)]; // wander
  } else {
    // Bug 2 aims a few tiles ahead of the cat; the others chase the cat directly
    const ahead = DIRS[player.dir];
    const target = index === 1 ? { x: player.x + ahead.x * 4, y: player.y + ahead.y * 4 } : player;
    dir = choices.reduce((bestDir, d) => {
      const next = { x: bug.x + DIRS[d].x, y: bug.y + DIRS[d].y };
      const bestNext = { x: bug.x + DIRS[bestDir].x, y: bug.y + DIRS[bestDir].y };
      return distance(next, target) < distance(bestNext, target) ? d : bestDir;
    });
  }
  return { ...bug, dir, x: wrapX(bug.x + DIRS[dir].x), y: bug.y + DIRS[dir].y };
};

const tick = (state, rand) => {
  let s = { ...state, tick: state.tick + 1, roundTick: state.roundTick + 1 };
  if (s.pause > 0) return { ...s, pause: s.pause - 1 };
  const sounds = [];

  // 1. Move the cat: turn if the wanted direction is open, then step forward
  const prev = s.player;
  let { x, y, dir } = prev;
  const { want } = prev;
  if (!isWall(x + DIRS[want].x, y + DIRS[want].y)) dir = want;
  if (!isWall(x + DIRS[dir].x, y + DIRS[dir].y)) {
    x = wrapX(x + DIRS[dir].x);
    y += DIRS[dir].y;
  }
  const player = { x, y, dir, want };

  // 2. Eat a pellet
  let { pellets, left, score, combo, bugs } = s;
  let fright = Math.max(0, s.fright - 1);
  const pellet = pellets[y][x];
  if (pellet) {
    pellets = pellets.map((row, ry) => (ry === y ? row.map((c, rx) => (rx === x ? 0 : c)) : row));
    left -= 1;
    score += pellet === 2 ? 50 : 10;
    if (pellet === 2) {
      fright = FRIGHT_TICKS;
      combo = 0;
      bugs = bugs.map((b) => ({ ...b, recovered: false }));
      sounds.push('power');
    } else {
      sounds.push('chomp');
    }
  }

  // 3. Move the bugs
  const oldBugs = bugs;
  bugs = bugs.map((bug, i) => moveBug(bug, i, player, fright, s, rand[i], rand[i + 3]));

  // 4. Did the cat touch a bug? (also catches the case where they walk through each other)
  let caught = false;
  bugs = bugs.map((bug, i) => {
    const touching =
      bug.released &&
      ((bug.x === player.x && bug.y === player.y) ||
        (bug.x === prev.x && bug.y === prev.y && oldBugs[i].x === player.x && oldBugs[i].y === player.y));
    if (!touching) return bug;
    if (fright > 0 && !bug.recovered) {
      combo += 1;
      score += 200 * 2 ** (combo - 1); // 200, 400, 800
      sounds.push('eat');
      return { ...bug, ...HOUSE[i], released: false, releaseAt: s.roundTick + 25, recovered: true };
    }
    caught = true;
    return bug;
  });

  s = { ...s, player, pellets, left, score, combo, bugs, fright };

  if (caught) {
    const lives = s.lives - 1;
    if (lives === 0) {
      return { ...s, lives, status: 'over', best: Math.max(s.best, score), sfx: { id: s.tick, names: ['over'] } };
    }
    return { ...resetPositions({ ...s, lives }), sfx: { id: s.tick, names: ['death'] } };
  }

  // 5. Maze cleared: next level, faster bugs
  if (left === 0) {
    const fresh = makePellets();
    return {
      ...resetPositions({ ...s, level: s.level + 1, pellets: fresh, left: countPellets(fresh) }),
      sfx: { id: s.tick, names: ['clear'] },
    };
  }

  return sounds.length ? { ...s, sfx: { id: s.tick, names: sounds } } : s;
};

const gameReducer = (state, action) => {
  switch (action.type) {
    case 'START':
      // negative ids for start sounds so they never match a tick number
      return { ...initialState, best: state.best, status: 'playing', sfx: { id: Math.min(0, state.sfx.id) - 1, names: ['start'] } };
    case 'PAUSE':
      if (state.status === 'playing') return { ...state, status: 'paused' };
      if (state.status === 'paused') return { ...state, status: 'playing' };
      return state;
    case 'TURN':
      return state.status === 'playing' ? { ...state, player: { ...state.player, want: action.dir } } : state;
    case 'TICK':
      return state.status === 'playing' ? tick(state, action.rand) : state;
    default:
      return state;
  }
};

// Pixel sprites: [x, y, width, height, color] on a small grid, scaled up when drawn
const CAT = [
  [3, 0, 1, 1, '#39ff14'], [10, 0, 1, 1, '#39ff14'], [4, 1, 1, 1, '#1fa80a'], [9, 1, 1, 1, '#1fa80a'],
  [3, 2, 1, 2, '#39ff14'], [4, 3, 1, 1, '#39ff14'], [10, 2, 1, 2, '#39ff14'], [9, 3, 1, 1, '#39ff14'],
  [3, 4, 8, 4, '#39ff14'], [4, 8, 6, 3, '#39ff14'], [4, 11, 2, 1, '#39ff14'], [8, 11, 2, 1, '#39ff14'],
  [4, 5, 2, 2, '#000000'], [8, 5, 2, 2, '#000000'], [4, 5, 1, 1, '#eaffea'], [8, 5, 1, 1, '#eaffea'],
  [6, 7, 2, 1, '#000000'], [5, 9, 4, 1, '#1fa80a'],
];
const BUG = ['.X...X.', '..X.X..', '.XXXXX.', 'XXWXWXX', '.XXXXX.', 'X.XXX.X', '.X...X.'];

const drawCat = (ctx, px, py, flip) => {
  const scale = 2; // 14 x 13 sprite → 28 x 26 pixels
  CAT.forEach(([x, y, w, h, color]) => {
    ctx.fillStyle = color;
    const sx = flip ? 14 - x - w : x;
    ctx.fillRect(px + sx * scale, py + 1 + y * scale, w * scale, h * scale);
  });
};

const drawBug = (ctx, px, py, color) => {
  const scale = 4; // 7 x 7 sprite → 28 x 28 pixels
  BUG.forEach((row, y) =>
    [...row].forEach((c, x) => {
      if (c === '.') return;
      ctx.fillStyle = c === 'W' ? '#ffffff' : color;
      ctx.fillRect(px + x * scale, py + y * scale, scale, scale);
    })
  );
};

const drawGame = (ctx, game) => {
  const { pellets, player, bugs, fright, tick: t } = game;
  ctx.fillStyle = '#050805';
  ctx.fillRect(0, 0, COLS * CELL, ROWS * CELL);

  // Walls: dark fill with neon edges next to the paths
  MAP.forEach((row, y) =>
    [...row].forEach((c, x) => {
      const px = x * CELL;
      const py = y * CELL;
      if (c === '-') {
        ctx.fillStyle = '#F2A900';
        ctx.fillRect(px, py + CELL / 2 - 2, CELL, 4);
        return;
      }
      if (c !== '#') return;
      ctx.fillStyle = '#0a240a';
      ctx.fillRect(px, py, CELL, CELL);
      ctx.fillStyle = '#39ff14';
      if (!isWall(x, y - 1)) ctx.fillRect(px, py, CELL, 3);
      if (!isWall(x, y + 1)) ctx.fillRect(px, py + CELL - 3, CELL, 3);
      if (x > 0 && !isWall(x - 1, y)) ctx.fillRect(px, py, 3, CELL);
      if (x < COLS - 1 && !isWall(x + 1, y)) ctx.fillRect(px + CELL - 3, py, 3, CELL);
    })
  );

  // Pellets (power pellets blink)
  pellets.forEach((row, y) =>
    row.forEach((p, x) => {
      if (p === 1) {
        ctx.fillStyle = '#b8ffb0';
        ctx.fillRect(x * CELL + 12, y * CELL + 12, 4, 4);
      } else if (p === 2 && t % 10 < 6) {
        ctx.fillStyle = '#F2A900';
        ctx.fillRect(x * CELL + 7, y * CELL + 7, 14, 14);
      }
    })
  );

  drawCat(ctx, player.x * CELL, player.y * CELL, player.dir === 'left');

  bugs.forEach((bug) => {
    let color = bug.color;
    if (fright > 0 && !bug.recovered) {
      color = fright < 15 && t % 4 < 2 ? '#ffffff' : '#3b5bff'; // flashes white when about to recover
    }
    drawBug(ctx, bug.x * CELL, bug.y * CELL, color);
  });
};

const KEYS = {
  ArrowUp: 'up', ArrowDown: 'down', ArrowLeft: 'left', ArrowRight: 'right',
  w: 'up', s: 'down', a: 'left', d: 'right', W: 'up', S: 'down', A: 'left', D: 'right',
};

const CatChase = () => {
  const [game, dispatch] = useReducer(gameReducer, initialState);
  const [muted, setMuted] = useState(true);
  const canvasRef = useRef(null);
  const touchStart = useRef(null);
  const lastSfx = useRef(null);
  const play = useSound(muted);
  const { score, lives, level, best, status, sfx } = game;

  const turn = useCallback((dir) => dispatch({ type: 'TURN', dir }), []);
  const start = useCallback(() => dispatch({ type: 'START' }), []);

  // Game loop: a little faster each level
  useEffect(() => {
    if (status !== 'playing') return undefined;
    const speed = Math.max(90, 150 - (level - 1) * 12);
    const timer = setInterval(() => {
      dispatch({ type: 'TICK', rand: Array.from({ length: 6 }, () => Math.random()) });
    }, speed);
    return () => clearInterval(timer);
  }, [status, level]);

  // Keyboard: arrow keys or WASD to steer, P to pause
  useEffect(() => {
    const onKey = (e) => {
      if (status === 'idle' || status === 'over') return;
      if (e.key === 'p' || e.key === 'P') {
        dispatch({ type: 'PAUSE' });
        return;
      }
      if (KEYS[e.key]) {
        e.preventDefault(); // stop the arrow keys from scrolling the page
        turn(KEYS[e.key]);
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [status, turn]);

  // Play the sounds the reducer asked for (only once per event)
  useEffect(() => {
    if (lastSfx.current === sfx.id) return;
    lastSfx.current = sfx.id;
    sfx.names.forEach((name) => play(name));
  }, [sfx, play]);

  // Redraw the maze whenever the game changes
  useEffect(() => {
    drawGame(canvasRef.current.getContext('2d'), game);
  }, [game]);

  // Swipe to steer on phones
  const onTouchStart = (e) => {
    const t = e.touches[0];
    touchStart.current = { x: t.clientX, y: t.clientY };
  };
  const onTouchEnd = (e) => {
    if (!touchStart.current) return;
    const t = e.changedTouches[0];
    const dx = t.clientX - touchStart.current.x;
    const dy = t.clientY - touchStart.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) > 20) {
      turn(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? 'right' : 'left') : dy > 0 ? 'down' : 'up');
    }
    touchStart.current = null;
  };

  const overlayText = { idle: 'Cat Chase', paused: 'Paused', over: 'Game over' }[status];

  return (
    <div className="block-drop cat-chase">
      <div className="block-drop-board">
        <canvas
          ref={canvasRef}
          width={COLS * CELL}
          height={ROWS * CELL}
          role="img"
          aria-label="Cat Chase maze"
          onTouchStart={onTouchStart}
          onTouchEnd={onTouchEnd}
        />
        {overlayText && (
          <div className="block-drop-overlay">
            <p className="block-drop-overlay-title">{overlayText}</p>
            {status === 'idle' && <p>Eat every pellet. Dodge the bugs!</p>}
            {status === 'over' && <p>Score: {score}</p>}
            {status === 'paused' ? (
              <button type="button" className="btn btn-primary" onClick={() => dispatch({ type: 'PAUSE' })}>
                Resume
              </button>
            ) : (
              <button type="button" className="btn btn-primary" onClick={start}>
                {status === 'over' ? 'Play again' : 'Start'}
              </button>
            )}
          </div>
        )}
      </div>

      <div className="block-drop-side">
        {[
          ['Score', score],
          ['Lives', '♥'.repeat(lives) || '0'],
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
          onClick={() => dispatch({ type: 'PAUSE' })}
          disabled={status === 'idle' || status === 'over'}
        >
          {status === 'paused' ? 'Resume' : 'Pause'}
        </button>
        <button type="button" className="btn btn-outline" onClick={() => setMuted((m) => !m)}>
          {muted ? 'Sound: off' : 'Sound: on'}
        </button>
      </div>

      {/* On-screen arrows for phones (you can also swipe on the maze) */}
      <div className="block-drop-pad" aria-label="Game controls">
        <button type="button" onClick={() => turn('left')} aria-label="Left">◀</button>
        <button type="button" onClick={() => turn('up')} aria-label="Up">▲</button>
        <button type="button" onClick={() => turn('down')} aria-label="Down">▼</button>
        <button type="button" onClick={() => turn('right')} aria-label="Right">▶</button>
      </div>
    </div>
  );
};

export default CatChase;
