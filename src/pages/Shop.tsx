import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { useCollectionStore } from '@/stores/collectionStore';
import { SHOP_PACKS } from '@/data/shop';
import { ALL_CARDS, RARITY_COLORS } from '@/data/cards';
import type { GameCard } from '@/types/game';
import { 
  ArrowLeft, Coins, Gem, Package, Sparkles, Star, 
  ShoppingBag, Lock, ChevronRight, X
} from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Dialog, DialogContent, DialogHeader, DialogTitle } from '@/components/ui/dialog';

export default function Shop() {
  const setScreen = useGameStore((s) => s.setScreen);
  const { user, addGold, addGems } = useAuthStore();
  const { openPack } = useCollectionStore();
  const [openingPack, setOpeningPack] = useState<string | null>(null);
  const [revealedCards, setRevealedCards] = useState<GameCard[]>([]);
  const [showCards, setShowCards] = useState(false);
  const [currentRevealIndex, setCurrentRevealIndex] = useState(0);
  const [error, setError] = useState('');

  const handleBuyPack = (pack: typeof SHOP_PACKS[0]) => {
    setError('');
    const currency = pack.currency;
    const hasEnough = currency === 'gold' 
      ? (user?.gold || 0) >= pack.price
      : (user?.gems || 0) >= pack.price;
    
    if (!hasEnough) {
      setError(`Not enough ${currency}!`);
      return;
    }

    // Deduct currency
    if (currency === 'gold') {
      addGold(-pack.price);
    } else {
      addGems(-pack.price);
    }

    // Open pack
    const cards = openPack(pack.guaranteedRarity, pack.cardCount);
    setOpeningPack(pack.id);
    setRevealedCards(cards);
    setCurrentRevealIndex(0);
    setShowCards(true);
  };

  const handleRevealNext = () => {
    if (currentRevealIndex < revealedCards.length - 1) {
      setCurrentRevealIndex(prev => prev + 1);
    } else {
      setShowCards(false);
      setOpeningPack(null);
      setRevealedCards([]);
      setCurrentRevealIndex(0);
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
        <h1 className="game-title text-2xl text-yellow-400">SHOP</h1>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full">
            <Coins className="w-4 h-4 text-yellow-400" />
            <span className="text-yellow-400 font-bold text-sm">{user?.gold || 0}</span>
          </div>
          <div className="flex items-center gap-1.5 bg-black/40 px-3 py-1.5 rounded-full">
            <Gem className="w-4 h-4 text-blue-400" />
            <span className="text-blue-400 font-bold text-sm">{user?.gems || 0}</span>
          </div>
        </div>
      </div>

      {/* Error */}
      {error && (
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="mx-4 mt-4 p-3 rounded-lg bg-red-500/20 border border-red-500/30 text-red-400 text-sm text-center"
        >
          {error}
        </motion.div>
      )}

      {/* Packs */}
      <div className="max-w-4xl mx-auto p-6">
        <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
          <Package className="w-5 h-5 text-yellow-400" />
          Card Packs
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {SHOP_PACKS.map((pack, index) => {
            const canAfford = pack.currency === 'gold' 
              ? (user?.gold || 0) >= pack.price
              : (user?.gems || 0) >= pack.price;
            
            return (
              <motion.div
                key={pack.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ scale: 1.02 }}
                className="relative rounded-xl overflow-hidden"
                style={{
                  background: `linear-gradient(135deg, ${
                    pack.guaranteedRarity === 'Common' ? 'rgba(156,163,175,0.15)' :
                    pack.guaranteedRarity === 'Rare' ? 'rgba(59,130,246,0.15)' :
                    pack.guaranteedRarity === 'Epic' ? 'rgba(168,85,247,0.15)' :
                    'rgba(234,179,8,0.15)'
                  }, transparent)`,
                  border: `1px solid ${
                    pack.guaranteedRarity === 'Common' ? 'rgba(156,163,175,0.3)' :
                    pack.guaranteedRarity === 'Rare' ? 'rgba(59,130,246,0.3)' :
                    pack.guaranteedRarity === 'Epic' ? 'rgba(168,85,247,0.3)' :
                    'rgba(234,179,8,0.3)'
                  }`,
                }}
              >
                <div className="p-5">
                  {/* Pack Visual */}
                  <div className="flex justify-center mb-4">
                    <div 
                      className="w-24 h-32 rounded-lg flex items-center justify-center relative"
                      style={{
                        background: `linear-gradient(135deg, ${
                          pack.guaranteedRarity === 'Common' ? '#6B7280' :
                          pack.guaranteedRarity === 'Rare' ? '#3B82F6' :
                          pack.guaranteedRarity === 'Epic' ? '#A855F7' :
                          '#EAB308'
                        }, ${
                          pack.guaranteedRarity === 'Common' ? '#4B5563' :
                          pack.guaranteedRarity === 'Rare' ? '#2563EB' :
                          pack.guaranteedRarity === 'Epic' ? '#7C3AED' :
                          '#CA8A04'
                        })`,
                        boxShadow: `0 0 30px ${
                          pack.guaranteedRarity === 'Common' ? 'rgba(107,114,128,0.3)' :
                          pack.guaranteedRarity === 'Rare' ? 'rgba(59,130,246,0.3)' :
                          pack.guaranteedRarity === 'Epic' ? 'rgba(168,85,247,0.3)' :
                          'rgba(234,179,8,0.3)'
                        }`,
                      }}
                    >
                      <Package className="w-10 h-10 text-white/80" />
                      <div className="absolute -top-1 -right-1 w-6 h-6 rounded-full bg-yellow-400 flex items-center justify-center text-xs font-bold text-gray-900">
                        {pack.cardCount}
                      </div>
                    </div>
                  </div>
                  
                  <h3 className="text-lg font-bold text-white text-center mb-1">{pack.name}</h3>
                  <p className="text-sm text-gray-400 text-center mb-3">{pack.description}</p>
                  
                  <div className="flex items-center justify-center gap-2 mb-3">
                    <span 
                      className="px-2 py-0.5 rounded-full text-xs font-bold"
                      style={{ 
                        backgroundColor: RARITY_COLORS[pack.guaranteedRarity] + '33',
                        color: RARITY_COLORS[pack.guaranteedRarity]
                      }}
                    >
                      {pack.guaranteedRarity} Guaranteed
                    </span>
                  </div>
                  
                  <Button
                    onClick={() => handleBuyPack(pack)}
                    disabled={!canAfford}
                    className={`w-full py-2.5 rounded-lg font-bold transition-all ${
                      canAfford 
                        ? 'btn-game' 
                        : 'bg-gray-700 text-gray-500 cursor-not-allowed'
                    }`}
                  >
                    {pack.currency === 'gold' ? (
                      <><Coins className="w-4 h-4 mr-1" /> {pack.price} Gold</>
                    ) : (
                      <><Gem className="w-4 h-4 mr-1" /> {pack.price} Gems</>
                    )}
                  </Button>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Gem Packages */}
        <h2 className="text-lg font-bold text-white mt-8 mb-4 flex items-center gap-2">
          <Gem className="w-5 h-5 text-blue-400" />
          Buy Gems
        </h2>
        
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
          {[
            { amount: 100, price: '$0.99', bonus: 0, color: 'from-gray-600 to-gray-700' },
            { amount: 550, price: '$4.99', bonus: 50, color: 'from-blue-600 to-blue-700' },
            { amount: 1200, price: '$9.99', bonus: 200, color: 'from-purple-600 to-purple-700' },
            { amount: 3500, price: '$24.99', bonus: 1000, color: 'from-yellow-600 to-yellow-700' },
            { amount: 8000, price: '$49.99', bonus: 3000, color: 'from-red-600 to-red-700' },
          ].map((pkg, index) => (
            <motion.button
              key={pkg.amount}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: index * 0.05 }}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => addGems(pkg.amount)}
              className={`rounded-xl p-4 bg-gradient-to-br ${pkg.color} relative overflow-hidden`}
            >
              <div className="text-center">
                <Gem className="w-6 h-6 text-blue-300 mx-auto mb-2" />
                <p className="text-lg font-bold text-white">{pkg.amount + pkg.bonus}</p>
                <p className="text-xs text-white/70">Gems</p>
                {pkg.bonus > 0 && (
                  <p className="text-xs text-yellow-300 mt-1">+{pkg.bonus} bonus</p>
                )}
                <p className="text-sm font-bold text-white mt-2">{pkg.price}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>

      {/* Card Reveal Dialog */}
      <Dialog open={showCards} onOpenChange={() => { setShowCards(false); setRevealedCards([]); setCurrentRevealIndex(0); }}>
        <DialogContent className="bg-[#1a1a2e] border-yellow-500/30 text-white max-w-lg">
          <DialogHeader>
            <DialogTitle className="game-title text-2xl text-yellow-400 text-center">
              Pack Opening!
            </DialogTitle>
          </DialogHeader>
          
          <div className="mt-4">
            <AnimatePresence mode="wait">
              {revealedCards[currentRevealIndex] && (
                <motion.div
                  key={currentRevealIndex}
                  initial={{ rotateY: 180, opacity: 0, scale: 0.5 }}
                  animate={{ rotateY: 0, opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  transition={{ duration: 0.5, type: 'spring' }}
                  className="text-center"
                >
                  <p className="text-sm text-gray-400 mb-2">
                    Card {currentRevealIndex + 1} of {revealedCards.length}
                  </p>
                  
                  <motion.div
                    animate={{ 
                      boxShadow: [
                        `0 0 20px ${RARITY_COLORS[revealedCards[currentRevealIndex].rarity]}44`,
                        `0 0 40px ${RARITY_COLORS[revealedCards[currentRevealIndex].rarity]}66`,
                        `0 0 20px ${RARITY_COLORS[revealedCards[currentRevealIndex].rarity]}44`,
                      ]
                    }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                    className="w-48 mx-auto rounded-xl overflow-hidden mb-4"
                    style={{ border: `3px solid ${RARITY_COLORS[revealedCards[currentRevealIndex].rarity]}` }}
                  >
                    <div className="aspect-[3/4] relative">
                      {revealedCards[currentRevealIndex].image ? (
                        <img 
                          src={revealedCards[currentRevealIndex].image} 
                          alt={revealedCards[currentRevealIndex].name}
                          className="w-full h-full object-cover"
                        />
                      ) : (
                        <div 
                          className="w-full h-full flex items-center justify-center"
                          style={{ background: `linear-gradient(135deg, ${RARITY_COLORS[revealedCards[currentRevealIndex].rarity]}44, ${RARITY_COLORS[revealedCards[currentRevealIndex].rarity]}22)` }}
                        >
                          <Star className="w-16 h-16" style={{ color: RARITY_COLORS[revealedCards[currentRevealIndex].rarity] }} />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                      
                      <div className="absolute bottom-2 left-0 right-0 text-center">
                        <p className="text-white font-bold text-sm">{revealedCards[currentRevealIndex].name}</p>
                        <p className="text-xs" style={{ color: RARITY_COLORS[revealedCards[currentRevealIndex].rarity] }}>
                          {revealedCards[currentRevealIndex].rarity}
                        </p>
                      </div>
                    </div>
                  </motion.div>
                  
                  <Button onClick={handleRevealNext} className="btn-game">
                    {currentRevealIndex < revealedCards.length - 1 ? 'Next Card' : 'Done'}
                  </Button>
                </motion.div>
              )}
            </AnimatePresence>
            
            {/* All revealed cards preview */}
            <div className="flex justify-center gap-2 mt-4">
              {revealedCards.map((card, i) => (
                <div 
                  key={i}
                  className={`w-8 h-10 rounded border ${i <= currentRevealIndex ? 'opacity-100' : 'opacity-30'}`}
                  style={{ borderColor: RARITY_COLORS[card.rarity] }}
                />
              ))}
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
