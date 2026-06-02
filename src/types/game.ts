// ===== CARD SYSTEM =====

export type CardRarity = 'Common' | 'Rare' | 'Epic' | 'Legendary' | 'Mythic';
export type CardClass = 'Warrior' | 'Mage' | 'Assassin' | 'Tank' | 'Support' | 'Dragon' | 'Demon' | 'Guardian' | 'Beast' | 'Celestial';
export type CardFaction = 'Fire' | 'Water' | 'Earth' | 'Wind' | 'Light' | 'Dark' | 'Neutral';

export type SkillType = 
  | 'burn' | 'freeze' | 'poison' | 'heal' | 'shield' | 'taunt' 
  | 'stealth' | 'quick_strike' | 'fear' | 'regenerate' | 'draw' 
  | 'buff_atk' | 'buff_def' | 'debuff_atk' | 'debuff_def' | 'aoe'
  | 'pierce' | 'lifesteal' | 'curse' | 'none';

export interface CardSkill {
  type: SkillType;
  value: number;
  description: string;
  trigger: 'on_summon' | 'on_attack' | 'on_hit' | 'on_death' | 'on_turn_start' | 'on_turn_end' | 'passive';
}

export interface GameCard {
  id: string;
  name: string;
  image: string;
  rarity: CardRarity;
  faction: CardFaction;
  class: CardClass;
  attack: number;
  defense: number;
  hp: number;
  maxHp: number;
  manaCost: number;
  description: string;
  skill: CardSkill;
  level: number;
}

export interface CardInDeck extends GameCard {
  instanceId: string;
}

// ===== BATTLE SYSTEM =====

export type BattlePhase = 'draw' | 'main' | 'combat' | 'end' | 'victory' | 'defeat';

export type StatusEffectType = 'burn' | 'freeze' | 'poison' | 'stun' | 'silence' | 'curse' | 'shield' | 'buff_atk' | 'buff_def' | 'regenerate';

export interface StatusEffect {
  type: StatusEffectType;
  value: number;
  duration: number;
}

export interface BoardUnit {
  instanceId: string;
  card: GameCard;
  row: number;
  col: number;
  owner: 'player' | 'enemy';
  currentHp: number;
  currentAtk: number;
  currentDef: number;
  statusEffects: StatusEffect[];
  hasAttacked: boolean;
  isStunned: boolean;
}

export interface HeroState {
  hp: number;
  maxHp: number;
  name: string;
  avatar: string;
}

export interface BattleState {
  phase: BattlePhase;
  turn: number;
  playerHero: HeroState;
  enemyHero: HeroState;
  board: (BoardUnit | null)[][];
  playerHand: GameCard[];
  playerDeck: GameCard[];
  enemyDeck: GameCard[];
  playerEnergy: number;
  playerMaxEnergy: number;
  enemyEnergy: number;
  enemyMaxEnergy: number;
  selectedCard: GameCard | null;
  combatLog: string[];
  isPlayerTurn: boolean;
  difficulty: AIDifficulty;
}

// ===== AI =====

export type AIDifficulty = 'Easy' | 'Normal' | 'Hard' | 'Nightmare';

// ===== AUTH =====

export interface UserProfile {
  id: string;
  username: string;
  email: string;
  avatar: string;
  level: number;
  xp: number;
  gold: number;
  gems: number;
  rank: PlayerRank;
  wins: number;
  losses: number;
  draws: number;
  isGuest: boolean;
  createdAt: string;
}

export type PlayerRank = 
  | 'Bronze' | 'Silver' | 'Gold' | 'Platinum' 
  | 'Diamond' | 'Master' | 'Legend';

// ===== DECK =====

export interface Deck {
  id: string;
  name: string;
  cards: GameCard[];
  hero: string;
  createdAt: string;
  updatedAt: string;
}

// ===== SHOP =====

export interface ShopPack {
  id: string;
  name: string;
  description: string;
  price: number;
  currency: 'gold' | 'gems';
  guaranteedRarity: CardRarity;
  cardCount: number;
  image: string;
}

// ===== ACHIEVEMENTS =====

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  requirement: number;
  current: number;
  completed: boolean;
  reward: { gold: number; gems: number };
  category: 'battle' | 'collection' | 'progress';
}

// ===== QUESTS =====

export interface Quest {
  id: string;
  name: string;
  description: string;
  type: 'daily' | 'weekly';
  requirement: number;
  current: number;
  completed: boolean;
  reward: { gold: number; gems: number; xp: number };
  category: 'wins' | 'plays' | 'damage' | 'rank' | 'packs' | 'matches';
}

// ===== LEADERBOARD =====

export interface LeaderboardEntry {
  rank: number;
  username: string;
  avatar: string;
  rankTier: PlayerRank;
  wins: number;
  winRate: number;
  elo: number;
}

// ===== SETTINGS =====

export interface GameSettings {
  soundEnabled: boolean;
  musicEnabled: boolean;
  soundVolume: number;
  musicVolume: number;
  animationSpeed: 'slow' | 'normal' | 'fast';
  showCombatLog: boolean;
  autoEndTurn: boolean;
}

// ===== GAME SCREENS =====

export type GameScreen = 
  | 'loading' | 'auth' | 'main_menu' | 'play_menu' 
  | 'campaign' | 'battle' | 'deck_builder' | 'collection'
  | 'shop' | 'leaderboard' | 'profile' | 'settings'
  | 'how_to_play' | 'achievements' | 'admin';
