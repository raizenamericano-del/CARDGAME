import type { Quest } from '@/types/game';

export const DEFAULT_DAILY_QUESTS: Quest[] = [
  { id: 'dq001', name: 'Victory Rush', description: 'Win 3 battles', type: 'daily', requirement: 3, current: 0, completed: false, reward: { gold: 200, gems: 20, xp: 100 }, category: 'wins' },
  { id: 'dq002', name: 'Card Master', description: 'Play 20 cards', type: 'daily', requirement: 20, current: 0, completed: false, reward: { gold: 150, gems: 15, xp: 80 }, category: 'plays' },
  { id: 'dq003', name: 'Damage Dealer', description: 'Deal 100 damage', type: 'daily', requirement: 100, current: 0, completed: false, reward: { gold: 200, gems: 20, xp: 100 }, category: 'damage' },
  { id: 'dq004', name: 'Battle Hardened', description: 'Complete 5 matches', type: 'daily', requirement: 5, current: 0, completed: false, reward: { gold: 150, gems: 15, xp: 80 }, category: 'matches' },
  { id: 'dq005', name: 'Pack Opening', description: 'Open 2 card packs', type: 'daily', requirement: 2, current: 0, completed: false, reward: { gold: 100, gems: 30, xp: 50 }, category: 'packs' },
];

export const DEFAULT_WEEKLY_QUESTS: Quest[] = [
  { id: 'wq001', name: 'Rank Climber', description: 'Win 10 ranked matches', type: 'weekly', requirement: 10, current: 0, completed: false, reward: { gold: 1000, gems: 100, xp: 500 }, category: 'wins' },
  { id: 'wq002', name: 'Card Collector', description: 'Open 10 card packs', type: 'weekly', requirement: 10, current: 0, completed: false, reward: { gold: 800, gems: 80, xp: 400 }, category: 'packs' },
  { id: 'wq003', name: 'Battle Champion', description: 'Complete 20 matches', type: 'weekly', requirement: 20, current: 0, completed: false, reward: { gold: 1000, gems: 100, xp: 500 }, category: 'matches' },
  { id: 'wq004', name: 'Damage Destroyer', description: 'Deal 500 damage', type: 'weekly', requirement: 500, current: 0, completed: false, reward: { gold: 1200, gems: 120, xp: 600 }, category: 'damage' },
  { id: 'wq005', name: 'Reach New Heights', description: 'Achieve Gold rank', type: 'weekly', requirement: 1, current: 0, completed: false, reward: { gold: 2000, gems: 200, xp: 1000 }, category: 'rank' },
];
