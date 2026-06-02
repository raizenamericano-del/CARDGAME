import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import type { PlayerRank } from '@/types/game';
import { ArrowLeft, Trophy, Medal, Crown, Star, TrendingUp, Swords } from 'lucide-react';

const RANK_COLORS: Record<PlayerRank, string> = {
  Bronze: '#CD7F32',
  Silver: '#C0C0C0',
  Gold: '#FFD700',
  Platinum: '#3EB489',
  Diamond: '#B9F2FF',
  Master: '#FF6B35',
  Legend: '#FF0000',
};

// Generate mock leaderboard data
const generateLeaderboard = () => {
  const names = ['DragonSlayer', 'MageKing', 'ShadowHunter', 'FireLord', 'IceQueen', 'ThunderGod', 'DarkKnight', 'Paladin', 'NinjaMaster', 'BeastTamer', 'VoidWalker', 'StormBringer', 'FlameWielder', 'FrostMage', 'EarthShaker'];
  const ranks: PlayerRank[] = ['Legend', 'Master', 'Diamond', 'Platinum', 'Gold', 'Silver', 'Bronze'];
  
  return names.map((name, i) => ({
    rank: i + 1,
    username: name,
    avatar: ['sword', 'shield', 'crown', 'star'][i % 4],
    rankTier: ranks[Math.min(Math.floor(i / 2), ranks.length - 1)],
    wins: 500 - i * 25 + Math.floor(Math.random() * 50),
    winRate: 85 - i * 3 + Math.floor(Math.random() * 10),
    elo: 2500 - i * 80 + Math.floor(Math.random() * 40),
  }));
};

const LEADERBOARD_DATA = generateLeaderboard();

export default function Leaderboard() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { user } = useAuthStore();
  const [filter, setFilter] = useState<'all' | 'week' | 'month'>('all');

  const getRankIcon = (rank: number) => {
    if (rank === 1) return <Crown className="w-5 h-5 text-yellow-400" />;
    if (rank === 2) return <Medal className="w-5 h-5 text-gray-300" />;
    if (rank === 3) return <Medal className="w-5 h-5 text-amber-600" />;
    return <span className="text-gray-500 text-sm font-bold w-5 text-center">{rank}</span>;
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">LEADERBOARD</h1>
        <Trophy className="w-6 h-6 text-yellow-400" />
      </div>

      {/* Filters */}
      <div className="flex justify-center gap-2 p-4">
        {(['all', 'week', 'month'] as const).map(f => (
          <button
            key={f}
            onClick={() => setFilter(f)}
            className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all ${
              filter === f 
                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            {f === 'all' ? 'All Time' : f === 'week' ? 'This Week' : 'This Month'}
          </button>
        ))}
      </div>

      {/* Your Rank */}
      {user && (
        <div className="mx-4 mb-4 p-4 rounded-xl bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
              <span className="text-gray-900 font-bold text-sm">YOU</span>
            </div>
            <div className="flex-1">
              <p className="text-white font-bold">{user.username}</p>
              <p className="text-sm" style={{ color: RANK_COLORS[user.rank as PlayerRank] }}>{user.rank}</p>
            </div>
            <div className="text-right">
              <p className="text-yellow-400 font-bold">{user.wins} Wins</p>
              <p className="text-gray-400 text-xs">{user.losses} Losses</p>
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Table */}
      <div className="max-w-2xl mx-auto px-4 pb-8">
        <div className="space-y-2">
          {LEADERBOARD_DATA.map((entry, index) => (
            <motion.div
              key={entry.username}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
              className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                index < 3 
                  ? 'bg-gradient-to-r from-yellow-500/10 to-transparent border border-yellow-500/20' 
                  : 'bg-white/5 hover:bg-white/10'
              }`}
            >
              {/* Rank */}
              <div className="w-8 flex justify-center">
                {getRankIcon(entry.rank)}
              </div>
              
              {/* Avatar */}
              <div 
                className="w-10 h-10 rounded-full flex items-center justify-center"
                style={{ backgroundColor: RANK_COLORS[entry.rankTier] + '33' }}
              >
                <Swords className="w-5 h-5" style={{ color: RANK_COLORS[entry.rankTier] }} />
              </div>
              
              {/* Info */}
              <div className="flex-1">
                <p className="text-white font-bold text-sm">{entry.username}</p>
                <div className="flex items-center gap-2">
                  <span className="text-xs px-1.5 py-0.5 rounded" style={{ backgroundColor: RANK_COLORS[entry.rankTier] + '33', color: RANK_COLORS[entry.rankTier] }}>
                    {entry.rankTier}
                  </span>
                  <span className="text-xs text-gray-500">{entry.winRate}% WR</span>
                </div>
              </div>
              
              {/* Stats */}
              <div className="text-right">
                <p className="text-yellow-400 font-bold text-sm">{entry.wins}W</p>
                <p className="text-xs text-gray-500">ELO {entry.elo}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
