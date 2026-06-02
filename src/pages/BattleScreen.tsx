import { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useGameStore } from '@/stores/gameStore';
import { useAuthStore } from '@/stores/authStore';
import { useCollectionStore } from '@/stores/collectionStore';
import type { GameCard, BoardUnit, StatusEffect, BattleState, AIDifficulty } from '@/types/game';
import { ALL_CARDS } from '@/data/cards';
import { 
  Pause, Play, Home, RotateCcw, Settings, Heart, Swords, 
  Shield, Zap, Snowflake, Flame, Skull, Star, ChevronRight,
  Volume2, VolumeX
} from 'lucide-react';
import { Button } from '@/components/ui/button';

// ===== BATTLE LOGIC =====

const createBoardUnit = (card: GameCard, row: number, col: number, owner: 'player' | 'enemy'): BoardUnit => ({
  instanceId: `${card.id}_${Date.now()}_${Math.random()}`,
  card,
  row,
  col,
  owner,
  currentHp: card.hp,
  currentAtk: card.attack,
  currentDef: card.defense,
  statusEffects: [],
  hasAttacked: false,
  isStunned: false,
});

const processStatusEffects = (unit: BoardUnit): BoardUnit => {
  let newHp = unit.currentHp;
  let isStunned = false;
  
  const remainingEffects: StatusEffect[] = [];
  
  for (const effect of unit.statusEffects) {
    if (effect.type === 'burn') {
      newHp -= effect.value;
    } else if (effect.type === 'poison') {
      newHp -= effect.value;
    } else if (effect.type === 'stun') {
      isStunned = true;
    } else if (effect.type === 'regenerate') {
      newHp = Math.min(newHp + effect.value, unit.card.maxHp);
    }
    
    if (effect.duration > 1) {
      remainingEffects.push({ ...effect, duration: effect.duration - 1 });
    }
  }
  
  return { ...unit, currentHp: Math.max(0, newHp), statusEffects: remainingEffects, isStunned };
};

const getDamage = (attacker: BoardUnit, defender: BoardUnit): number => {
  const baseDamage = Math.max(1, attacker.currentAtk - defender.currentDef);
  return baseDamage;
};

// AI Logic
const getAIMove = (battleState: BattleState, difficulty: AIDifficulty): { card: GameCard; row: number; col: number } | null => {
  const hand = battleState.enemyDeck.slice(0, 3);
  if (hand.length === 0) return null;
  
  const playableCards = hand.filter(c => c.manaCost <= battleState.enemyEnergy);
  if (playableCards.length === 0) return null;
  
  // Find empty spots in enemy deployment zone (rows 0-1)
  const emptySpots: { row: number; col: number }[] = [];
  for (let r = 0; r < 2; r++) {
    for (let c = 0; c < 5; c++) {
      if (!battleState.board[r][c]) {
        emptySpots.push({ row: r, col: c });
      }
    }
  }
  
  if (emptySpots.length === 0) return null;
  
  // AI Strategy based on difficulty
  let selectedCard: GameCard;
  
  if (difficulty === 'Easy') {
    // Random card, random spot
    selectedCard = playableCards[Math.floor(Math.random() * playableCards.length)];
    const spot = emptySpots[Math.floor(Math.random() * emptySpots.length)];
    return { card: selectedCard, row: spot.row, col: spot.col };
  }
  
  // Sort by value (ATK + HP)
  const sortedCards = [...playableCards].sort((a, b) => {
    const valueA = a.attack + a.hp + (difficulty === 'Nightmare' ? a.manaCost * 2 : 0);
    const valueB = b.attack + b.hp + (difficulty === 'Nightmare' ? b.manaCost * 2 : 0);
    return valueB - valueA;
  });
  
  selectedCard = sortedCards[0];
  
  // Choose spot: prefer columns where player has units (to attack)
  const playerCols = new Set<number>();
  for (let r = 3; r < 5; r++) {
    for (let c = 0; c < 5; c++) {
      if (battleState.board[r][c]) playerCols.add(c);
    }
  }
  
  let spot = emptySpots[Math.floor(Math.random() * emptySpots.length)];
  
  if (difficulty === 'Hard' || difficulty === 'Nightmare') {
    // Try to match player columns
    const matchingSpots = emptySpots.filter(s => playerCols.has(s.col));
    if (matchingSpots.length > 0) {
      spot = matchingSpots[Math.floor(Math.random() * matchingSpots.length)];
    }
  }
  
  return { card: selectedCard, row: spot.row, col: spot.col };
};

