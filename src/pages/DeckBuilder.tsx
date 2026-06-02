import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useCollectionStore } from '@/stores/collectionStore';
import { ALL_CARDS, RARITY_COLORS } from '@/data/cards';
import type { GameCard, CardRarity, CardClass, CardFaction } from '@/types/game';
import { 
  ArrowLeft, Plus, Minus, Search, Filter, Save, Trash2, 
  Sword, Shield, Heart, Zap, Star, Sparkles, Package
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

const RARITIES: CardRarity[] = ['Common', 'Rare', 'Epic', 'Legendary', 'Mythic'];
const CLASSES: CardClass[] = ['Warrior', 'Mage', 'Assassin', 'Tank', 'Support', 'Dragon', 'Demon', 'Guardian', 'Beast', 'Celestial'];
const FACTIONS: CardFaction[] = ['Fire', 'Water', 'Earth', 'Wind', 'Light', 'Dark', 'Neutral'];

export default function DeckBuilder() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { ownedCards, decks, activeDeckId, createDeck, updateDeck, deleteDeck, setActiveDeck, getDeckById } = useCollectionStore();
  const [selectedDeckId, setSelectedDeckId] = useState(activeDeckId || 'default');
  const [currentDeck, setCurrentDeck] = useState<GameCard[]>([]);
  const [deckName, setDeckName] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [filterRarity, setFilterRarity] = useState<CardRarity | null>(null);
  const [filterClass, setFilterClass] = useState<CardClass | null>(null);
  const [filterFaction, setFilterFaction] = useState<CardFaction | null>(null);
  const [showSaveDialog, setShowSaveDialog] = useState(false);
  const [showNewDeck, setShowNewDeck] = useState(false);

  const ownedCardsList = useMemo(() => {
    return ownedCards.map(id => ALL_CARDS.find(c => c.id === id)!).filter(Boolean);
  }, [ownedCards]);

  const filteredCards = useMemo(() => {
    return ownedCardsList.filter(card => {
      if (searchQuery && !card.name.toLowerCase().includes(searchQuery.toLowerCase())) return false;
      if (filterRarity && card.rarity !== filterRarity) return false;
      if (filterClass && card.class !== filterClass) return false;
      if (filterFaction && card.faction !== filterFaction) return false;
      return true;
    });
  }, [ownedCardsList, searchQuery, filterRarity, filterClass, filterFaction]);

  const deckStats = useMemo(() => {
    if (currentDeck.length === 0) return { count: 0, avgMana: 0, avgAtk: 0, avgHp: 0 };
    return {
      count: currentDeck.length,
      avgMana: (currentDeck.reduce((s, c) => s + c.manaCost, 0) / currentDeck.length).toFixed(1),
      avgAtk: (currentDeck.reduce((s, c) => s + c.attack, 0) / currentDeck.length).toFixed(1),
      avgHp: (currentDeck.reduce((s, c) => s + c.hp, 0) / currentDeck.length).toFixed(1),
    };
  }, [currentDeck]);

  const addToDeck = (card: GameCard) => {
    if (currentDeck.length >= 30) return;
    // Max 3 copies
    const copies = currentDeck.filter(c => c.id === card.id).length;
    if (copies >= 3) return;
    setCurrentDeck([...currentDeck, card]);
  };

  const removeFromDeck = (index: number) => {
    setCurrentDeck(currentDeck.filter((_, i) => i !== index));
  };

  const handleSaveDeck = () => {
    if (!deckName.trim() || currentDeck.length === 0) return;
    const id = createDeck(deckName, currentDeck);
    setActiveDeck(id);
    setShowSaveDialog(false);
    setDeckName('');
  };

  const handleUpdateDeck = () => {
    if (selectedDeckId && currentDeck.length > 0) {
      updateDeck(selectedDeckId, { cards: currentDeck });
    }
  };

  const manaCurve = useMemo(() => {
    const curve = Array(11).fill(0);
    currentDeck.forEach(c => {
      curve[Math.min(c.manaCost, 10)]++;
    });
    return curve;
  }, [currentDeck]);

  return (
    <div className="min-h-screen bg-[#0f0f1a] text-white">
      {/* Header */}
      <div className="flex items-center justify-between p-4 border-b border-white/10">
        <button onClick={() => setScreen('main_menu')} className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
          <span>Back</span>
        </button>
        <h1 className="game-title text-2xl text-yellow-400">DECK BUILDER</h1>
        <div className="flex gap-2">
          <Button onClick={() => setShowSaveDialog(true)} className="btn-game text-xs px-3 py-1.5">
            <Save className="w-3 h-3 mr-1" /> New
          </Button>
          <Button onClick={handleUpdateDeck} className="btn-secondary-game text-xs px-3 py-1.5">
            <Sparkles className="w-3 h-3 mr-1" /> Save
          </Button>
        </div>
      </div>

      <div className="flex h-[calc(100vh-73px)]">
        {/* Left: Card Collection */}
        <div className="flex-1 p-4 overflow-auto">
          {/* Search & Filters */}
          <div className="mb-4 space-y-3">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
              <Input
                placeholder="Search cards..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-white/5 border-white/10 text-white"
              />
            </div>
            
            <div className="flex gap-2 flex-wrap">
              <select 
                value={filterRarity || ''} 
                onChange={(e) => setFilterRarity(e.target.value as CardRarity || null)}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
              >
                <option value="">All Rarities</option>
                {RARITIES.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
              <select 
                value={filterClass || ''} 
                onChange={(e) => setFilterClass(e.target.value as CardClass || null)}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
              >
                <option value="">All Classes</option>
                {CLASSES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
              <select 
                value={filterFaction || ''} 
                onChange={(e) => setFilterFaction(e.target.value as CardFaction || null)}
                className="bg-white/5 border border-white/10 rounded-lg px-3 py-1.5 text-sm text-white"
              >
                <option value="">All Factions</option>
                {FACTIONS.map(f => <option key={f} value={f}>{f}</option>)}
              </select>
            </div>
          </div>

          {/* Cards Grid */}
          <div className="grid grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3">
            {filteredCards.map((card) => {
              const copiesInDeck = currentDeck.filter(c => c.id === card.id).length;
              const canAdd = currentDeck.length < 30 && copiesInDeck < 3;
              
              return (
                <motion.button
                  key={card.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => canAdd && addToDeck(card)}
                  disabled={!canAdd}
                  className={`relative rounded-lg border-2 overflow-hidden transition-all ${
                    canAdd ? 'opacity-100' : 'opacity-40'
                  }`}
                  style={{ borderColor: RARITY_COLORS[card.rarity] }}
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
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40" />
                    
                    <div className="absolute top-0.5 left-0.5 w-5 h-5 rounded-full bg-blue-500 flex items-center justify-center text-[10px] font-bold">
                      {card.manaCost}
                    </div>
                    
                    <div className="absolute bottom-4 left-0 right-0 text-center">
                      <p className="text-[10px] text-white font-bold truncate px-1">{card.name}</p>
                    </div>
                    
                    <div className="absolute bottom-0.5 left-0.5 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center text-[10px] font-bold">
                      {card.attack}
                    </div>
                    <div className="absolute bottom-0.5 right-0.5 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-[10px] font-bold">
                      {card.hp}
                    </div>
                    
                    {copiesInDeck > 0 && (
                      <div className="absolute top-0.5 right-0.5 bg-yellow-500 text-black text-[10px] font-bold px-1.5 rounded-full">
                        {copiesInDeck}/3
                      </div>
                    )}
                  </div>
                </motion.button>
              );
            })}
          </div>
        </div>

        {/* Right: Current Deck */}
        <div className="w-80 bg-black/40 border-l border-white/10 p-4 flex flex-col">
          <h2 className="text-lg font-bold text-yellow-400 mb-3">Current Deck ({deckStats.count}/30)</h2>
          
          {/* Stats */}
          <div className="grid grid-cols-3 gap-2 mb-3 text-center">
            <div className="bg-white/5 rounded-lg p-2">
              <Zap className="w-4 h-4 text-blue-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Avg Mana</p>
              <p className="text-sm font-bold">{deckStats.avgMana}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <Sword className="w-4 h-4 text-orange-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Avg ATK</p>
              <p className="text-sm font-bold">{deckStats.avgAtk}</p>
            </div>
            <div className="bg-white/5 rounded-lg p-2">
              <Heart className="w-4 h-4 text-red-400 mx-auto mb-1" />
              <p className="text-xs text-gray-400">Avg HP</p>
              <p className="text-sm font-bold">{deckStats.avgHp}</p>
            </div>
          </div>
          
          {/* Mana Curve */}
          <div className="mb-3">
            <p className="text-xs text-gray-400 mb-1">Mana Curve</p>
            <div className="flex items-end gap-0.5 h-16">
              {manaCurve.map((count, i) => (
                <div key={i} className="flex-1 flex flex-col items-center">
                  <div 
                    className="w-full bg-blue-500/60 rounded-t"
                    style={{ height: `${Math.max(count * 8, 4)}px` }}
                  />
                  <span className="text-[8px] text-gray-500">{i}</span>
                </div>
              ))}
            </div>
          </div>
          
          {/* Deck List */}
          <div className="flex-1 overflow-auto space-y-1">
            {currentDeck.map((card, index) => (
              <motion.div
                key={`${card.id}_${index}`}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors group"
              >
                <div 
                  className="w-8 h-10 rounded bg-cover bg-center flex-shrink-0"
                  style={{ 
                    backgroundImage: card.image ? `url(${card.image})` : 'none',
                    backgroundColor: card.image ? 'transparent' : RARITY_COLORS[card.rarity] + '44'
                  }}
                />
                <div className="flex-1 min-w-0">
                  <p className="text-xs font-bold truncate">{card.name}</p>
                  <p className="text-[10px] text-gray-400">{card.manaCost} Mana | {card.attack}/{card.hp}</p>
                </div>
                <button 
                  onClick={() => removeFromDeck(index)}
                  className="opacity-0 group-hover:opacity-100 p-1 rounded hover:bg-red-500/20 transition-all"
                >
                  <Trash2 className="w-3 h-3 text-red-400" />
                </button>
              </motion.div>
            ))}
          </div>
          
          {/* Existing Decks */}
          <div className="mt-3 pt-3 border-t border-white/10">
            <p className="text-xs text-gray-400 mb-2">Your Decks</p>
            <div className="space-y-1">
              {decks.map(deck => (
                <button
                  key={deck.id}
                  onClick={() => {
                    setSelectedDeckId(deck.id);
                    setCurrentDeck(deck.cards);
                    setActiveDeck(deck.id);
                  }}
                  className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-all ${
                    selectedDeckId === deck.id 
                      ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' 
                      : 'bg-white/5 text-gray-400 hover:bg-white/10'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span>{deck.name}</span>
                    <span className="text-xs">{deck.cards.length} cards</span>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Save Dialog */}
      <Dialog open={showSaveDialog} onOpenChange={setShowSaveDialog}>
        <DialogContent className="bg-[#1a1a2e] border-yellow-500/30 text-white">
          <DialogHeader>
            <DialogTitle className="game-title text-xl text-yellow-400">Save New Deck</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 mt-4">
            <Input
              placeholder="Deck name..."
              value={deckName}
              onChange={(e) => setDeckName(e.target.value)}
              className="bg-white/5 border-white/10 text-white"
            />
            <p className="text-sm text-gray-400">Cards: {currentDeck.length}/30</p>
            <div className="flex gap-2">
              <Button onClick={handleSaveDeck} disabled={!deckName.trim() || currentDeck.length === 0} className="btn-game flex-1">
                Save
              </Button>
              <Button onClick={() => setShowSaveDialog(false)} className="btn-secondary-game flex-1">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
