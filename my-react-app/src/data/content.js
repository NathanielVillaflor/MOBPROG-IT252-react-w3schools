// All personal content lives here — edit this file to personalize the site.
// Checklist: Modules (named exports)

export const profile = {
  name: 'Nathaniel Villaflor',
  role: 'IT Student · Asia Pacific College',
  tagline: 'I build web and mobile apps that are simple to use.', // TODO: write your own
  about:
    'TODO: Write 2–3 sentences about yourself: your program, what you like building, and what you want to do after college.',
  skills: ['HTML', 'CSS', 'JavaScript', 'React', 'Git & GitHub', 'Figma'], // TODO
  email: 'your.email@student.apc.edu.ph', // TODO
  github: 'https://github.com/your-username', // TODO
  linkedin: 'https://www.linkedin.com/in/your-profile', // TODO
};

export const projects = [
  // TODO: replace with your real projects
  { id: 1, title: 'Personal Profile Website', course: 'MOBPROG', category: 'web', year: 2026, featured: true,
    description: 'This site — a React portfolio with routing, a gallery and a guestbook.' },
  { id: 2, title: 'Smart Cake Ordering System', course: 'Systems Analysis', category: 'web', year: 2026, featured: false,
    description: 'Ordering system with chatbot help and generated cake designs.' },
  { id: 3, title: 'Food Warmer Locker', course: 'Entrepreneurship', category: 'business', year: 2026, featured: false,
    description: 'Business proposal for a heated pick-up locker for food orders.' },
  { id: 4, title: 'bWAPP Pentest Report', course: 'Web Security', category: 'security', year: 2026, featured: true,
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
  { name: 'Google Fonts', url: 'https://fonts.google.com/', use: 'Typefaces (if you add any)' },
  { name: 'Claude (AI assistant)', url: 'https://claude.ai/', use: 'Code generation help — see AI links below' },
];

export const aiLinks = [
  // Criterion #12 — paste PUBLIC share links to your AI chats
  { label: 'AI chat 1 — Architecture & hooks', url: '#' },
  { label: 'AI chat 2 — Debugging & styling', url: '#' },
];
