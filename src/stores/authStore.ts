import { create } from 'zustand';
import type { UserProfile, PlayerRank } from '@/types/game';

interface AuthState {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (username: string, password: string) => boolean;
  register: (username: string, email: string, password: string) => boolean;
  logout: () => void;
  guestLogin: () => void;
  updateProfile: (updates: Partial<UserProfile>) => void;
  addGold: (amount: number) => void;
  addGems: (amount: number) => void;
  addXp: (amount: number) => void;
  addWin: () => void;
  addLoss: () => void;
}

const getRankFromElo = (wins: number, losses: number): PlayerRank => {
  const total = wins + losses;
  if (total === 0) return 'Bronze';
  const winRate = wins / total;
  const score = wins * winRate;
  if (score >= 400) return 'Legend';
  if (score >= 300) return 'Master';
  if (score >= 200) return 'Diamond';
  if (score >= 120) return 'Platinum';
  if (score >= 60) return 'Gold';
  if (score >= 25) return 'Silver';
  return 'Bronze';
};

const getLevelFromXp = (xp: number): number => {
  let level = 1;
  let required = 100;
  while (xp >= required) {
    xp -= required;
    level++;
    required = Math.floor(required * 1.2);
  }
  return level;
};

const DEFAULT_AVATARS = [
  'knight', 'mage', 'archer', 'rogue', 'paladin', 'necromancer', 'druid', 'berserker'
];

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  isAuthenticated: false,
  isLoading: false,

  login: (username, password) => {
    const saved = localStorage.getItem('legendswar_users');
    const users = saved ? JSON.parse(saved) : {};
    const user = users[username];
    if (user && user.password === password) {
      const { password: _, ...profile } = user;
      set({ user: profile, isAuthenticated: true });
      localStorage.setItem('legendswar_current', JSON.stringify(profile));
      return true;
    }
    return false;
  },

  register: (username, email, password) => {
    const saved = localStorage.getItem('legendswar_users');
    const users = saved ? JSON.parse(saved) : {};
    if (users[username]) return false;
    
    const newUser: UserProfile = {
      id: 'u_' + Date.now(),
      username,
      email,
      avatar: DEFAULT_AVATARS[0],
      level: 1,
      xp: 0,
      gold: 500,
      gems: 50,
      rank: 'Bronze',
      wins: 0,
      losses: 0,
      draws: 0,
      isGuest: false,
      createdAt: new Date().toISOString(),
    };
    
    users[username] = { ...newUser, password };
    localStorage.setItem('legendswar_users', JSON.stringify(users));
    set({ user: newUser, isAuthenticated: true });
    localStorage.setItem('legendswar_current', JSON.stringify(newUser));
    return true;
  },

  logout: () => {
    set({ user: null, isAuthenticated: false });
    localStorage.removeItem('legendswar_current');
  },

  guestLogin: () => {
    const guest: UserProfile = {
      id: 'guest_' + Date.now(),
      username: 'Guest_' + Math.floor(Math.random() * 10000),
      email: '',
      avatar: DEFAULT_AVATARS[Math.floor(Math.random() * DEFAULT_AVATARS.length)],
      level: 1,
      xp: 0,
      gold: 1000,
      gems: 100,
      rank: 'Bronze',
      wins: 0,
      losses: 0,
      draws: 0,
      isGuest: true,
      createdAt: new Date().toISOString(),
    };
    set({ user: guest, isAuthenticated: true });
    localStorage.setItem('legendswar_current', JSON.stringify(guest));
  },

  updateProfile: (updates) => {
    const { user } = get();
    if (!user) return;
    const updated = { ...user, ...updates };
    set({ user: updated });
    localStorage.setItem('legendswar_current', JSON.stringify(updated));
    if (!user.isGuest) {
      const saved = localStorage.getItem('legendswar_users');
      const users = saved ? JSON.parse(saved) : {};
      if (users[user.username]) {
        users[user.username] = { ...users[user.username], ...updates };
        localStorage.setItem('legendswar_users', JSON.stringify(users));
      }
    }
  },

  addGold: (amount) => {
    const { user } = get();
    if (!user) return;
    get().updateProfile({ gold: user.gold + amount });
  },

  addGems: (amount) => {
    const { user } = get();
    if (!user) return;
    get().updateProfile({ gems: user.gems + amount });
  },

  addXp: (amount) => {
    const { user } = get();
    if (!user) return;
    const newXp = user.xp + amount;
    const newLevel = getLevelFromXp(newXp);
    const newRank = getRankFromElo(user.wins, user.losses);
    get().updateProfile({ xp: newXp, level: newLevel, rank: newRank });
  },

  addWin: () => {
    const { user } = get();
    if (!user) return;
    const newWins = user.wins + 1;
    const newRank = getRankFromElo(newWins, user.losses);
    get().updateProfile({ wins: newWins, rank: newRank });
  },

  addLoss: () => {
    const { user } = get();
    if (!user) return;
    const newLosses = user.losses + 1;
    const newRank = getRankFromElo(user.wins, newLosses);
    get().updateProfile({ losses: newLosses, rank: newRank });
  },
}));
