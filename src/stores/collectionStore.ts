import { create } from 'zustand';
import type { GameCard, Deck, CardRarity, CardClass, CardFaction } from '@/types/game';
import { ALL_CARDS, STARTER_DECK } from '@/data/cards';

interface CollectionState {
  ownedCards: string[]; // card IDs
  decks: Deck[];
  activeDeckId: string | null;
  
  // Collection methods
  addCard: (cardId: string) => void;
  addCards: (cardIds: string[]) => void;
  hasCard: (cardId: string) => boolean;
  getOwnedCards: () => GameCard[];
  getCardsByFilter: (filters: { rarity?: CardRarity; class?: CardClass; faction?: CardFaction; search?: string }) => GameCard[];
  
  // Deck methods
  createDeck: (name: string, cards: GameCard[]) => string;
  updateDeck: (deckId: string, updates: Partial<Deck>) => void;
  deleteDeck: (deckId: string) => void;
  getActiveDeck: () => GameCard[];
  setActiveDeck: (deckId: string) => void;
  getDeckById: (deckId: string) => Deck | undefined;
  
  // Pack opening
  openPack: (guaranteedRarity: CardRarity, cardCount: number) => GameCard[];
  
  // Persistence
  loadFromStorage: () => void;
  saveToStorage: () => void;
}

const STORAGE_KEY = 'legendswar_collection';

const getRarityWeight = (rarity: CardRarity): number => {
  switch (rarity) {
    case 'Common': return 50;
    case 'Rare': return 25;
    case 'Epic': return 15;
    case 'Legendary': return 8;
    case 'Mythic': return 2;
  }
};

export const useCollectionStore = create<CollectionState>((set, get) => ({
  ownedCards: ALL_CARDS.slice(0, 30).map(c => c.id), // Start with 30 basic cards
  decks: [{
    id: 'default',
    name: 'Starter Deck',
    cards: STARTER_DECK,
    hero: 'default',
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  }],
  activeDeckId: 'default',

  addCard: (cardId) => {
    set((state) => {
      if (state.ownedCards.includes(cardId)) return state;
      return { ownedCards: [...state.ownedCards, cardId] };
    });
    get().saveToStorage();
  },

  addCards: (cardIds) => {
    set((state) => {
      const newCards = cardIds.filter(id => !state.ownedCards.includes(id));
      return { ownedCards: [...state.ownedCards, ...newCards] };
    });
    get().saveToStorage();
  },

  hasCard: (cardId) => {
    return get().ownedCards.includes(cardId);
  },

  getOwnedCards: () => {
    return get().ownedCards.map(id => ALL_CARDS.find(c => c.id === id)!).filter(Boolean);
  },

  getCardsByFilter: ({ rarity, class: cardClass, faction, search }) => {
    const owned = get().getOwnedCards();
    return owned.filter(card => {
      if (rarity && card.rarity !== rarity) return false;
      if (cardClass && card.class !== cardClass) return false;
      if (faction && card.faction !== faction) return false;
      if (search && !card.name.toLowerCase().includes(search.toLowerCase())) return false;
      return true;
    });
  },

  createDeck: (name, cards) => {
    const deck: Deck = {
      id: 'deck_' + Date.now(),
      name,
      cards,
      hero: 'default',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
    set((state) => ({ decks: [...state.decks, deck] }));
    get().saveToStorage();
    return deck.id;
  },

  updateDeck: (deckId, updates) => {
    set((state) => ({
      decks: state.decks.map(d => d.id === deckId ? { ...d, ...updates, updatedAt: new Date().toISOString() } : d)
    }));
    get().saveToStorage();
  },

  deleteDeck: (deckId) => {
    set((state) => {
      const newDecks = state.decks.filter(d => d.id !== deckId);
      return { 
        decks: newDecks, 
        activeDeckId: state.activeDeckId === deckId ? newDecks[0]?.id || null : state.activeDeckId 
      };
    });
    get().saveToStorage();
  },

  getActiveDeck: () => {
    const { decks, activeDeckId } = get();
    const deck = decks.find(d => d.id === activeDeckId);
    return deck?.cards || STARTER_DECK;
  },

  setActiveDeck: (deckId) => {
    set({ activeDeckId: deckId });
    get().saveToStorage();
  },

  getDeckById: (deckId) => {
    return get().decks.find(d => d.id === deckId);
  },

  openPack: (guaranteedRarity, cardCount) => {
    const cards: GameCard[] = [];
    
    // Guaranteed card
    const guaranteedCards = ALL_CARDS.filter(c => c.rarity === guaranteedRarity);
    if (guaranteedCards.length > 0) {
      cards.push(guaranteedCards[Math.floor(Math.random() * guaranteedCards.length)]);
    }
    
    // Fill rest with weighted random
    while (cards.length < cardCount) {
      const weights = ALL_CARDS.map(c => getRarityWeight(c.rarity));
      const totalWeight = weights.reduce((a, b) => a + b, 0);
      let random = Math.random() * totalWeight;
      let selected = ALL_CARDS[0];
      
      for (let i = 0; i < ALL_CARDS.length; i++) {
        random -= weights[i];
        if (random <= 0) {
          selected = ALL_CARDS[i];
          break;
        }
      }
      
      cards.push(selected);
    }
    
    // Add to collection
    const newCardIds = cards.map(c => c.id);
    get().addCards(newCardIds);
    
    return cards;
  },

  loadFromStorage: () => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const data = JSON.parse(saved);
        set({
          ownedCards: data.ownedCards || ALL_CARDS.slice(0, 30).map(c => c.id),
          decks: data.decks || [{
            id: 'default',
            name: 'Starter Deck',
            cards: STARTER_DECK,
            hero: 'default',
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          }],
          activeDeckId: data.activeDeckId || 'default',
        });
      }
    } catch {
      // Use defaults
    }
  },

  saveToStorage: () => {
    const state = get();
    localStorage.setItem(STORAGE_KEY, JSON.stringify({
      ownedCards: state.ownedCards,
      decks: state.decks,
      activeDeckId: state.activeDeckId,
    }));
  },
}));
