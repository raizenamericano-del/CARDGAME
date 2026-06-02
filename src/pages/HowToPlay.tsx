import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { 
  ArrowLeft, Sword, Shield, Heart, Zap, Star, Target, 
  Flame, Snowflake, Skull, ChevronRight, BookOpen
} from 'lucide-react';

const sections = [
  {
    title: 'Objective',
    icon: Target,
    content: 'Reduce the enemy Hero\'s HP to zero before they reduce yours. Each Hero starts with 30 HP.',
    color: 'text-red-400',
  },
  {
    title: 'The Board',
    icon: Grid,
    content: 'The battlefield is a 5x5 grid. You can only place cards in the bottom 2 rows (your zone). The enemy plays in the top 2 rows.',
    color: 'text-blue-400',
  },
  {
    title: 'Energy System',
    icon: Zap,
    content: 'You start with 1 Energy. Your maximum Energy increases by 1 each turn (up to 10). Energy fully refills at the start of each turn.',
    color: 'text-yellow-400',
  },
  {
    title: 'Playing Cards',
    icon: Sword,
    content: 'Select a card from your hand, then click an empty cell in your zone to play it. Each card costs Energy equal to its Mana Cost.',
    color: 'text-orange-400',
  },
  {
    title: 'Combat Phase',
    icon: Shield,
    content: 'When you end your turn, all your units attack. They target the enemy directly in front. If no enemy is there, they attack the enemy Hero!',
    color: 'text-green-400',
  },
  {
    title: 'Card Stats',
    icon: Star,
    content: 'ATK (Attack) - Damage dealt. DEF (Defense) - Reduces incoming damage. HP (Health) - When HP reaches 0, the card is destroyed.',
    color: 'text-purple-400',
  },
  {
    title: 'Status Effects',
    icon: Flame,
    content: 'Burn: Take damage each turn. Freeze: Skip next attack. Poison: Take damage over multiple turns. Stun: Cannot attack.',
    color: 'text-red-400',
  },
  {
    title: 'Card Skills',
    icon: Snowflake,
    content: 'Many cards have special skills that trigger on summon, attack, or each turn. Read card descriptions carefully!',
    color: 'text-cyan-400',
  },
  {
    title: 'Deck Building',
    icon: BookOpen,
    content: 'Build a deck of up to 30 cards. You can have up to 3 copies of each card. Balance your mana curve for consistent plays!',
    color: 'text-yellow-400',
  },
  {
    title: 'Rarities',
    icon: Skull,
    content: 'Common (Grey) > Rare (Blue) > Epic (Purple) > Legendary (Gold) > Mythic (Pink). Higher rarity cards are more powerful!',
    color: 'text-pink-400',
  },
];

function Grid({ className }: { className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
      <rect x="3" y="3" width="7" height="7" />
      <rect x="14" y="3" width="7" height="7" />
      <rect x="3" y="14" width="7" height="7" />
      <rect x="14" y="14" width="7" height="7" />
    </svg>
  );
}

export default function HowToPlay() {
  const setScreen = useGameStore((s) => s.setScreen);

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">HOW TO PLAY</h1>
        <div className="w-20" />
      </div>

      <div className="max-w-2xl mx-auto p-6 space-y-4">
        {sections.map((section, index) => {
          const Icon = section.icon;
          return (
            <motion.div
              key={section.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.06 }}
              className="glass-panel p-4 rounded-xl"
            >
              <div className="flex items-start gap-4">
                <div className={`w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center flex-shrink-0 ${section.color}`}>
                  <Icon className="w-5 h-5" />
                </div>
                <div>
                  <h3 className={`font-bold mb-1 ${section.color}`}>{section.title}</h3>
                  <p className="text-sm text-gray-300 leading-relaxed">{section.content}</p>
                </div>
              </div>
            </motion.div>
          );
        })}

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="glass-panel p-5 rounded-xl border-yellow-500/20"
        >
          <h3 className="text-lg font-bold text-yellow-400 mb-3">Quick Tips</h3>
          <ul className="space-y-2 text-sm text-gray-300">
            <li className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              Play low-cost cards early to control the board.
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              Protect your hero by placing units in front of empty columns.
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              Cards with Taunt force enemies to attack them first.
            </li>
            <li className="flex items-start gap-2">
              <ChevronRight className="w-4 h-4 text-yellow-400 flex-shrink-0 mt-0.5" />
              Build a deck with a good mana curve (mix of low and high cost cards).
            </li>
          </ul>
        </motion.div>
      </div>
    </div>
  );
}
