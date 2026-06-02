import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { 
  Sword, BookOpen, ShoppingBag, Trophy, User, Settings, 
  HelpCircle, LogOut, Sparkles, ChevronRight, Crown, Star
} from 'lucide-react';

const menuItems = [
  { id: 'play', label: 'PLAY', icon: Sword, screen: 'play_menu' as const, color: 'from-red-500 to-orange-500', desc: 'Start Battles' },
  { id: 'collection', label: 'COLLECTION', icon: BookOpen, screen: 'collection' as const, color: 'from-blue-500 to-cyan-500', desc: 'View Cards' },
  { id: 'deck', label: 'DECK BUILDER', icon: Sparkles, screen: 'deck_builder' as const, color: 'from-purple-500 to-pink-500', desc: 'Build Decks' },
  { id: 'shop', label: 'SHOP', icon: ShoppingBag, screen: 'shop' as const, color: 'from-yellow-500 to-amber-500', desc: 'Buy Packs' },
  { id: 'leaderboard', label: 'LEADERBOARD', icon: Trophy, screen: 'leaderboard' as const, color: 'from-green-500 to-emerald-500', desc: 'Rankings' },
  { id: 'achievements', label: 'ACHIEVEMENTS', icon: Star, screen: 'achievements' as const, color: 'from-orange-500 to-red-500', desc: 'Rewards' },
];

const bottomItems = [
  { id: 'profile', label: 'Profile', icon: User, screen: 'profile' as const },
  { id: 'settings', label: 'Settings', icon: Settings, screen: 'settings' as const },
  { id: 'help', label: 'How to Play', icon: HelpCircle, screen: 'how_to_play' as const },
];

export default function MainMenu() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { user, logout } = useAuthStore();
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Background */}
      <div 
        className="absolute inset-0 bg-cover bg-center"
        style={{ backgroundImage: 'url(/assets/bg_main.jpg)' }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {Array.from({ length: 30 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{ 
              backgroundColor: ['#FFD700', '#44AAFF', '#FF4444', '#44FF44'][i % 4],
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{ 
              y: [0, -50, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{ 
              duration: 3 + Math.random() * 3, 
              repeat: Infinity, 
              delay: Math.random() * 2 
            }}
          />
        ))}
      </div>

      {/* Top Bar */}
      <div className="relative z-10 flex items-center justify-between p-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 flex items-center justify-center">
            <Crown className="w-5 h-5 text-white" />
          </div>
          <div>
            <p className="text-white font-bold text-sm">{user?.username || 'Player'}</p>
            <div className="flex items-center gap-2 text-xs text-yellow-400">
              <span>LV {user?.level || 1}</span>
              <span>|</span>
              <span>{user?.rank || 'Bronze'}</span>
            </div>
          </div>
        </div>
        
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full">
            <div className="w-4 h-4 rounded-full bg-yellow-400" />
            <span className="text-yellow-400 font-bold text-sm">{user?.gold || 0}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full">
            <div className="w-4 h-4 rounded-full bg-blue-400" />
            <span className="text-blue-400 font-bold text-sm">{user?.gems || 0}</span>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="relative z-10 flex flex-col items-center justify-center px-4 pt-8 pb-4">
        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10"
        >
          <h1 
            className="game-title text-6xl md:text-7xl text-white mb-2"
            style={{ textShadow: '0 0 30px rgba(255,215,0,0.5), 0 4px 8px rgba(0,0,0,0.5)' }}
          >
            LEGENDS WAR
          </h1>
          <p className="text-yellow-400/80 text-xl font-medium tracking-widest">CARD BATTLE</p>
        </motion.div>

        {/* Menu Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 w-full max-w-2xl mb-8">
          {menuItems.map((item, index) => {
            const Icon = item.icon;
            const isHovered = hoveredItem === item.id;
            
            return (
              <motion.button
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08, duration: 0.4 }}
                onClick={() => setScreen(item.screen)}
                onMouseEnter={() => setHoveredItem(item.id)}
                onMouseLeave={() => setHoveredItem(null)}
                className="group relative overflow-hidden rounded-xl p-4 text-left transition-all duration-300"
                style={{
                  background: isHovered 
                    ? `linear-gradient(135deg, ${item.color.includes('red') ? '#ef4444' : item.color.includes('blue') ? '#3b82f6' : item.color.includes('purple') ? '#a855f7' : item.color.includes('yellow') ? '#eab308' : '#10b981'}22, transparent)` 
                    : 'rgba(255,255,255,0.05)',
                  border: `1px solid ${isHovered ? 'rgba(255,215,0,0.4)' : 'rgba(255,255,255,0.08)'}`,
                }}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${item.color} opacity-0 group-hover:opacity-10 transition-opacity duration-300`} />
                
                <div className="relative z-10">
                  <div className={`inline-flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br ${item.color} mb-3 shadow-lg`}>
                    <Icon className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-white font-bold text-sm mb-0.5">{item.label}</h3>
                  <p className="text-gray-400 text-xs">{item.desc}</p>
                </div>
                
                <ChevronRight className={`absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-yellow-400 transition-all duration-300 ${isHovered ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'}`} />
              </motion.button>
            );
          })}
        </div>

        {/* Bottom Actions */}
        <div className="flex items-center gap-4">
          {bottomItems.map((item) => {
            const Icon = item.icon;
            return (
              <motion.button
                key={item.id}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => setScreen(item.screen)}
                className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-white/10 text-gray-400 hover:text-white transition-all text-sm"
              >
                <Icon className="w-4 h-4" />
                <span>{item.label}</span>
              </motion.button>
            );
          })}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={logout}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-white/5 hover:bg-red-500/20 text-gray-400 hover:text-red-400 transition-all text-sm"
          >
            <LogOut className="w-4 h-4" />
            <span>Logout</span>
          </motion.button>
        </div>
      </div>
    </div>
  );
}
