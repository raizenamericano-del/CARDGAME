import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { useCollectionStore } from '@/stores/collectionStore';
import type { AIDifficulty } from '@/types/game';
import { 
  ArrowLeft, Sword, Shield, Skull, Zap, Flame, Snowflake, 
  Wind, Mountain, Crown, Star, Lock, ChevronRight 
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

interface CampaignLevel {
  id: number;
  name: string;
  description: string;
  icon: React.ElementType;
  difficulty: AIDifficulty;
  enemyHp: number;
  unlocked: boolean;
  completed: boolean;
  reward: { gold: number; xp: number };
  color: string;
}

const CAMPAIGN_LEVELS: CampaignLevel[] = [
  { id: 1, name: 'The First Spark', description: 'Learn the basics of battle', icon: Sword, difficulty: 'Easy', enemyHp: 25, unlocked: true, completed: false, reward: { gold: 100, xp: 50 }, color: 'from-green-500 to-emerald-500' },
  { id: 2, name: 'Brute Force', description: 'Face high HP enemies', icon: Shield, difficulty: 'Easy', enemyHp: 30, unlocked: false, completed: false, reward: { gold: 150, xp: 75 }, color: 'from-green-500 to-teal-500' },
  { id: 3, name: 'Elements of Nature', description: 'Battle ranged attackers', icon: Zap, difficulty: 'Normal', enemyHp: 30, unlocked: false, completed: false, reward: { gold: 200, xp: 100 }, color: 'from-blue-500 to-cyan-500' },
  { id: 4, name: 'The Burning Path', description: 'Survive the lava columns', icon: Flame, difficulty: 'Normal', enemyHp: 35, unlocked: false, completed: false, reward: { gold: 250, xp: 125 }, color: 'from-orange-500 to-red-500' },
  { id: 5, name: 'Frost Lord', description: 'Defeat the ice boss', icon: Snowflake, difficulty: 'Normal', enemyHp: 40, unlocked: false, completed: false, reward: { gold: 300, xp: 150 }, color: 'from-cyan-500 to-blue-500' },
  { id: 6, name: 'Swarm Tactics', description: 'Face overwhelming numbers', icon: Wind, difficulty: 'Hard', enemyHp: 35, unlocked: false, completed: false, reward: { gold: 350, xp: 175 }, color: 'from-purple-500 to-pink-500' },
  { id: 7, name: 'Mirror Match', description: 'Battle your own deck', icon: Star, difficulty: 'Hard', enemyHp: 30, unlocked: false, completed: false, reward: { gold: 400, xp: 200 }, color: 'from-yellow-500 to-orange-500' },
  { id: 8, name: 'The Dark Void', description: 'Survive board debuffs', icon: Skull, difficulty: 'Hard', enemyHp: 40, unlocked: false, completed: false, reward: { gold: 450, xp: 225 }, color: 'from-gray-600 to-gray-800' },
  { id: 9, name: 'Celestial Guardians', description: 'Defeat two heroes', icon: Crown, difficulty: 'Nightmare', enemyHp: 40, unlocked: false, completed: false, reward: { gold: 500, xp: 250 }, color: 'from-yellow-400 to-amber-500' },
  { id: 10, name: 'The Infinite Realms', description: 'The final battle', icon: Sword, difficulty: 'Nightmare', enemyHp: 50, unlocked: false, completed: false, reward: { gold: 1000, xp: 500 }, color: 'from-red-600 to-red-800' },
];

export default function Campaign() {
  const [mode, setMode] = useState<'select' | 'campaign' | 'difficulty'>('select');
  const [selectedDifficulty, setSelectedDifficulty] = useState<AIDifficulty>('Normal');
  const [showDifficulty, setShowDifficulty] = useState(false);
  const setScreen = useGameStore((s) => s.setScreen);
  const startBattle = useGameStore((s) => s.startBattle);
  const getActiveDeck = useCollectionStore((s) => s.getActiveDeck);
  const addGold = useAuthStore((s) => s.addGold);
  const addXp = useAuthStore((s) => s.addXp);
  const addWin = useAuthStore((s) => s.addWin);

  const handleStartCampaign = (level: CampaignLevel) => {
    const deck = getActiveDeck();
    if (deck.length === 0) {
      alert('Please create a deck first!');
      setScreen('deck_builder');
      return;
    }
    startBattle(level.difficulty, deck);
  };

  const handleQuickBattle = () => {
    setShowDifficulty(true);
  };

  const startQuickBattle = (diff: AIDifficulty) => {
    const deck = getActiveDeck();
    if (deck.length === 0) {
      alert('Please create a deck first!');
      setScreen('deck_builder');
      return;
    }
    setShowDifficulty(false);
    startBattle(diff, deck);
  };

  if (mode === 'select') {
    return (
      <div className="min-h-screen bg-[#0f0f1a] text-white">
        {/* Header */}
        <div className="flex items-center justify-between p-4 border-b border-white/10">
          <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
            <ArrowLeft className="w-5 h-5" />
            <span>Back</span>
          </button>
          <h1 className="game-title text-2xl text-yellow-400">PLAY</h1>
          <div className="w-20" />
        </div>

        {/* Mode Selection */}
        <div className="max-w-2xl mx-auto p-6">
          <div className="grid gap-4">
            {/* Campaign */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={() => setMode('campaign')}
              className="relative overflow-hidden rounded-2xl p-6 text-left"
              style={{ background: 'linear-gradient(135deg, rgba(59,130,246,0.2), rgba(147,51,234,0.2))', border: '1px solid rgba(59,130,246,0.3)' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center shadow-lg">
                  <Crown className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Campaign</h2>
                  <p className="text-gray-400 text-sm">Battle through 10 levels with increasing difficulty</p>
                </div>
                <ChevronRight className="w-6 h-6 text-blue-400 ml-auto" />
              </div>
            </motion.button>

            {/* Quick Battle */}
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={handleQuickBattle}
              className="relative overflow-hidden rounded-2xl p-6 text-left"
              style={{ background: 'linear-gradient(135deg, rgba(239,68,68,0.2), rgba(249,115,22,0.2))', border: '1px solid rgba(239,68,68,0.3)' }}
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-red-500 to-orange-500 flex items-center justify-center shadow-lg">
                  <Sword className="w-7 h-7 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold text-white mb-1">Quick Battle</h2>
                  <p className="text-gray-400 text-sm">Jump into a battle against AI with chosen difficulty</p>
                </div>
                <ChevronRight className="w-6 h-6 text-red-400 ml-auto" />
              </div>
            </motion.button>
          </div>
        </div>

        {/* Difficulty Dialog */}
        <Dialog open={showDifficulty} onOpenChange={setShowDifficulty}>
          <DialogContent className="bg-[#1a1a2e] border-yellow-500/30 text-white max-w-sm">
            <DialogHeader>
              <DialogTitle className="game-title text-2xl text-yellow-400 text-center">Select Difficulty</DialogTitle>
            </DialogHeader>
            <div className="grid gap-3 mt-4">
              {(['Easy', 'Normal', 'Hard', 'Nightmare'] as AIDifficulty[]).map((diff) => (
                <Button
                  key={diff}
                  onClick={() => startQuickBattle(diff)}
                  className={`w-full py-3 rounded-lg font-bold transition-all ${
                    diff === 'Easy' ? 'bg-green-500/20 hover:bg-green-500/30 text-green-400 border border-green-500/30' :
                    diff === 'Normal' ? 'bg-blue-500/20 hover:bg-blue-500/30 text-blue-400 border border-blue-500/30' :
                    diff === 'Hard' ? 'bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 border border-orange-500/30' :
                    'bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30'
                  }`}
                >
                  {diff}
                </Button>
              ))}
            </div>
          </DialogContent>
        </Dialog>
      </div>
    );
  }

  // Campaign Mode
  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setMode('select')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">CAMPAIGN</h1>
        <div className="w-20" />
      </div>

      {/* Levels */}
      <div className="max-w-lg mx-auto p-6">
        <div className="relative">
          {/* Connecting line */}
          <div className="absolute left-6 top-8 bottom-8 w-0.5 bg-gradient-to-b from-yellow-500/50 via-purple-500/50 to-red-500/50" />
          
          <div className="space-y-4">
            {CAMPAIGN_LEVELS.map((level, index) => {
              const Icon = level.icon;
              const isUnlocked = level.unlocked || index === 0;
              
              return (
                <motion.button
                  key={level.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.08 }}
                  disabled={!isUnlocked}
                  onClick={() => isUnlocked && handleStartCampaign(level)}
                  className={`relative w-full flex items-center gap-4 p-4 rounded-xl transition-all ${
                    isUnlocked 
                      ? 'hover:scale-[1.02] cursor-pointer' 
                      : 'opacity-50 cursor-not-allowed'
                  }`}
                  style={{
                    background: isUnlocked 
                      ? `linear-gradient(135deg, ${level.color.includes('green') ? 'rgba(16,185,129,0.15)' : level.color.includes('blue') ? 'rgba(59,130,246,0.15)' : level.color.includes('orange') ? 'rgba(249,115,22,0.15)' : level.color.includes('purple') ? 'rgba(147,51,234,0.15)' : level.color.includes('red') ? 'rgba(239,68,68,0.15)' : 'rgba(107,114,128,0.15)'}, transparent)` 
                      : 'rgba(255,255,255,0.03)',
                    border: `1px solid ${isUnlocked ? 'rgba(255,215,0,0.2)' : 'rgba(255,255,255,0.05)'}`,
                  }}
                >
                  {/* Level Number */}
                  <div className={`relative z-10 w-12 h-12 rounded-xl flex items-center justify-center shadow-lg ${
                    isUnlocked 
                      ? `bg-gradient-to-br ${level.color}` 
                      : 'bg-gray-700'
                  }`}>
                    {isUnlocked ? (
                      <Icon className="w-6 h-6 text-white" />
                    ) : (
                      <Lock className="w-5 h-5 text-gray-500" />
                    )}
                  </div>
                  
                  {/* Info */}
                  <div className="flex-1 text-left">
                    <div className="flex items-center gap-2">
                      <h3 className={`font-bold ${isUnlocked ? 'text-white' : 'text-gray-500'}`}>
                        Level {level.id}: {level.name}
                      </h3>
                      {level.completed && (
                        <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                      )}
                    </div>
                    <p className="text-gray-400 text-xs">{level.description}</p>
                    <div className="flex items-center gap-3 mt-1">
                      <span className={`text-xs px-2 py-0.5 rounded ${
                        level.difficulty === 'Easy' ? 'bg-green-500/20 text-green-400' :
                        level.difficulty === 'Normal' ? 'bg-blue-500/20 text-blue-400' :
                        level.difficulty === 'Hard' ? 'bg-orange-500/20 text-orange-400' :
                        'bg-red-500/20 text-red-400'
                      }`}>
                        {level.difficulty}
                      </span>
                      <span className="text-xs text-yellow-400/60">
                        Reward: {level.reward.gold} Gold
                      </span>
                    </div>
                  </div>
                  
                  {isUnlocked && <ChevronRight className="w-5 h-5 text-gray-500" />}
                </motion.button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
