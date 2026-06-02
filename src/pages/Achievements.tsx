import { useState } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { DEFAULT_ACHIEVEMENTS } from '@/data/achievements';
import { DEFAULT_DAILY_QUESTS, DEFAULT_WEEKLY_QUESTS } from '@/data/quests';
import type { Achievement, Quest } from '@/types/game';
import { 
  ArrowLeft, Trophy, Star, Sword, BookOpen, TrendingUp, 
  Target, Clock, CheckCircle2, Lock, Gift
} from 'lucide-react';

type TabType = 'achievements' | 'daily' | 'weekly';

const ACHIEVEMENT_ICONS: Record<string, React.ElementType> = {
  sword: Sword,
  shield: Target,
  crown: Trophy,
  star: Star,
  heart: Sword,
  zap: Target,
  clock: Clock,
  flame: Sword,
  skull: Target,
  book: BookOpen,
  layers: BookOpen,
  archive: BookOpen,
  grid: BookOpen,
  gem: Star,
  sparkles: Star,
  'arrow-up': TrendingUp,
  'trending-up': TrendingUp,
  award: Trophy,
  medal: Trophy,
  diamond: Trophy,
  package: Gift,
  layout: BookOpen,
  flag: Trophy,
};

function AchievementCard({ achievement, index }: { achievement: Achievement; index: number }) {
  const Icon = ACHIEVEMENT_ICONS[achievement.icon] || Star;
  const progress = Math.min((achievement.current / achievement.requirement) * 100, 100);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className={`p-4 rounded-xl transition-all ${
        achievement.completed 
          ? 'bg-yellow-500/10 border border-yellow-500/30' 
          : 'bg-white/5 border border-white/10'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          achievement.completed ? 'bg-yellow-500/20' : 'bg-white/5'
        }`}>
          {achievement.completed ? (
            <CheckCircle2 className="w-5 h-5 text-yellow-400" />
          ) : (
            <Icon className="w-5 h-5 text-gray-500" />
          )}
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className={`text-sm font-bold ${achievement.completed ? 'text-yellow-400' : 'text-white'}`}>
              {achievement.name}
            </h3>
            {achievement.completed && <Star className="w-3 h-3 text-yellow-400 fill-yellow-400" />}
          </div>
          <p className="text-xs text-gray-400 mb-2">{achievement.description}</p>
          
          {/* Progress */}
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className={`h-full rounded-full ${achievement.completed ? 'bg-yellow-400' : 'bg-blue-400'}`}
              />
            </div>
            <span className="text-xs text-gray-500">{achievement.current}/{achievement.requirement}</span>
          </div>
          
          {/* Reward */}
          <div className="flex gap-2 mt-2">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400">
              +{achievement.reward.gold} Gold
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">
              +{achievement.reward.gems} Gems
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

function QuestCard({ quest, index }: { quest: Quest; index: number }) {
  const progress = Math.min((quest.current / quest.requirement) * 100, 100);
  
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.03 }}
      className={`p-4 rounded-xl transition-all ${
        quest.completed 
          ? 'bg-green-500/10 border border-green-500/30' 
          : 'bg-white/5 border border-white/10'
      }`}
    >
      <div className="flex items-start gap-3">
        <div className={`w-10 h-10 rounded-lg flex items-center justify-center ${
          quest.completed ? 'bg-green-500/20' : 'bg-white/5'
        }`}>
          {quest.completed ? (
            <CheckCircle2 className="w-5 h-5 text-green-400" />
          ) : (
            <Target className="w-5 h-5 text-gray-500" />
          )}
        </div>
        <div className="flex-1">
          <h3 className={`text-sm font-bold ${quest.completed ? 'text-green-400' : 'text-white'}`}>
            {quest.name}
          </h3>
          <p className="text-xs text-gray-400 mb-2">{quest.description}</p>
          
          <div className="flex items-center gap-2">
            <div className="flex-1 h-1.5 bg-gray-700 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                className={`h-full rounded-full ${quest.completed ? 'bg-green-400' : 'bg-blue-400'}`}
              />
            </div>
            <span className="text-xs text-gray-500">{quest.current}/{quest.requirement}</span>
          </div>
          
          <div className="flex gap-2 mt-2">
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-yellow-500/10 text-yellow-400">
              +{quest.reward.gold} Gold
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-blue-500/10 text-blue-400">
              +{quest.reward.gems} Gems
            </span>
            <span className="text-[10px] px-1.5 py-0.5 rounded bg-purple-500/10 text-purple-400">
              +{quest.reward.xp} XP
            </span>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

export default function Achievements() {
  const setScreen = useGameStore((s) => s.setScreen);
  const [activeTab, setActiveTab] = useState<TabType>('achievements');

  const completedAchievements = DEFAULT_ACHIEVEMENTS.filter(a => a.completed).length;
  const completedDaily = DEFAULT_DAILY_QUESTS.filter(q => q.completed).length;
  const completedWeekly = DEFAULT_WEEKLY_QUESTS.filter(q => q.completed).length;

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">ACHIEVEMENTS</h1>
        <Trophy className="w-6 h-6 text-yellow-400" />
      </div>

      {/* Tabs */}
      <div className="flex gap-2 p-4 border-b border-white/10">
        {([
          { id: 'achievements' as TabType, label: 'Achievements', count: completedAchievements, total: DEFAULT_ACHIEVEMENTS.length },
          { id: 'daily' as TabType, label: 'Daily Quests', count: completedDaily, total: DEFAULT_DAILY_QUESTS.length },
          { id: 'weekly' as TabType, label: 'Weekly Quests', count: completedWeekly, total: DEFAULT_WEEKLY_QUESTS.length },
        ]).map(tab => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`flex-1 py-2.5 rounded-lg text-sm font-semibold transition-all ${
              activeTab === tab.id 
                ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' 
                : 'bg-white/5 text-gray-400 hover:bg-white/10'
            }`}
          >
            {tab.label}
            <span className="ml-1 text-xs opacity-60">({tab.count}/{tab.total})</span>
          </button>
        ))}
      </div>

      {/* Content */}
      <div className="max-w-2xl mx-auto p-4 space-y-2">
        {activeTab === 'achievements' && DEFAULT_ACHIEVEMENTS.map((a, i) => (
          <AchievementCard key={a.id} achievement={a} index={i} />
        ))}
        
        {activeTab === 'daily' && DEFAULT_DAILY_QUESTS.map((q, i) => (
          <QuestCard key={q.id} quest={q} index={i} />
        ))}
        
        {activeTab === 'weekly' && DEFAULT_WEEKLY_QUESTS.map((q, i) => (
          <QuestCard key={q.id} quest={q} index={i} />
        ))}
      </div>
    </div>
  );
}
