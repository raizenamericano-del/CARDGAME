import { create } from 'zustand';
import type { GameScreen, BattleState, GameCard, AIDifficulty, BoardUnit, StatusEffect, GameSettings } from '@/types/game';
import { ALL_CARDS, STARTER_DECK } from '@/data/cards';

interface GameState {
  currentScreen: GameScreen;
  previousScreen: GameScreen;
  battleState: BattleState | null;
  settings: GameSettings;
  selectedDeck: GameCard[];
  aiDifficulty: AIDifficulty;
  isPaused: boolean;
  
  setScreen: (screen: GameScreen) => void;
  goBack: () => void;
  startBattle: (difficulty: AIDifficulty, playerDeck: GameCard[]) => void;
  endBattle: () => void;
  togglePause: () => void;
  updateSettings: (settings: Partial<GameSettings>) => void;
  setAIDifficulty: (diff: AIDifficulty) => void;
}

const createInitialBattleState = (difficulty: AIDifficulty, playerDeck: GameCard[]): BattleState => {
  const shuffled = [...playerDeck].sort(() => Math.random() - 0.5);
  const hand = shuffled.slice(0, 3);
  const deck = shuffled.slice(3);
  
  // Create enemy deck based on difficulty
  let enemyDeckCards: GameCard[] = [];
  const enemySize = Math.min(30, playerDeck.length);
  
  if (difficulty === 'Easy') {
    enemyDeckCards = ALL_CARDS.filter(c => c.manaCost <= 3).slice(0, enemySize);
  } else if (difficulty === 'Normal') {
    enemyDeckCards = ALL_CARDS.filter(c => c.rarity !== 'Legendary' && c.rarity !== 'Mythic').slice(0, enemySize);
  } else if (difficulty === 'Hard') {
    enemyDeckCards = ALL_CARDS.filter(c => c.manaCost >= 2 && c.manaCost <= 6).slice(0, enemySize);
  } else {
    enemyDeckCards = ALL_CARDS.filter(c => c.rarity === 'Epic' || c.rarity === 'Legendary').slice(0, enemySize);
  }
  
  const shuffledEnemy = [...enemyDeckCards].sort(() => Math.random() - 0.5);
  
  return {
    phase: 'draw',
    turn: 1,
    playerHero: { hp: 30, maxHp: 30, name: 'Player', avatar: '' },
    enemyHero: { 
      hp: difficulty === 'Nightmare' ? 40 : 30, 
      maxHp: difficulty === 'Nightmare' ? 40 : 30, 
      name: difficulty === 'Nightmare' ? 'Dark Lord' : 'Enemy Hero', 
      avatar: '' 
    },
    board: Array(5).fill(null).map(() => Array(5).fill(null)),
    playerHand: hand,
    playerDeck: deck,
    enemyDeck: shuffledEnemy,
    playerEnergy: 1,
    playerMaxEnergy: 1,
    enemyEnergy: 1,
    enemyMaxEnergy: 1,
    selectedCard: null,
    combatLog: ['Battle begins!'],
    isPlayerTurn: true,
    difficulty,
  };
};

const DEFAULT_SETTINGS: GameSettings = {
  soundEnabled: true,
  musicEnabled: true,
  soundVolume: 0.7,
  musicVolume: 0.5,
  animationSpeed: 'normal',
  showCombatLog: true,
  autoEndTurn: false,
};

export const useGameStore = create<GameState>((set, get) => ({
  currentScreen: 'main_menu',
  previousScreen: 'main_menu',
  battleState: null,
  settings: DEFAULT_SETTINGS,
  selectedDeck: STARTER_DECK,
  aiDifficulty: 'Normal',
  isPaused: false,

  setScreen: (screen) => {
    const { currentScreen } = get();
    set({ currentScreen: screen, previousScreen: currentScreen });
  },

  goBack: () => {
    const { previousScreen } = get();
    set({ currentScreen: previousScreen });
  },

  startBattle: (difficulty, playerDeck) => {
    const battleState = createInitialBattleState(difficulty, playerDeck);
    set({ battleState, currentScreen: 'battle', isPaused: false });
  },

  endBattle: () => {
    set({ battleState: null, currentScreen: 'main_menu', isPaused: false });
  },

  togglePause: () => {
    set((state) => ({ isPaused: !state.isPaused }));
  },

  updateSettings: (newSettings) => {
    set((state) => ({ settings: { ...state.settings, ...newSettings } }));
  },

  setAIDifficulty: (diff) => {
    set({ aiDifficulty: diff });
  },
}));
