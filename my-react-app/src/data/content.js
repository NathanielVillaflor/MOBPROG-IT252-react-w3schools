// All personal content lives here — edit this file to personalize the site.
// Checklist: Modules (named exports)

export const profile = {
  name: 'Nathaniel Villaflor',
  role: 'IT Student · Asia Pacific College',
  tagline: "Hi! I'm an IT student at APC. I like playing and making games.",
  // Each string in this list shows as its own paragraph
  about: [
    'I Like to play games, such as Genshin Impact, Mobile Legends:Bang Bang, Roblox Etc.',
    'I Also like developing games and also made a system.',
  ],
  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git & GitHub', 'Figma'], // TODO
  email: 'njvillaflor@student.apc.edu.ph', // TODO
  github: 'https://github.com/NathanielVillaflor', // TODO
  linkedin: 'https://www.linkedin.com/in/nathaniel-villaflor-63709524b/', // TODO
};

export const projects = [
  // TODO: replace with your real projects
  { id: 1, title: 'Personal Profile Website', course: 'MOBPROG', category: 'web', year: 2026, featured: true,
    stars: 3,
    description: 'This site — a React portfolio with routing, a gallery and a guestbook.' },
  { id: 2, title: 'SWOSCAGCD', course: 'PBL', category: 'All Around System (Web/Mobile)', year: 2026, featured: false,
    stars: 2,
    description: 'Smart Web Ordering System with Chatbot Assistance and Generative Cake Design. Ordering system with an AI chatbot and AI generated cake designs.' },
  { id: 3, title: 'Food Warmer Locker', course: 'Entrepreneurship', category: 'business', year: 2026, featured: false,
    stars: 2,
    description: 'Business proposal for a heated pick-up locker for food orders.' },
  { id: 4, title: 'bWAPP Pentest Report', course: 'Web Security', category: 'security', year: 2026, featured: true,
    stars: 1,
    description: 'Group vulnerability assessment of an intentionally vulnerable web app.' },
];

export const categories = ['all', 'web', 'security', 'business'];

export const photos = [
  // Each photo: caption = title, description = the line under it, alt = what it shows (for screen readers)
  {
    id: 1, src: 'images/spoliarium.jpg', tag: 'museum', caption: 'The Spoliarium',
    description: "Juan Luna's huge 1884 masterpiece of fallen gladiators, seen up close.",
    alt: 'The Spoliarium painting: fallen gladiators being dragged across a stone floor',
  },
  {
    id: 2, src: 'images/rizal-imitacion.jpg', tag: 'museum', caption: "Rizal's Last Gift",
    description: "Rizal's copy of Imitación de Cristo, signed for Josephine Bracken in 1896, beside a small sculpture.",
    alt: 'Museum case with a small sculpture and a book titled Imitación de Cristo with a handwritten dedication',
  },
  {
    id: 3, src: 'images/rizal-de-la-rosa.jpg', tag: 'museum', caption: 'Rizal by de la Rosa',
    description: 'Fabián de la Rosa’s portrait of Dr. José Rizal, oil on canvas, around 1923.',
    alt: 'Oil portrait of José Rizal in a brown suit inside a gold frame',
  },
  {
    id: 4, src: 'images/rizal-amorsolo.jpg', tag: 'museum', caption: 'Rizal by Amorsolo',
    description: 'Fernando Amorsolo’s 1968 portrait of Rizal, with his execution at Bagumbayan behind him.',
    alt: 'Painting of Rizal seated in profile in a black suit, with a small execution scene behind him',
  },
  {
    id: 5, src: 'images/museum-staircase.jpg', tag: 'museum', caption: 'Looking Down',
    description: "The museum's marble staircase, spiralling down from the top floor.",
    alt: 'View down a stairwell with wooden railings, iron balusters and marble steps',
  },
  {
    id: 6, src: 'images/friends.jpg', tag: 'friends', caption: 'Game Night Squad',
    description: 'Mobile games and peace signs with my friends from the Student Builder Group.',
    alt: 'Five friends around a white table with their phones, posing for the camera',
  },
];

export const credits = [
  // Criterion #6 — credit EVERYTHING you used
  { name: 'React documentation', url: 'https://react.dev/', use: 'Hooks, Portals, Suspense, forwardRef' },
  { name: 'React Router', url: 'https://reactrouter.com/', use: 'Page navigation' },
  { name: 'Vite', url: 'https://vite.dev/', use: 'Build tool and dev server' },
  { name: 'W3Schools React Tutorial', url: 'https://www.w3schools.com/react/', use: 'ES6, forms, CSS styling lessons' },
  { name: 'Sass', url: 'https://sass-lang.com/', use: 'SCSS variables and nesting' },
  { name: 'MDN — IntersectionObserver', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API', use: 'Scroll reveal effect' },
  { name: 'Google Fonts', url: 'https://fonts.google.com/', use: 'Press Start 2P and VT323 pixel fonts' },
  { name: 'Block Drop game', url: '/arcade', use: 'My own falling-block puzzle game, built with React and canvas with AI help' },
  { name: 'Cat Chase game', url: '/arcade', use: 'My own maze-chase game starring my alien cat, built with React and canvas with AI help' },
  { name: 'MDN — Web Audio API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Web_Audio_API', use: 'Retro sound effects in Block Drop' },
  { name: 'MDN — Canvas API', url: 'https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API', use: 'Drawing the Block Drop board' },
  { name: 'Gallery photos', url: '/gallery', use: 'Taken by me. Artworks by Juan Luna, Fabián de la Rosa and Fernando Amorsolo' },
  { name: 'Alien cat pixel art', url: '/images/alien-cat.svg', use: 'My own mascot design, drawn with AI help' },
  { name: 'Claude (AI assistant)', url: 'https://claude.ai/', use: 'Code generation help — see AI links below' },
];

export const aiLinks = [
  // Criterion #12 — paste PUBLIC share links to your AI chats
  { label: 'AI chat 1 — Architecture & hooks', url: '#' },
  { label: 'AI chat 2 — Debugging & styling', url: '#' },
];