// ===== COMPONENT =====

export default function BattleScreen() {
  const { battleState, setScreen, endBattle, isPaused, togglePause } = useGameStore();
  const { user, addWin, addLoss, addGold, addXp } = useAuthStore();
  const [localBoard, setLocalBoard] = useState<(BoardUnit | null)[][]>(Array(5).fill(null).map(() => Array(5).fill(null)));
  const [playerHand, setPlayerHand] = useState<GameCard[]>([]);
  const [playerDeck, setPlayerDeck] = useState<GameCard[]>([]);
  const [enemyDeck, setEnemyDeck] = useState<GameCard[]>([]);
  const [selectedCard, setSelectedCard] = useState<GameCard | null>(null);
  const [playerEnergy, setPlayerEnergy] = useState(1);
  const [playerMaxEnergy, setPlayerMaxEnergy] = useState(1);
  const [enemyEnergy, setEnemyEnergy] = useState(1);
  const [enemyMaxEnergy, setEnemyMaxEnergy] = useState(1);
  const [turn, setTurn] = useState(1);
  const [phase, setPhase] = useState<'draw' | 'main' | 'combat' | 'end' | 'victory' | 'defeat'>('draw');
  const [playerHeroHp, setPlayerHeroHp] = useState(30);
  const [enemyHeroHp, setEnemyHeroHp] = useState(30);
  const [combatLog, setCombatLog] = useState<string[]>(['Battle begins!']);
  const [isPlayerTurn, setIsPlayerTurn] = useState(true);
  const [hoveredCell, setHoveredCell] = useState<{ row: number; col: number } | null>(null);
  const [damageNumbers, setDamageNumbers] = useState<{ id: string; value: number; x: number; y: number; isHeal: boolean }[]>([]);
  const [animatingUnits, setAnimatingUnits] = useState<Set<string>>(new Set());
  const [showVictory, setShowVictory] = useState(false);
  const [showDefeat, setShowDefeat] = useState(false);
  const [shakeScreen, setShakeScreen] = useState(false);
  const difficulty = battleState?.difficulty || 'Normal';
  const logEndRef = useRef<HTMLDivElement>(null);

  // Initialize battle
  useEffect(() => {
    if (!battleState) return;
    
    const shuffled = [...(useCollectionStore.getState().getActiveDeck())].sort(() => Math.random() - 0.5);
    const hand = shuffled.slice(0, 3);
    const deck = shuffled.slice(3);
    
    // Create enemy deck
    let enemyCards: GameCard[] = [];
    if (difficulty === 'Easy') {
      enemyCards = ALL_CARDS.filter(c => c.manaCost <= 3).slice(0, 25);
    } else if (difficulty === 'Normal') {
      enemyCards = ALL_CARDS.filter(c => c.rarity !== 'Mythic').slice(0, 28);
    } else if (difficulty === 'Hard') {
      enemyCards = ALL_CARDS.filter(c => c.manaCost >= 2).slice(0, 30);
    } else {
      enemyCards = ALL_CARDS.filter(c => c.rarity === 'Epic' || c.rarity === 'Legendary' || c.rarity === 'Mythic').slice(0, 30);
    }
    
    setPlayerHand(hand);
    setPlayerDeck(deck);
    setEnemyDeck(enemyCards.sort(() => Math.random() - 0.5));
    setPlayerHeroHp(battleState.playerHero.maxHp);
    setEnemyHeroHp(battleState.enemyHero.maxHp);
    setPhase('main');
    setTurn(1);
    setPlayerEnergy(1);
    setPlayerMaxEnergy(1);
    setEnemyEnergy(1);
    setEnemyMaxEnergy(1);
    setCombatLog(['Battle begins! Turn 1']);
  }, [battleState, difficulty]);

  // Auto-scroll combat log
  useEffect(() => {
    logEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [combatLog]);

  const addLog = (msg: string) => {
    setCombatLog(prev => [...prev.slice(-20), msg]);
  };

  const addDamageNumber = (value: number, x: number, y: number, isHeal = false) => {
    const id = `dmg_${Date.now()}_${Math.random()}`;
    setDamageNumbers(prev => [...prev, { id, value, x, y, isHeal }]);
    setTimeout(() => {
      setDamageNumbers(prev => prev.filter(d => d.id !== id));
    }, 1000);
  };

  const handleCardSelect = (card: GameCard) => {
    if (phase !== 'main' || !isPlayerTurn) return;
    if (card.manaCost > playerEnergy) {
      addLog('Not enough energy!');
      return;
    }
    setSelectedCard(selectedCard?.id === card.id ? null : card);
  };

  const handleCellClick = (row: number, col: number) => {
    if (!selectedCard || phase !== 'main' || !isPlayerTurn) return;
    if (row < 3 || row > 4) {
      addLog('Can only deploy in your zone!');
      return;
    }
    if (localBoard[row][col]) {
      addLog('Cell is occupied!');
      return;
    }

    // Play card
    const newBoard = localBoard.map(r => [...r]);
    const unit = createBoardUnit(selectedCard, row, col, 'player');
    newBoard[row][col] = unit;
    
    setLocalBoard(newBoard);
    setPlayerHand(prev => prev.filter(c => c.id !== selectedCard.id));
    setPlayerEnergy(prev => prev - selectedCard.manaCost);
    setSelectedCard(null);
    addLog(`Summoned ${selectedCard.name}`);

    // Apply on-summon skills
    if (selectedCard.skill.trigger === 'on_summon') {
      applySkillEffect(unit, selectedCard.skill, newBoard, row, col);
    }
  };

  const applySkillEffect = (unit: BoardUnit, skill: GameCard['skill'], board: (BoardUnit | null)[][], row: number, col: number) => {
    if (skill.type === 'heal' && skill.trigger === 'on_summon') {
      setPlayerHeroHp(prev => Math.min(prev + skill.value, 30));
      addLog(`${unit.card.name} heals ${skill.value} HP`);
    } else if (skill.type === 'aoe' && skill.trigger === 'on_summon') {
      // Damage all enemy units
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          const target = board[r][c];
          if (target && target.owner === 'enemy') {
            target.currentHp -= skill.value;
            addDamageNumber(skill.value, c * 20 + 10, r * 20 + 10);
          }
        }
      }
      addLog(`${unit.card.name} deals ${skill.value} AoE damage`);
    }
  };

  const handleEndTurn = () => {
    if (phase !== 'main' || !isPlayerTurn) return;
    setPhase('combat');
    setSelectedCard(null);
  };

  // Combat Phase
  useEffect(() => {
    if (phase !== 'combat') return;
    
    const runCombat = async () => {
      addLog('--- Combat Phase ---');
      
      const newBoard = localBoard.map(r => [...r]);
      
      // Process attacks: Player units attack first (rows 3-4, left to right)
      for (let r = 3; r <= 4; r++) {
        for (let c = 0; c < 5; c++) {
          const attacker = newBoard[r][c];
          if (!attacker || attacker.isStunned) continue;
          
          // Find target in same column (enemy rows 0-1)
          let targetRow = -1;
          for (let tr = 0; tr <= 1; tr++) {
            if (newBoard[tr][c]) {
              targetRow = tr;
              break;
            }
          }
          
          if (targetRow >= 0) {
            const defender = newBoard[targetRow][c]!;
            const dmg = getDamage(attacker, defender);
            defender.currentHp -= dmg;
            addDamageNumber(dmg, c * 20 + 50, targetRow * 20 + 10);
            addLog(`${attacker.card.name} deals ${dmg} to ${defender.card.name}`);
            
            // Counter-attack if defender survives
            if (defender.currentHp > 0 && !defender.isStunned) {
              const counterDmg = getDamage(defender, attacker);
              attacker.currentHp -= counterDmg;
              addDamageNumber(counterDmg, c * 20 + 50, r * 20 + 10);
              addLog(`${defender.card.name} counters for ${counterDmg}`);
            }
          } else {
            // Attack enemy hero
            const heroDmg = attacker.currentAtk;
            setEnemyHeroHp(prev => {
              const newHp = prev - heroDmg;
              if (newHp <= 0) {
                setTimeout(() => handleVictory(), 500);
              }
              return Math.max(0, newHp);
            });
            setShakeScreen(true);
            setTimeout(() => setShakeScreen(false), 300);
            addDamageNumber(heroDmg, 250, 20);
            addLog(`${attacker.card.name} attacks hero for ${heroDmg}`);
          }
          
          // Apply on-hit effects
          if (targetRow >= 0 && attacker.card.skill.trigger === 'on_hit') {
            const defender = newBoard[targetRow][c];
            if (defender) {
              if (attacker.card.skill.type === 'burn') {
                defender.statusEffects.push({ type: 'burn', value: attacker.card.skill.value, duration: 2 });
                addLog(`${defender.card.name} is burned!`);
              } else if (attacker.card.skill.type === 'freeze') {
                defender.statusEffects.push({ type: 'stun', value: 0, duration: 1 });
                defender.isStunned = true;
                addLog(`${defender.card.name} is frozen!`);
              } else if (attacker.card.skill.type === 'poison') {
                defender.statusEffects.push({ type: 'poison', value: attacker.card.skill.value, duration: 3 });
                addLog(`${defender.card.name} is poisoned!`);
              }
            }
          }
        }
      }
      
      // Remove dead units
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (newBoard[r][c] && newBoard[r][c]!.currentHp <= 0) {
            addLog(`${newBoard[r][c]!.card.name} destroyed!`);
            newBoard[r][c] = null;
          }
        }
      }
      
      setLocalBoard(newBoard);
      
      // Process status effects
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (newBoard[r][c]) {
            newBoard[r][c] = processStatusEffects(newBoard[r][c]!);
          }
        }
      }
      
      // Remove dead units after status effects
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (newBoard[r][c] && newBoard[r][c]!.currentHp <= 0) {
            newBoard[r][c] = null;
          }
        }
      }
      
      setLocalBoard(newBoard);
      
      setTimeout(() => {
        startEnemyTurn();
      }, 800);
    };
    
    runCombat();
  }, [phase]);

  const startEnemyTurn = () => {
    setIsPlayerTurn(false);
    
    // Increment enemy energy
    const newMaxEnergy = Math.min(10, enemyMaxEnergy + 1);
    setEnemyMaxEnergy(newMaxEnergy);
    setEnemyEnergy(newMaxEnergy);
    
    // Enemy AI plays cards
    setTimeout(() => {
      setLocalBoard(prev => {
        const newBoard = prev.map(r => [...r]);
        let currentEnergy = newMaxEnergy;
        
        // Try to play up to 2 cards
        for (let i = 0; i < 2; i++) {
          const availableCards = enemyDeck.filter(c => c.manaCost <= currentEnergy);
          if (availableCards.length === 0) break;
          
          // Find empty spots
          const spots: { row: number; col: number }[] = [];
          for (let r = 0; r < 2; r++) {
            for (let c = 0; c < 5; c++) {
              if (!newBoard[r][c]) spots.push({ row: r, col: c });
            }
          }
          
          if (spots.length === 0) break;
          
          // Pick best card
          const sorted = [...availableCards].sort((a, b) => (b.attack + b.hp) - (a.attack + a.hp));
          const card = sorted[0];
          const spot = spots[Math.floor(Math.random() * spots.length)];
          
          const unit = createBoardUnit(card, spot.row, spot.col, 'enemy');
          newBoard[spot.row][spot.col] = unit;
          currentEnergy -= card.manaCost;
          
          // Remove from deck
          setEnemyDeck(prev => prev.filter(c => c.id !== card.id));
          addLog(`Enemy summons ${card.name}`);
        }
        
        setEnemyEnergy(currentEnergy);
        return newBoard;
      });
      
      // Enemy combat
      setTimeout(() => runEnemyCombat(), 1000);
    }, 500);
  };

  const runEnemyCombat = () => {
    addLog('--- Enemy Combat ---');
    
    setLocalBoard(prev => {
      const newBoard = prev.map(r => [...r]);
      
      // Enemy units attack (rows 0-1)
      for (let r = 0; r <= 1; r++) {
        for (let c = 0; c < 5; c++) {
          const attacker = newBoard[r][c];
          if (!attacker || attacker.isStunned) continue;
          
          // Find target in player zone
          let targetRow = -1;
          for (let tr = 3; tr <= 4; tr++) {
            if (newBoard[tr][c]) {
              targetRow = tr;
              break;
            }
          }
          
          if (targetRow >= 0) {
            const defender = newBoard[targetRow][c]!;
            const dmg = getDamage(attacker, defender);
            defender.currentHp -= dmg;
            addDamageNumber(dmg, c * 20 + 50, targetRow * 20 + 10);
            addLog(`Enemy ${attacker.card.name} deals ${dmg} to ${defender.card.name}`);
            
            if (defender.currentHp > 0 && !defender.isStunned) {
              const counterDmg = getDamage(defender, attacker);
              attacker.currentHp -= counterDmg;
              addDamageNumber(counterDmg, c * 20 + 50, r * 20 + 10);
            }
          } else {
            const heroDmg = attacker.currentAtk;
            setPlayerHeroHp(prev => {
              const newHp = prev - heroDmg;
              if (newHp <= 0) {
                setTimeout(() => handleDefeat(), 500);
              }
              return Math.max(0, newHp);
            });
            setShakeScreen(true);
            setTimeout(() => setShakeScreen(false), 300);
            addDamageNumber(heroDmg, 250, 280);
            addLog(`Enemy ${attacker.card.name} attacks hero for ${heroDmg}`);
          }
        }
      }
      
      // Remove dead units
      for (let r = 0; r < 5; r++) {
        for (let c = 0; c < 5; c++) {
          if (newBoard[r][c] && newBoard[r][c]!.currentHp <= 0) {
            addLog(`${newBoard[r][c]!.card.name} destroyed!`);
            newBoard[r][c] = null;
          }
        }
      }
      
      return newBoard;
    });
    
    setTimeout(() => startNewTurn(), 1000);
  };

  const startNewTurn = () => {
    const newTurn = turn + 1;
    setTurn(newTurn);
    
    // Draw card
    setPlayerDeck(prev => {
      if (prev.length > 0) {
        const drawn = prev[0];
        setPlayerHand(h => [...h, drawn]);
        addLog(`Drew ${drawn.name}`);
        return prev.slice(1);
      }
      return prev;
    });
    
    // Increment energy
    const newMaxEnergy = Math.min(10, playerMaxEnergy + 1);
    setPlayerMaxEnergy(newMaxEnergy);
    setPlayerEnergy(newMaxEnergy);
    
    setIsPlayerTurn(true);
    setPhase('main');
    addLog(`--- Turn ${newTurn} ---`);
  };

  const handleVictory = () => {
    setPhase('victory');
    setShowVictory(true);
    addWin();
    addGold(100);
    addXp(50);
    addLog('Victory!');
  };

  const handleDefeat = () => {
    setPhase('defeat');
    setShowDefeat(true);
    addLoss();
    addXp(10);
    addLog('Defeat...');
  };

  const handleRestart = () => {
    const deck = useCollectionStore.getState().getActiveDeck();
    useGameStore.getState().startBattle(difficulty, deck);
  };

  const getRarityColor = (rarity: string): string => {
    switch (rarity) {
      case 'Common': return '#9CA3AF';
      case 'Rare': return '#3B82F6';
      case 'Epic': return '#A855F7';
      case 'Legendary': return '#EAB308';
      case 'Mythic': return '#EC4899';
      default: return '#9CA3AF';
    }
  };

  return (
    <div className={`min-h-screen bg-[#0f0f1a] text-white flex flex-col ${shakeScreen ? 'animate-shake' : ''}`}>
      {/* Top Bar */}
      <div className="flex items-center justify-between p-2 bg-black/40 border-b border-white/10">
        <div className="flex items-center gap-3">
          <button onClick={togglePause} className="p-2 rounded-lg bg-white/5 hover:bg-white/10 transition-colors">
            <Pause className="w-4 h-4" />
          </button>
          <span className="text-sm text-gray-400">Turn {turn}</span>
        </div>
        
        <div className="flex items-center gap-4">
          {/* Enemy Hero */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-red-500 to-red-700 flex items-center justify-center">
              <Skull className="w-4 h-4 text-white" />
            </div>
            <div className="w-24">
              <div className="hp-bar h-2.5">
                <div 
                  className="hp-bar-fill h-full rounded-full transition-all duration-500"
                  style={{ 
                    width: `${(enemyHeroHp / (difficulty === 'Nightmare' ? 40 : 30)) * 100}%`,
                    background: enemyHeroHp <= 10 ? '#FF0000' : 'linear-gradient(90deg, #FF4444, #FF6666)'
                  }}
                />
              </div>
              <span className="text-xs text-red-400">{enemyHeroHp} HP</span>
            </div>
          </div>
        </div>
      </div>

      {/* Battle Board */}
      <div className="flex-1 flex items-center justify-center p-4">
        <div className="relative">
          {/* Grid */}
          <div className="grid grid-cols-5 gap-1.5 p-3 rounded-xl bg-black/30 border border-white/10">
            {localBoard.map((row, rowIndex) => 
              row.map((cell, colIndex) => {
                const isEnemyZone = rowIndex < 2;
                const isPlayerZone = rowIndex > 2;
                const isValidDrop = selectedCard && isPlayerZone && !cell && rowIndex >= 3;
                
                return (
                  <motion.div
                    key={`${rowIndex}-${colIndex}`}
                    onClick={() => handleCellClick(rowIndex, colIndex)}
                    onMouseEnter={() => setHoveredCell({ row: rowIndex, col: colIndex })}
                    onMouseLeave={() => setHoveredCell(null)}
                    className={`w-16 h-20 md:w-20 md:h-24 rounded-lg border transition-all cursor-pointer relative ${
                      isValidDrop 
                        ? 'border-green-400/50 bg-green-400/10' 
                        : isEnemyZone
                          ? 'border-red-500/20 bg-red-500/5'
                          : isPlayerZone
                            ? 'border-blue-500/20 bg-blue-500/5'
                            : 'border-white/10 bg-white/5'
                    }`}
                    whileHover={isValidDrop ? { scale: 1.05 } : {}}
                  >
                    {cell && (
                      <motion.div
                        initial={{ scale: 0.5, opacity: 0 }}
                        animate={{ scale: 1, opacity: 1 }}
                        className="absolute inset-1 rounded-md overflow-hidden"
                        style={{ border: `2px solid ${getRarityColor(cell.card.rarity)}` }}
                      >
                        {/* Card art or gradient bg */}
                        <div 
                          className="absolute inset-0"
                          style={{
                            background: cell.card.image 
                              ? `url(${cell.card.image}) center/cover`
                              : `linear-gradient(135deg, ${getRarityColor(cell.card.rarity)}33, ${getRarityColor(cell.card.rarity)}11)`,
                          }}
                        />
                        
                        {/* HP bar */}
                        <div className="absolute bottom-0 left-0 right-0 h-1.5 bg-gray-800">
                          <div 
                            className="h-full bg-green-500 transition-all"
                            style={{ width: `${(cell.currentHp / cell.card.maxHp) * 100}%` }}
                          />
                        </div>
                        
                        {/* Stats */}
                        <div className="absolute top-0 left-0 w-5 h-5 bg-orange-500 rounded-br-md flex items-center justify-center text-[10px] font-bold">
                          {cell.currentAtk}
                        </div>
                        <div className="absolute top-0 right-0 w-5 h-5 bg-blue-500 rounded-bl-md flex items-center justify-center text-[10px] font-bold">
                          {cell.card.manaCost}
                        </div>
                        <div className="absolute bottom-1.5 right-0 w-5 h-5 bg-red-500 rounded-tl-md flex items-center justify-center text-[10px] font-bold">
                          {cell.currentHp}
                        </div>
                        
                        {/* Status effects */}
                        {cell.statusEffects.length > 0 && (
                          <div className="absolute top-5 left-0 flex gap-0.5">
                            {cell.statusEffects.map((eff, i) => (
                              <span key={i} className="text-[8px] px-1 rounded bg-black/60">
                                {eff.type === 'burn' && <Flame className="w-3 h-3 text-orange-400" />}
                                {eff.type === 'freeze' && <Snowflake className="w-3 h-3 text-cyan-400" />}
                                {eff.type === 'poison' && <Skull className="w-3 h-3 text-green-400" />}
                                {eff.type === 'stun' && <Zap className="w-3 h-3 text-yellow-400" />}
                              </span>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    )}
                  </motion.div>
                );
              })
            )}
          </div>
          
          {/* Damage Numbers */}
          <AnimatePresence>
            {damageNumbers.map(dmg => (
              <motion.div
                key={dmg.id}
                initial={{ opacity: 1, y: 0, scale: 1 }}
                animate={{ opacity: 0, y: -40, scale: 1.3 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1 }}
                className={`absolute font-black text-lg pointer-events-none z-50 ${dmg.isHeal ? 'text-green-400' : 'text-red-500'}`}
                style={{ 
                  left: `${(dmg.x % 5) * 20 + 10}%`, 
                  top: `${Math.floor(dmg.x / 5) * 25 + 10}%` 
                }}
              >
                {dmg.isHeal ? '+' : '-'}{dmg.value}
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Player Area */}
      <div className="bg-black/60 border-t border-white/10 p-3">
        <div className="flex items-center justify-between mb-3">
          {/* Player Hero */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-cyan-500 flex items-center justify-center">
              <Swords className="w-5 h-5 text-white" />
            </div>
            <div>
              <div className="hp-bar w-28 h-3">
                <div 
                  className="hp-bar-fill h-full rounded-full"
                  style={{ 
                    width: `${(playerHeroHp / 30) * 100}%`,
                    background: playerHeroHp <= 10 ? '#FF0000' : 'linear-gradient(90deg, #44FF44, #66FF66)'
                  }}
                />
              </div>
              <span className="text-xs text-green-400">{playerHeroHp}/30 HP</span>
            </div>
          </div>
          
          {/* Energy */}
          <div className="flex items-center gap-1.5">
            <Zap className="w-4 h-4 text-blue-400" />
            <div className="flex gap-1">
              {Array.from({ length: playerMaxEnergy }).map((_, i) => (
                <div 
                  key={i} 
                  className={`w-4 h-4 rounded-full border ${
                    i < playerEnergy 
                      ? 'bg-blue-400 border-blue-300 shadow-[0_0_8px_rgba(68,170,255,0.5)]' 
                      : 'bg-transparent border-blue-400/30'
                  }`}
                />
              ))}
            </div>
            <span className="text-sm text-blue-400 ml-1">{playerEnergy}/{playerMaxEnergy}</span>
          </div>
          
          {/* Deck count */}
          <div className="flex items-center gap-1 text-gray-400">
            <span className="text-sm">{playerDeck.length}</span>
            <span className="text-xs">cards left</span>
          </div>
        </div>
        
        {/* Hand */}
        <div className="flex items-center gap-2 justify-center mb-3">
          {playerHand.map((card, index) => {
            const isSelected = selectedCard?.id === card.id;
            const canAfford = card.manaCost <= playerEnergy;
            
            return (
              <motion.button
                key={`${card.id}_${index}`}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                whileHover={{ y: -10, scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => canAfford && handleCardSelect(card)}
                className={`relative w-20 h-28 md:w-24 md:h-32 rounded-lg border-2 transition-all ${
                  isSelected 
                    ? 'border-yellow-400 shadow-[0_0_15px_rgba(255,215,0,0.5)] -translate-y-3' 
                    : canAfford
                      ? 'border-white/20 hover:border-white/40'
                      : 'border-white/10 opacity-50'
                }`}
                style={{
                  background: card.image 
                    ? `url(${card.image}) center/cover`
                    : `linear-gradient(135deg, ${getRarityColor(card.rarity)}44, ${getRarityColor(card.rarity)}22)`,
                }}
              >
                {/* Card overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/40 rounded-lg" />
                
                {/* Mana cost */}
                <div className="absolute -top-2 -left-2 w-6 h-6 rounded-full bg-blue-500 border-2 border-blue-300 flex items-center justify-center text-white text-xs font-bold z-10">
                  {card.manaCost}
                </div>
                
                {/* Name */}
                <div className="absolute bottom-6 left-1 right-1 text-center">
                  <p className="text-[9px] text-white font-bold truncate">{card.name}</p>
                </div>
                
                {/* Stats */}
                <div className="absolute bottom-1 left-1 w-5 h-5 rounded-full bg-orange-500 flex items-center justify-center text-white text-[10px] font-bold">
                  {card.attack}
                </div>
                <div className="absolute bottom-1 right-1 w-5 h-5 rounded-full bg-red-500 flex items-center justify-center text-white text-[10px] font-bold">
                  {card.hp}
                </div>
                
                {/* Rarity indicator */}
                <div 
                  className="absolute top-1 right-1 w-2 h-2 rounded-full"
                  style={{ backgroundColor: getRarityColor(card.rarity) }}
                />
              </motion.button>
            );
          })}
        </div>
        
        {/* End Turn Button */}
        <div className="flex justify-center">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={handleEndTurn}
            disabled={phase !== 'main' || !isPlayerTurn}
            className={`px-8 py-2.5 rounded-lg font-bold text-sm transition-all ${
              phase === 'main' && isPlayerTurn
                ? 'btn-game animate-pulse-glow'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
            }`}
          >
            {phase === 'combat' ? 'Combat...' : isPlayerTurn ? 'END TURN' : 'Enemy Turn...'}
          </motion.button>
        </div>
      </div>

      {/* Pause Overlay */}
      <AnimatePresence>
        {isPaused && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="glass-panel p-8 rounded-2xl max-w-sm w-full mx-4"
            >
              <h2 className="game-title text-3xl text-yellow-400 text-center mb-6">PAUSED</h2>
              
              <div className="space-y-3">
                <button onClick={togglePause} className="w-full btn-game flex items-center justify-center gap-2">
                  <Play className="w-4 h-4" /> Resume
                </button>
                <button onClick={handleRestart} className="w-full btn-secondary-game flex items-center justify-center gap-2">
                  <RotateCcw className="w-4 h-4" /> Restart
                </button>
                <button onClick={() => setScreen('settings')} className="w-full btn-secondary-game flex items-center justify-center gap-2">
                  <Settings className="w-4 h-4" /> Settings
                </button>
                <button onClick={() => { endBattle(); setScreen('main_menu'); }} className="w-full py-2.5 rounded-lg bg-red-500/20 hover:bg-red-500/30 text-red-400 border border-red-500/30 transition-all flex items-center justify-center gap-2">
                  <Home className="w-4 h-4" /> Quit to Menu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Victory Overlay */}
      <AnimatePresence>
        {showVictory && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="glass-panel p-8 rounded-2xl max-w-sm w-full mx-4 text-center"
            >
              <motion.div
                animate={{ rotate: [0, 10, -10, 0] }}
                transition={{ duration: 0.5, delay: 0.3 }}
              >
                <Star className="w-16 h-16 text-yellow-400 mx-auto mb-4 fill-yellow-400" />
              </motion.div>
              <h2 className="game-title text-4xl text-yellow-400 mb-2">VICTORY!</h2>
              <p className="text-gray-400 mb-4">You defeated the enemy!</p>
              
              <div className="flex justify-center gap-6 mb-6">
                <div className="text-center">
                  <p className="text-yellow-400 font-bold text-lg">+100</p>
                  <p className="text-gray-500 text-xs">Gold</p>
                </div>
                <div className="text-center">
                  <p className="text-blue-400 font-bold text-lg">+50</p>
                  <p className="text-gray-500 text-xs">XP</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <button onClick={handleRestart} className="w-full btn-game">
                  Play Again
                </button>
                <button onClick={() => { endBattle(); setScreen('main_menu'); }} className="w-full btn-secondary-game">
                  Main Menu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Defeat Overlay */}
      <AnimatePresence>
        {showDefeat && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center"
          >
            <motion.div
              initial={{ scale: 0.5, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200 }}
              className="glass-panel p-8 rounded-2xl max-w-sm w-full mx-4 text-center"
            >
              <Skull className="w-16 h-16 text-red-500 mx-auto mb-4" />
              <h2 className="game-title text-4xl text-red-500 mb-2">DEFEAT</h2>
              <p className="text-gray-400 mb-4">Your hero has fallen...</p>
              
              <div className="flex justify-center gap-6 mb-6">
                <div className="text-center">
                  <p className="text-blue-400 font-bold text-lg">+10</p>
                  <p className="text-gray-500 text-xs">XP</p>
                </div>
              </div>
              
              <div className="space-y-2">
                <button onClick={handleRestart} className="w-full btn-game">
                  Try Again
                </button>
                <button onClick={() => { endBattle(); setScreen('main_menu'); }} className="w-full btn-secondary-game">
                  Main Menu
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
