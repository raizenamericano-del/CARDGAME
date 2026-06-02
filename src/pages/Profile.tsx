import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { useCollectionStore } from '@/stores/collectionStore';
import { ALL_CARDS } from '@/data/cards';
import type { PlayerRank } from '@/types/game';
import { 
  ArrowLeft, User, Sword, Trophy, Star, Clock, TrendingUp,
  Shield, Flame, Snowflake, Zap, Crown, Edit2, Check
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const RANK_COLORS: Record<PlayerRank, string> = {
  Bronze: '#CD7F32',
  Silver: '#C0C0C0',
  Gold: '#FFD700',
  Platinum: '#3EB489',
  Diamond: '#B9F2FF',
  Master: '#FF6B35',
  Legend: '#FF0000',
};

const AVATARS = ['knight', 'mage', 'archer', 'rogue', 'paladin', 'necromancer', 'druid', 'berserker'];

export default function Profile() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { user, updateProfile } = useAuthStore();
  const { ownedCards } = useCollectionStore();
  const [isEditing, setIsEditing] = useState(false);
  const [newUsername, setNewUsername] = useState(user?.username || '');
  const [selectedAvatar, setSelectedAvatar] = useState(user?.avatar || 'knight');

  const totalGames = (user?.wins || 0) + (user?.losses || 0) + (user?.draws || 0);
  const winRate = totalGames > 0 ? ((user?.wins || 0) / totalGames * 100).toFixed(1) : '0';

  const handleSave = () => {
    updateProfile({ username: newUsername, avatar: selectedAvatar });
    setIsEditing(false);
  };

  const getAvatarIcon = (avatar: string) => {
    switch (avatar) {
      case 'knight': return <Shield className="w-8 h-8 text-blue-400" />;
      case 'mage': return <Zap className="w-8 h-8 text-purple-400" />;
      case 'archer': return <TrendingUp className="w-8 h-8 text-green-400" />;
      case 'rogue': return <Sword className="w-8 h-8 text-red-400" />;
      case 'paladin': return <Crown className="w-8 h-8 text-yellow-400" />;
      case 'necromancer': return <Flame className="w-8 h-8 text-orange-400" />;
      case 'druid': return <Snowflake className="w-8 h-8 text-cyan-400" />;
      case 'berserker': return <Star className="w-8 h-8 text-pink-400" />;
      default: return <User className="w-8 h-8 text-gray-400" />;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">PROFILE</h1>
        <button onClick={() => setIsEditing(!isEditing)} className="text-gray-400 hover:text-white transition-colors">
          {isEditing ? <Check className="w-5 h-5" /> : <Edit2 className="w-5 h-5" />}
        </button>
      </div>

      <div className="max-w-lg mx-auto p-6">
        {/* Profile Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="glass-panel p-6 rounded-2xl mb-6"
        >
          <div className="flex items-center gap-4 mb-6">
            <div 
              className="w-20 h-20 rounded-2xl flex items-center justify-center"
              style={{ backgroundColor: RANK_COLORS[user?.rank as PlayerRank] + '33' }}
            >
              {getAvatarIcon(selectedAvatar)}
            </div>
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-2">
                  <Input
                    value={newUsername}
                    onChange={(e) => setNewUsername(e.target.value)}
                    className="bg-white/5 border-white/10 text-white"
                  />
                  <Button onClick={handleSave} className="btn-game text-xs py-1">Save</Button>
                </div>
              ) : (
                <>
                  <h2 className="text-xl font-bold text-white">{user?.username}</h2>
                  <p className="text-sm" style={{ color: RANK_COLORS[user?.rank as PlayerRank] }}>
                    {user?.rank} Rank
                  </p>
                </>
              )}
              <p className="text-xs text-gray-500">Level {user?.level} | {user?.xp} XP</p>
            </div>
          </div>

          {/* Avatar Selection */}
          {isEditing && (
            <div className="mb-4">
              <p className="text-sm text-gray-400 mb-2">Select Avatar</p>
              <div className="flex gap-2 flex-wrap">
                {AVATARS.map(avatar => (
                  <button
                    key={avatar}
                    onClick={() => setSelectedAvatar(avatar)}
                    className={`w-12 h-12 rounded-xl flex items-center justify-center transition-all ${
                      selectedAvatar === avatar 
                        ? 'bg-yellow-500/30 border-2 border-yellow-400' 
                        : 'bg-white/5 border border-white/10 hover:bg-white/10'
                    }`}
                  >
                    {getAvatarIcon(avatar)}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Stats Grid */}
          <div className="grid grid-cols-3 gap-3">
            <div className="bg-white/5 rounded-xl p-3 text-center">
              <Sword className="w-5 h-5 text-orange-400 mx-auto mb-1" />
              <p className="text-lg font-bold">{user?.wins || 0}</p>
              <p className="text-xs text-gray-500">Wins</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 text-center">
              <Shield className="w-5 h-5 text-red-400 mx-auto mb-1" />
              <p className="text-lg font-bold">{user?.losses || 0}</p>
              <p className="text-xs text-gray-500">Losses</p>
            </div>
            <div className="bg-white/5 rounded-xl p-3 text-center">
              <TrendingUp className="w-5 h-5 text-green-400 mx-auto mb-1" />
              <p className="text-lg font-bold">{winRate}%</p>
              <p className="text-xs text-gray-500">Win Rate</p>
            </div>
          </div>
        </motion.div>

        {/* Collection Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="glass-panel p-6 rounded-2xl mb-6"
        >
          <h3 className="text-lg font-bold text-yellow-400 mb-3 flex items-center gap-2">
            <Star className="w-5 h-5" /> Collection
          </h3>
          <div className="flex items-center gap-4">
            <div className="flex-1">
              <div className="w-full h-3 bg-gray-700 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${(ownedCards.length / ALL_CARDS.length) * 100}%` }}
                  className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
                />
              </div>
            </div>
            <p className="text-sm font-bold">{ownedCards.length}/{ALL_CARDS.length}</p>
          </div>
          <p className="text-xs text-gray-500 mt-1">{Math.round((ownedCards.length / ALL_CARDS.length) * 100)}% Complete</p>
        </motion.div>

        {/* Rank Progress */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="glass-panel p-6 rounded-2xl"
        >
          <h3 className="text-lg font-bold text-yellow-400 mb-3 flex items-center gap-2">
            <Trophy className="w-5 h-5" /> Rank Progress
          </h3>
          <div className="flex items-center gap-3">
            <span className="text-sm font-bold" style={{ color: RANK_COLORS[user?.rank as PlayerRank] }}>
              {user?.rank}
            </span>
            <div className="flex-1 h-2 bg-gray-700 rounded-full overflow-hidden">
              <div 
                className="h-full rounded-full"
                style={{ 
                  width: `${Math.min(((user?.wins || 0) / 100) * 100, 100)}%`,
                  background: `linear-gradient(90deg, ${RANK_COLORS[user?.rank as PlayerRank]}, ${RANK_COLORS[user?.rank as PlayerRank]}88)`
                }}
              />
            </div>
            <span className="text-xs text-gray-500">{user?.wins || 0}/100</span>
          </div>
          <div className="flex justify-between mt-2">
            {(['Bronze', 'Silver', 'Gold', 'Platinum', 'Diamond', 'Master', 'Legend'] as PlayerRank[]).map(rank => (
              <div 
                key={rank}
                className="w-2 h-2 rounded-full"
                style={{ 
                  backgroundColor: user?.rank === rank ? RANK_COLORS[rank] : '#333',
                  boxShadow: user?.rank === rank ? `0 0 8px ${RANK_COLORS[rank]}` : 'none'
                }}
              />
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
}
