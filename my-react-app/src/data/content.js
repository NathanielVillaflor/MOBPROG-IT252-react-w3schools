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
  // TODO: put your own photos in public/images and update src, alt and caption
  { id: 1, src: 'images/photo-1.svg', alt: 'Me at the APC campus', caption: 'Campus Day', tag: 'school' },
  { id: 2, src: 'images/photo-2.svg', alt: 'Our team at a hackathon', caption: 'Hackathon', tag: 'tech' },
  { id: 3, src: 'images/photo-3.svg', alt: 'Student organization event', caption: 'Org Event', tag: 'school' },
  { id: 4, src: 'images/photo-4.svg', alt: 'Team project presentation', caption: 'Team Project', tag: 'tech' },
  { id: 5, src: 'images/photo-5.svg', alt: 'My desk setup', caption: 'Workspace', tag: 'personal' },
  { id: 6, src: 'images/photo-6.svg', alt: 'Weekend trip with friends', caption: 'Weekend Trip', tag: 'personal' },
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
  { name: 'Alien cat pixel art', url: '/images/alien-cat.svg', use: 'My own mascot design, drawn with AI help' },
  { name: 'Claude (AI assistant)', url: 'https://claude.ai/', use: 'Code generation help — see AI links below' },
];

export const aiLinks = [
  // Criterion #12 — paste PUBLIC share links to your AI chats
  { label: 'AI chat 1 — Architecture & hooks', url: '#' },
  { label: 'AI chat 2 — Debugging & styling', url: '#' },
];
