import type { ShopPack } from '@/types/game';

export const SHOP_PACKS: ShopPack[] = [
  {
    id: 'sp001',
    name: 'Standard Pack',
    description: 'Contains 5 cards. Mostly Common and Rare.',
    price: 100,
    currency: 'gold',
    guaranteedRarity: 'Common',
    cardCount: 5,
    image: '',
  },
  {
    id: 'sp002',
    name: 'Premium Pack',
    description: 'Contains 5 cards. At least 1 Rare guaranteed.',
    price: 250,
    currency: 'gold',
    guaranteedRarity: 'Rare',
    cardCount: 5,
    image: '',
  },
  {
    id: 'sp003',
    name: 'Epic Pack',
    description: 'Contains 5 cards. At least 1 Epic guaranteed.',
    price: 50,
    currency: 'gems',
    guaranteedRarity: 'Epic',
    cardCount: 5,
    image: '',
  },
  {
    id: 'sp004',
    name: 'Legendary Pack',
    description: 'Contains 5 cards. At least 1 Legendary guaranteed!',
    price: 150,
    currency: 'gems',
    guaranteedRarity: 'Legendary',
    cardCount: 5,
    image: '',
  },
  {
    id: 'sp005',
    name: 'Mythic Pack',
    description: 'Contains 5 cards. Chance for Mythic!',
    price: 500,
    currency: 'gems',
    guaranteedRarity: 'Legendary',
    cardCount: 5,
    image: '',
  },
];

export const GEM_PACKAGES = [
  { id: 'gp001', name: 'Small Gems', amount: 100, price: 0.99, bonus: 0 },
  { id: 'gp002', name: 'Gem Pouch', amount: 550, price: 4.99, bonus: 50 },
  { id: 'gp003', name: 'Gem Chest', amount: 1200, price: 9.99, bonus: 200 },
  { id: 'gp004', name: 'Gem Hoard', amount: 3500, price: 24.99, bonus: 1000 },
  { id: 'gp005', name: 'Gem Mountain', amount: 8000, price: 49.99, bonus: 3000 },
];
