import type { Achievement } from '@/types/game';

export const DEFAULT_ACHIEVEMENTS: Achievement[] = [
  // Battle Achievements
  { id: 'a001', name: 'First Blood', description: 'Win your first battle', icon: 'sword', requirement: 1, current: 0, completed: false, reward: { gold: 100, gems: 10 }, category: 'battle' },
  { id: 'a002', name: 'Novice Warrior', description: 'Win 10 battles', icon: 'shield', requirement: 10, current: 0, completed: false, reward: { gold: 500, gems: 50 }, category: 'battle' },
  { id: 'a003', name: 'Seasoned Fighter', description: 'Win 50 battles', icon: 'crown', requirement: 50, current: 0, completed: false, reward: { gold: 2000, gems: 200 }, category: 'battle' },
  { id: 'a004', name: 'Battle Master', description: 'Win 100 battles', icon: 'star', requirement: 100, current: 0, completed: false, reward: { gold: 5000, gems: 500 }, category: 'battle' },
  { id: 'a005', name: 'Legendary Warrior', description: 'Win 500 battles', icon: 'trophy', requirement: 500, current: 0, completed: false, reward: { gold: 20000, gems: 2000 }, category: 'battle' },
  { id: 'a006', name: 'Perfect Victory', description: 'Win with full HP', icon: 'heart', requirement: 1, current: 0, completed: false, reward: { gold: 300, gems: 30 }, category: 'battle' },
  { id: 'a007', name: 'Comeback King', description: 'Win with 5 HP or less', icon: 'zap', requirement: 1, current: 0, completed: false, reward: { gold: 300, gems: 30 }, category: 'battle' },
  { id: 'a008', name: 'Speedster', description: 'Win in under 5 turns', icon: 'clock', requirement: 1, current: 0, completed: false, reward: { gold: 500, gems: 50 }, category: 'battle' },
  { id: 'a009', name: 'Dragon Slayer', description: 'Defeat 10 Dragon cards', icon: 'flame', requirement: 10, current: 0, completed: false, reward: { gold: 1000, gems: 100 }, category: 'battle' },
  { id: 'a010', name: 'Demon Hunter', description: 'Defeat 20 Demon cards', icon: 'skull', requirement: 20, current: 0, completed: false, reward: { gold: 1000, gems: 100 }, category: 'battle' },
  
  // Collection Achievements
  { id: 'a011', name: 'Card Collector', description: 'Collect 10 unique cards', icon: 'book', requirement: 10, current: 0, completed: false, reward: { gold: 200, gems: 20 }, category: 'collection' },
  { id: 'a012', name: 'Deck Builder', description: 'Collect 30 unique cards', icon: 'layers', requirement: 30, current: 0, completed: false, reward: { gold: 500, gems: 50 }, category: 'collection' },
  { id: 'a013', name: 'Card Hoarder', description: 'Collect 60 unique cards', icon: 'archive', requirement: 60, current: 0, completed: false, reward: { gold: 1500, gems: 150 }, category: 'collection' },
  { id: 'a014', name: 'Complete Collection', description: 'Collect all 100 cards', icon: 'grid', requirement: 100, current: 0, completed: false, reward: { gold: 10000, gems: 1000 }, category: 'collection' },
  { id: 'a015', name: 'Rare Finder', description: 'Collect 10 Rare cards', icon: 'gem', requirement: 10, current: 0, completed: false, reward: { gold: 300, gems: 30 }, category: 'collection' },
  { id: 'a016', name: 'Epic Hoarder', description: 'Collect 5 Epic cards', icon: 'crown', requirement: 5, current: 0, completed: false, reward: { gold: 500, gems: 50 }, category: 'collection' },
  { id: 'a017', name: 'Legendary Collector', description: 'Collect 3 Legendary cards', icon: 'star', requirement: 3, current: 0, completed: false, reward: { gold: 1000, gems: 100 }, category: 'collection' },
  { id: 'a018', name: 'Mythic Hunter', description: 'Collect a Mythic card', icon: 'sparkles', requirement: 1, current: 0, completed: false, reward: { gold: 5000, gems: 500 }, category: 'collection' },
  
  // Progress Achievements
  { id: 'a019', name: 'First Steps', description: 'Reach Level 5', icon: 'arrow-up', requirement: 5, current: 0, completed: false, reward: { gold: 200, gems: 20 }, category: 'progress' },
  { id: 'a020', name: 'Rising Star', description: 'Reach Level 20', icon: 'trending-up', requirement: 20, current: 0, completed: false, reward: { gold: 1000, gems: 100 }, category: 'progress' },
  { id: 'a021', name: 'Veteran', description: 'Reach Level 50', icon: 'award', requirement: 50, current: 0, completed: false, reward: { gold: 3000, gems: 300 }, category: 'progress' },
  { id: 'a022', name: 'Grandmaster', description: 'Reach Level 100', icon: 'crown', requirement: 100, current: 0, completed: false, reward: { gold: 10000, gems: 1000 }, category: 'progress' },
  { id: 'a023', name: 'Bronze Climber', description: 'Reach Bronze rank', icon: 'medal', requirement: 1, current: 0, completed: false, reward: { gold: 100, gems: 10 }, category: 'progress' },
  { id: 'a024', name: 'Silver Surfer', description: 'Reach Silver rank', icon: 'medal', requirement: 1, current: 0, completed: false, reward: { gold: 300, gems: 30 }, category: 'progress' },
  { id: 'a025', name: 'Golden Hero', description: 'Reach Gold rank', icon: 'medal', requirement: 1, current: 0, completed: false, reward: { gold: 500, gems: 50 }, category: 'progress' },
  { id: 'a026', name: 'Diamond Master', description: 'Reach Diamond rank', icon: 'diamond', requirement: 1, current: 0, completed: false, reward: { gold: 2000, gems: 200 }, category: 'progress' },
  { id: 'a027', name: 'True Legend', description: 'Reach Legend rank', icon: 'trophy', requirement: 1, current: 0, completed: false, reward: { gold: 10000, gems: 1000 }, category: 'progress' },
  { id: 'a028', name: 'Pack Opener', description: 'Open 10 card packs', icon: 'package', requirement: 10, current: 0, completed: false, reward: { gold: 500, gems: 50 }, category: 'collection' },
  { id: 'a029', name: 'Deck Master', description: 'Create 5 custom decks', icon: 'layout', requirement: 5, current: 0, completed: false, reward: { gold: 300, gems: 30 }, category: 'collection' },
  { id: 'a030', name: 'Campaign Hero', description: 'Complete all campaign levels', icon: 'flag', requirement: 10, current: 0, completed: false, reward: { gold: 2000, gems: 200 }, category: 'progress' },
];
