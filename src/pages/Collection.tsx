import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useCollectionStore } from '@/stores/collectionStore';
import { ALL_CARDS, RARITY_COLORS } from '@/data/cards';
import type { CardRarity, CardClass, CardFaction } from '@/types/game';
import { ArrowLeft, Search, Filter, Star, Sword, Shield, Heart, X } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent } from '@/components/ui/dialog';

const RARITIES: CardRarity[] = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];
const CLASSES: CardClass[] = ['Warrior', 'Mage', 'Assassin', 'Tank', 'Support', 'Dragon', 'Demon', 'Guardian', 'Beast', 'Celestial'];
const FACTIONS: CardFaction[] = ['Fire', 'Water', 'Earth', 'Wind', 'Light', 'Dark', 'Neutral'];

export default function Collection() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { ownedCards } = useCollectionStore();
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRarity, setFilterRarity] = useState<CardRarity | null>(null);
  const [filterClass, setFilterClass] = useState<CardClass | null>(null);
  const [filterFaction, setFilterFaction] = useState<CardFaction | null>(null);
  const [selectedCard, setSelectedCard] = useState<typeof ALL_CARDS[0] | null>(null);
  const [sortBy, setSortBy] = useState<'name' | 'mana' | 'atk' | 'hp' | 'rarity'>('mana');

  const filteredCards = useMemo(() => {
    let cards = ALL_CARDS.filter(card => {
      if (searchQuery && !card.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filterRarity && card.rarity !== filterRarity) return false;
      if (filterClass && card.class !== filterClass) return false;
      if (filterFaction && card.faction !== filterFaction) return false;
      return true;
    });
    
    cards.sort((a, b) => {
      switch (sortBy) {
        case 'name': return a.name.localeCompare(b.name);
        case 'mana': return a.manaCost - b.manaCost;
        case 'atk': return b.attack - a.attack;
        case 'hp': return b.hp - a.hp;
        case 'rarity': return RARITIES.indexOf(b.rarity) - RARITIES.indexOf(a.rarity);
        default: return 0;
      }
    });
    
    return cards;
  }, [searchQuery, filterRarity, filterClass, filterFaction, sortBy]);

  const collectionProgress = {
    owned: ownedCards.length,
    total: ALL_CARDS.length,
    percentage: Math.round((ownedCards.length / ALL_CARDS.length) * 100),
  };

  const rarityCounts = useMemo(() => {
    const counts: Record<string, { owned: number; total: number }> = {};
    RARITIES.forEach(r => {
      const total = ALL_CARDS.filter(c => c.rarity === r).length;
      const owned = ownedCards.filter(id => ALL_CARDS.find(c => c.id === id)?.rarity === r).length;
      counts[r] = { owned, total };
    });
    return counts;
  }, [ownedCards]);

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">COLLECTION</h1>
        <div className="text-sm text-gray-400">
          {collectionProgress.owned}/{collectionProgress.total} ({collectionProgress.percentage}%)
        </div>
      </div>

      {/* Progress Bar */}
      <div className="px-4 py-3 bg-black/20">
        <div className="w-full h-2 bg-gray-700 rounded-full overflow-hidden">
          <motion.div 
            initial={{ width: 0 }}
            animate={{ width: `${collectionProgress.percentage}%` }}
            className="h-full bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
          />
        </div>
        <div className="flex gap-3 mt-2 justify-center">
          {RARITIES.map(r => (
            <div key={r} className="text-center">
              <div className="flex items-center gap-1">
                <div className="w-2 h-2 rounded-full" style={{ backgroundColor: RARITY_COLORS[r] }} />
                <span className="text-[10px] text-gray-400">{r}</span>
              </div>
              <p className="text-xs font-bold" style={{ color: RARITY_COLORS[r] }}>
                {rarityCounts[r]?.owned}/{rarityCounts[r]?.total}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="p-4 space-y-3">
        <div className="flex gap-2">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
            <Input
              placeholder="Search cards..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-white/5 border-white/10 text-white"
            />
          </div>
          <select 
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as typeof sortBy)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-2 text-sm text-white"
          >
            <option value="mana">Mana</option>
            <option value="name">Name</option>
            <option value="atk">Attack</option>
            <option value="hp">HP</option>
            <option value="rarity">Rarity</option>
          </select>
        </div>
        
        <div className="flex gap-2 flex-wrap">
          {filterRarity && (
            <button onClick={() => setFilterRarity(null)} className="px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 text-xs flex items-center gap-1">
              {filterRarity} <X className="w-3 h-3" />
            </button>
          )}
          {filterClass && (
            <button onClick={() => setFilterClass(null)} className="px-2 py-1 rounded-full bg-blue-500/20 text-blue-400 text-xs flex items-center gap-1">
              {filterClass} <X className="w-3 h-3" />
            </button>
          )}
          {filterFaction && (
            <button onClick={() => setFilterFaction(null)} className="px-2 py-1 rounded-full bg-red-500/20 text-red-400 text-xs flex items-center gap-1">
              {filterFaction} <X className="w-3 h-3" />
            </button>
          )}
          
          <select 
            value={filterRarity || ''} 
            onChange={(e) => setFilterRarity(e.target.value as CardRarity || null)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white"
          >
            <option value="">Rarity</option>
            {RARITIES.map(r => <option key={r} value={r}>{r}</option>)}
          </select>
          <select 
            value={filterClass || ''} 
            onChange={(e) => setFilterClass(e.target.value as CardClass || null)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white"
          >
            <option value="">Class</option>
            {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
          </select>
          <select 
            value={filterFaction || ''} 
            onChange={(e) => setFilterFaction(e.target.value as CardFaction || null)}
            className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-xs text-white"
          >
            <option value="">Faction</option>
            {FACTIONS.map(f => <option key={f} value={f}>{f}</option>)}
          </select>
        </div>
      </div>

      {/* Cards Grid */}
      <div className="px-4 pb-8">
        <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 xl:grid-cols-8 gap-3">
          {filteredCards.map((card, index) => {
            const isOwned = ownedCards.includes(card.id);
            
            return (
              <motion.button
                key={card.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: isOwned ? 1 : 0.4, scale: 1 }}
                transition={{ delay: index * 0.02 }}
                whileHover={{ scale: 1.05, zIndex: 10 }}
                onClick={() => setSelectedCard(card)}
                className="relative rounded-lg border-2 overflow-hidden transition-all"
                style={{ borderColor: isOwned ? RARITY_COLORS[card.rarity] : '#333' }}
              >
                <div className="aspect-[3/4] relative">
                  {card.image ? (
                    <img src={card.image} alt={card.name} className="w-full h-full object-cover" />
                  ) : (
                    <div 
                      className="w-full h-full"
                      style={{ background: `linear-gradient(135deg, ${RARITY_COLORS[card.rarity]}44, ${RARITY_COLORS[card.rarity]}22)` }}
                    />
                  )}
                  
                  {!isOwned && (
                    <div className="absolute inset-0 bg-black/60 flex items-center justify-center">
                      <span className="text-xs text-gray-500 font-bold">LOCKED</span>
                    </div>
                  )}
                  
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 pointer-events-none" />
                  
                  <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold text-white">
                    {card.manaCost}
                  </div>
                  
                  <div className="absolute bottom-4 left-0 right-0 text-center pointer-events-none">
                    <p className="text-[9px] text-white font-bold truncate px-1">{card.name}</p>
                    <p className="text-[8px]" style={{ color: RARITY_COLORS[card.rarity] }}>{card.rarity}</p>
                  </div>
                  
                  <div className="absolute bottom-0.5 left-0.5 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center text-[10px] font-bold text-white pointer-events-none">
                    {card.attack}
                  </div>
                  <div className="absolute bottom-0.5 right-0.5 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold text-white pointer-events-none">
                    {card.hp}
                  </div>
                  
                  <div 
                    className="absolute top-0.5 right-0.5 w-2 h-2 rounded-full pointer-events-none"
                    style={{ backgroundColor: RARITY_COLORS[card.rarity] }}
                  />
                </div>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Card Detail Dialog */}
      <Dialog open={!!selectedCard} onOpenChange={() => setSelectedCard(null)}>
        <DialogContent className="bg-[#1a1a2e] border-yellow-500/30 text-white max-w-sm">
          {selectedCard && (
            <div className="text-center">
              <div 
                className="w-full aspect-[3/4] rounded-xl mb-4 overflow-hidden relative"
                style={{ border: `3px solid ${RARITY_COLORS[selectedCard.rarity]}` }}
              >
                {selectedCard.image ? (
                  <img src={selectedCard.image} alt={selectedCard.name} className="w-full h-full object-cover" />
                ) : (
                  <div 
                    className="w-full h-full flex items-center justify-center"
                    style={{ background: `linear-gradient(135deg, ${RARITY_COLORS[selectedCard.rarity]}44, ${RARITY_COLORS[selectedCard.rarity]}22)` }}
                  >
                    <Sword className="w-16 h-16" style={{ color: RARITY_COLORS[selectedCard.rarity] }} />
                  </div>
                )}
                <div className="absolute top-2 left-2 w-8 h-8 rounded-full bg-blue-500 border-2 border-blue-300 flex items-center justify-center text-white font-bold">
                  {selectedCard.manaCost}
                </div>
                <div 
                  className="absolute top-2 right-2 px-2 py-0.5 rounded-full text-xs font-bold"
                  style={{ backgroundColor: RARITY_COLORS[selectedCard.rarity] + '44', color: RARITY_COLORS[selectedCard.rarity] }}
                >
                  {selectedCard.rarity}
                </div>
              </div>
              
              <h2 className="game-title text-2xl text-yellow-400 mb-1">{selectedCard.name}</h2>
              <p className="text-sm text-gray-400 mb-3">{selectedCard.class} | {selectedCard.faction}</p>
              <p className="text-sm text-gray-300 mb-4">{selectedCard.description}</p>
              
              {selectedCard.skill.type !== 'none' && (
                <div className="bg-white/5 rounded-lg p-3 mb-4">
                  <p className="text-xs text-yellow-400 font-bold mb-1">SKILL</p>
                  <p className="text-sm text-gray-300">{selectedCard.skill.description}</p>
                </div>
              )}
              
              <div className="flex justify-center gap-6">
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-orange-500 flex items-center justify-center mx-auto mb-1">
                    <Sword className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg font-bold">{selectedCard.attack}</p>
                  <p className="text-xs text-gray-500">ATK</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-green-500 flex items-center justify-center mx-auto mb-1">
                    <Shield className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg font-bold">{selectedCard.defense}</p>
                  <p className="text-xs text-gray-500">DEF</p>
                </div>
                <div className="text-center">
                  <div className="w-10 h-10 rounded-full bg-red-500 flex items-center justify-center mx-auto mb-1">
                    <Heart className="w-5 h-5 text-white" />
                  </div>
                  <p className="text-lg font-bold">{selectedCard.hp}</p>
                  <p className="text-xs text-gray-500">HP</p>
                </div>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
