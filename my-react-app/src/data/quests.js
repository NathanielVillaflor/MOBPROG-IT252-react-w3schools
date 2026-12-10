// Quests the guide walks visitors through. Each one gives XP the FIRST time it is done.
// 100 XP per level: LV 2 at 100 XP, LV 3 (max) at 200 XP, which unlocks the Arcade.
export const XP_PER_LEVEL = 100;
export const MAX_LEVEL = 3;

export const quests = [
  { id: 'visit-projects', xp: 25, to: '/projects', title: 'Open the Levels page', hint: 'See the projects I have cleared.' },
  { id: 'filter-projects', xp: 25, to: '/projects', title: 'Filter or search the levels', hint: 'Tap a category button or type in the search box.' },
  { id: 'visit-gallery', xp: 25, to: '/gallery', title: 'Visit the Gallery', hint: 'Photos from school and life.' },
  { id: 'open-photo', xp: 25, to: '/gallery', title: 'Open a photo', hint: 'Tap any photo to see it bigger.' },
  { id: 'toggle-theme', xp: 25, to: null, title: 'Switch between day and night', hint: 'Use the Light / Dark button at the top.' },
  { id: 'visit-credits', xp: 25, to: '/credits', title: 'Read the Credits', hint: 'Every resource I used is listed there.' },
  { id: 'sign-guestbook', xp: 50, to: '/guestbook', title: 'Sign the guestbook', hint: 'Fill in the form and press Sign guestbook.' },
];

// The 3 levels shown on Home. LV 1's quests add up to 100 XP and LV 2's to another 100,
// so finishing a level's quests is exactly what levels the visitor up.
export const levels = [
  { level: 1, name: 'Explorer', questIds: ['visit-projects', 'filter-projects', 'visit-gallery', 'open-photo'] },
  { level: 2, name: 'Night Owl', questIds: ['toggle-theme', 'visit-credits', 'sign-guestbook'] },
  { level: 3, name: 'Arcade', questIds: [], isArcade: true },
];

// Which pages count as a quest just by visiting them
export const visitQuests = {
  '/projects': 'visit-projects',
  '/gallery': 'visit-gallery',
  '/credits': 'visit-credits',
};

export const levelFromXp = (xp) => Math.min(MAX_LEVEL, 1 + Math.floor(xp / XP_PER_LEVEL));
