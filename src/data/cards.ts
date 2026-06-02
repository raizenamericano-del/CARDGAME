import type { GameCard, CardSkill, CardRarity, CardClass, CardFaction } from '@/types/game';

function createSkill(type: CardSkill['type'], value: number, description: string, trigger: CardSkill['trigger']): CardSkill {
  return { type, value, description, trigger };
}

function C(partial: Omit<GameCard, 'maxHp' | 'level'>): GameCard {
  return { ...partial, maxHp: partial.hp, level: 1 };
}

// Generate 100 unique cards
export const ALL_CARDS: GameCard[] = [
  // ===== COMMON CARDS (40) =====
  C({ id: 'c001', name: 'Skeleton Warrior', image: '/assets/card_skeleton.jpg', rarity: 'Common', faction: 'Dark', class: 'Warrior', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'A basic undead fighter.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c002', name: 'Goblin Scout', image: '', rarity: 'Common', faction: 'Neutral', class: 'Assassin', attack: 3, defense: 0, hp: 1, manaCost: 1, description: 'Fast but fragile.', skill: createSkill('quick_strike', 0, 'Attacks first in combat.', 'passive') }),
  C({ id: 'c003', name: 'Militia', image: '', rarity: 'Common', faction: 'Neutral', class: 'Warrior', attack: 2, defense: 1, hp: 3, manaCost: 1, description: 'A common soldier.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c004', name: 'Slime', image: '', rarity: 'Common', faction: 'Neutral', class: 'Beast', attack: 1, defense: 2, hp: 4, manaCost: 1, description: 'A squishy blob.', skill: createSkill('regenerate', 1, 'Heals 1 HP at turn start.', 'on_turn_start') }),
  C({ id: 'c005', name: 'Rat Swarm', image: '', rarity: 'Common', faction: 'Dark', class: 'Beast', attack: 1, defense: 0, hp: 1, manaCost: 1, description: 'Many small bites.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c006', name: 'Peasant', image: '', rarity: 'Common', faction: 'Neutral', class: 'Warrior', attack: 1, defense: 0, hp: 2, manaCost: 1, description: 'Just a regular villager.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c007', name: 'Wolf', image: '', rarity: 'Common', faction: 'Neutral', class: 'Beast', attack: 3, defense: 0, hp: 2, manaCost: 2, description: 'A fierce predator.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c008', name: 'Skeleton Archer', image: '', rarity: 'Common', faction: 'Dark', class: 'Warrior', attack: 3, defense: 0, hp: 1, manaCost: 1, description: 'Shoots bone arrows.', skill: createSkill('pierce', 0, 'Ignores enemy defense.', 'on_attack') }),
  C({ id: 'c009', name: 'Zombie', image: '', rarity: 'Common', faction: 'Dark', class: 'Warrior', attack: 2, defense: 0, hp: 3, manaCost: 1, description: 'Slow but relentless.', skill: createSkill('regenerate', 1, 'Heals 1 HP at turn start.', 'on_turn_start') }),
  C({ id: 'c010', name: 'Forest Sprite', image: '', rarity: 'Common', faction: 'Earth', class: 'Support', attack: 1, defense: 0, hp: 2, manaCost: 1, description: 'A tiny nature spirit.', skill: createSkill('heal', 1, 'Heals 1 HP to adjacent allies.', 'on_turn_end') }),
  C({ id: 'c011', name: 'Fire Imp', image: '', rarity: 'Common', faction: 'Fire', class: 'Demon', attack: 2, defense: 0, hp: 1, manaCost: 1, description: 'A mischievous fire creature.', skill: createSkill('burn', 1, 'Applies Burn (1) on hit.', 'on_hit') }),
  C({ id: 'c012', name: 'Water Sprite', image: '', rarity: 'Common', faction: 'Water', class: 'Support', attack: 1, defense: 1, hp: 2, manaCost: 1, description: 'A small water elemental.', skill: createSkill('buff_def', 1, 'Gives +1 DEF to adjacent allies.', 'passive') }),
  C({ id: 'c013', name: 'Wind Falcon', image: '', rarity: 'Common', faction: 'Wind', class: 'Beast', attack: 3, defense: 0, hp: 1, manaCost: 1, description: 'Swift as the wind.', skill: createSkill('quick_strike', 0, 'Attacks first.', 'passive') }),
  C({ id: 'c014', name: 'Crystal Golem', image: '', rarity: 'Common', faction: 'Earth', class: 'Tank', attack: 1, defense: 2, hp: 4, manaCost: 2, description: 'A small crystal construct.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c015', name: 'Novice Mage', image: '', rarity: 'Common', faction: 'Neutral', class: 'Mage', attack: 3, defense: 0, hp: 1, manaCost: 1, description: 'Learning the arcane arts.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c016', name: 'Torch Bearer', image: '', rarity: 'Common', faction: 'Fire', class: 'Warrior', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'Carries a blazing torch.', skill: createSkill('burn', 1, 'Applies Burn on hit.', 'on_hit') }),
  C({ id: 'c017', name: 'Ice Bat', image: '', rarity: 'Common', faction: 'Water', class: 'Beast', attack: 2, defense: 0, hp: 1, manaCost: 1, description: 'A frozen flying creature.', skill: createSkill('freeze', 1, '20% chance to freeze on hit.', 'on_hit') }),
  C({ id: 'c018', name: 'Sand Scout', image: '', rarity: 'Common', faction: 'Earth', class: 'Assassin', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'Strikes from the dunes.', skill: createSkill('stealth', 0, 'Cannot be targeted first turn.', 'on_summon') }),
  C({ id: 'c019', name: 'Cloud Drifter', image: '', rarity: 'Common', faction: 'Wind', class: 'Support', attack: 1, defense: 0, hp: 3, manaCost: 1, description: 'Floats above the battlefield.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c020', name: 'Shadow Bat', image: '', rarity: 'Common', faction: 'Dark', class: 'Beast', attack: 2, defense: 0, hp: 1, manaCost: 1, description: 'A creature of darkness.', skill: createSkill('lifesteal', 1, 'Heals for 1 on attack.', 'on_attack') }),
  C({ id: 'c021', name: 'Squire', image: '', rarity: 'Common', faction: 'Neutral', class: 'Warrior', attack: 2, defense: 1, hp: 3, manaCost: 2, description: 'An aspiring knight.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c022', name: 'Dust Devil', image: '', rarity: 'Common', faction: 'Wind', class: 'Demon', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'A swirling vortex of sand.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c023', name: 'Mud Golem', image: '', rarity: 'Common', faction: 'Earth', class: 'Tank', attack: 1, defense: 1, hp: 5, manaCost: 2, description: 'Made of sticky mud.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c024', name: 'Flame Sprite', image: '', rarity: 'Common', faction: 'Fire', class: 'Mage', attack: 3, defense: 0, hp: 1, manaCost: 1, description: 'A tiny fire spirit.', skill: createSkill('burn', 1, 'Burn on hit.', 'on_hit') }),
  C({ id: 'c025', name: 'Frost Sprite', image: '', rarity: 'Common', faction: 'Water', class: 'Mage', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'A tiny ice spirit.', skill: createSkill('freeze', 1, 'Freeze on hit.', 'on_hit') }),
  C({ id: 'c026', name: 'Thornling', image: '', rarity: 'Common', faction: 'Earth', class: 'Beast', attack: 2, defense: 1, hp: 2, manaCost: 1, description: 'A spiky plant creature.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c027', name: 'Ash Zombie', image: '', rarity: 'Common', faction: 'Fire', class: 'Warrior', attack: 2, defense: 0, hp: 3, manaCost: 1, description: 'A burned undead.', skill: createSkill('burn', 1, 'Burn on hit.', 'on_hit') }),
  C({ id: 'c028', name: 'Snow Rabbit', image: '', rarity: 'Common', faction: 'Water', class: 'Beast', attack: 1, defense: 0, hp: 1, manaCost: 1, description: 'Cute but useless.', skill: createSkill('draw', 1, 'Draw a card on summon.', 'on_summon') }),
  C({ id: 'c029', name: 'Stone Wall', image: '', rarity: 'Common', faction: 'Earth', class: 'Guardian', attack: 0, defense: 3, hp: 6, manaCost: 2, description: 'A defensive barrier.', skill: createSkill('taunt', 0, 'Enemies must attack this.', 'passive') }),
  C({ id: 'c030', name: 'Light Wisp', image: '', rarity: 'Common', faction: 'Light', class: 'Support', attack: 1, defense: 0, hp: 1, manaCost: 1, description: 'A spark of holy light.', skill: createSkill('heal', 1, 'Heal 1 to hero on summon.', 'on_summon') }),
  C({ id: 'c031', name: 'Dark Wisp', image: '', rarity: 'Common', faction: 'Dark', class: 'Mage', attack: 2, defense: 0, hp: 1, manaCost: 1, description: 'A shard of void energy.', skill: createSkill('debuff_atk', 1, 'Reduce enemy ATK by 1.', 'on_hit') }),
  C({ id: 'c032', name: 'Iron Guard', image: '', rarity: 'Common', faction: 'Neutral', class: 'Guardian', attack: 1, defense: 2, hp: 4, manaCost: 2, description: 'A basic defender.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c033', name: 'Venom Spider', image: '', rarity: 'Common', faction: 'Dark', class: 'Beast', attack: 2, defense: 0, hp: 1, manaCost: 1, description: 'A poisonous arachnid.', skill: createSkill('poison', 1, 'Poison on hit.', 'on_hit') }),
  C({ id: 'c034', name: 'Spark Elemental', image: '', rarity: 'Common', faction: 'Fire', class: 'Mage', attack: 4, defense: 0, hp: 1, manaCost: 2, description: 'High damage, low health.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c035', name: 'Healing Monk', image: '', rarity: 'Common', faction: 'Light', class: 'Support', attack: 1, defense: 0, hp: 2, manaCost: 1, description: 'A humble healer.', skill: createSkill('heal', 2, 'Heal 2 to hero each turn.', 'on_turn_end') }),
  C({ id: 'c036', name: 'Scavenger', image: '', rarity: 'Common', faction: 'Neutral', class: 'Assassin', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'Picks off the weak.', skill: createSkill('lifesteal', 1, 'Heal 1 on attack.', 'on_attack') }),
  C({ id: 'c037', name: 'Raging Boar', image: '', rarity: 'Common', faction: 'Earth', class: 'Beast', attack: 3, defense: 0, hp: 2, manaCost: 1, description: 'Charges head-first.', skill: createSkill('none', 0, 'No special ability.', 'passive') }),
  C({ id: 'c038', name: 'Sea Crab', image: '', rarity: 'Common', faction: 'Water', class: 'Tank', attack: 1, defense: 2, hp: 3, manaCost: 1, description: 'A hard-shelled crab.', skill: createSkill('shield', 1, 'Block 1 damage each turn.', 'passive') }),
  C({ id: 'c039', name: 'Gale Fox', image: '', rarity: 'Common', faction: 'Wind', class: 'Beast', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'Swift and elusive.', skill: createSkill('quick_strike', 0, 'Attacks first.', 'passive') }),
  C({ id: 'c040', name: 'Cursed Doll', image: '', rarity: 'Common', faction: 'Dark', class: 'Demon', attack: 2, defense: 0, hp: 2, manaCost: 1, description: 'A haunted toy.', skill: createSkill('curse', 1, 'Curse on hit.', 'on_hit') }),

  // ===== RARE CARDS (30) =====
  C({ id: 'r001', name: 'Elven Archer', image: '', rarity: 'Rare', faction: 'Wind', class: 'Warrior', attack: 4, defense: 0, hp: 2, manaCost: 2, description: 'A skilled elven marksman.', skill: createSkill('pierce', 0, 'Ignores defense.', 'on_attack') }),
  C({ id: 'r002', name: 'Orc Berserker', image: '', rarity: 'Rare', faction: 'Neutral', class: 'Warrior', attack: 5, defense: 0, hp: 3, manaCost: 3, description: 'A furious warrior.', skill: createSkill('buff_atk', 1, 'Gains +1 ATK after each attack.', 'on_attack') }),
  C({ id: 'r003', name: 'Mystic Healer', image: '', rarity: 'Rare', faction: 'Light', class: 'Support', attack: 1, defense: 1, hp: 4, manaCost: 3, description: 'Heals wounded allies.', skill: createSkill('heal', 3, 'Heal 3 to hero each turn.', 'on_turn_end') }),
  C({ id: 'r004', name: 'Shadow Blade', image: '', rarity: 'Rare', faction: 'Dark', class: 'Assassin', attack: 4, defense: 0, hp: 2, manaCost: 2, description: 'Strikes from shadows.', skill: createSkill('stealth', 0, 'First attack deals double damage.', 'on_attack') }),
  C({ id: 'r005', name: 'Flame Knight', image: '', rarity: 'Rare', faction: 'Fire', class: 'Warrior', attack: 4, defense: 1, hp: 4, manaCost: 3, description: 'A knight wreathed in fire.', skill: createSkill('burn', 2, 'Burn (2) on hit.', 'on_hit') }),
  C({ id: 'r006', name: 'Ice Guard', image: '', rarity: 'Rare', faction: 'Water', class: 'Guardian', attack: 2, defense: 3, hp: 5, manaCost: 3, description: 'A frozen sentinel.', skill: createSkill('freeze', 1, 'Freeze attacker on being hit.', 'on_hit') }),
  C({ id: 'r007', name: 'Earth Shaman', image: '', rarity: 'Rare', faction: 'Earth', class: 'Support', attack: 2, defense: 1, hp: 4, manaCost: 3, description: 'Channels earth energy.', skill: createSkill('buff_def', 2, 'Gives +2 DEF to all allies.', 'on_summon') }),
  C({ id: 'r008', name: 'Storm Hawk', image: '', rarity: 'Rare', faction: 'Wind', class: 'Beast', attack: 4, defense: 0, hp: 3, manaCost: 2, description: 'A bird of thunder.', skill: createSkill('quick_strike', 0, 'Always attacks first.', 'passive') }),
  C({ id: 'r009', name: 'Dark Knight', image: '', rarity: 'Rare', faction: 'Dark', class: 'Warrior', attack: 4, defense: 2, hp: 4, manaCost: 3, description: 'A fallen champion.', skill: createSkill('lifesteal', 2, 'Heal 2 on attack.', 'on_attack') }),
  C({ id: 'r010', name: 'Paladin', image: '', rarity: 'Rare', faction: 'Light', class: 'Warrior', attack: 3, defense: 2, hp: 5, manaCost: 3, description: 'A holy warrior.', skill: createSkill('shield', 2, 'Block 2 damage each turn.', 'passive') }),
  C({ id: 'r011', name: 'Fire Mage', image: '/assets/card_fire_mage.jpg', rarity: 'Rare', faction: 'Fire', class: 'Mage', attack: 4, defense: 0, hp: 2, manaCost: 3, description: 'Conjures devastating fire.', skill: createSkill('burn', 2, 'Burn (2) on hit.', 'on_hit') }),
  C({ id: 'r012', name: 'Frost Mage', image: '', rarity: 'Rare', faction: 'Water', class: 'Mage', attack: 3, defense: 0, hp: 3, manaCost: 3, description: 'Wields freezing magic.', skill: createSkill('freeze', 2, 'Freeze (2) on hit.', 'on_hit') }),
  C({ id: 'r013', name: 'Druid', image: '', rarity: 'Rare', faction: 'Earth', class: 'Support', attack: 2, defense: 1, hp: 4, manaCost: 3, description: 'A nature mage.', skill: createSkill('regenerate', 2, 'All allies heal 2 per turn.', 'on_turn_end') }),
  C({ id: 'r014', name: 'Ninja', image: '', rarity: 'Rare', faction: 'Wind', class: 'Assassin', attack: 5, defense: 0, hp: 2, manaCost: 3, description: 'A master of stealth.', skill: createSkill('stealth', 0, 'Cannot be targeted.', 'passive') }),
  C({ id: 'r015', name: 'Demon Spawn', image: '', rarity: 'Rare', faction: 'Dark', class: 'Demon', attack: 4, defense: 1, hp: 3, manaCost: 2, description: 'A minor demon.', skill: createSkill('burn', 1, 'Burn on hit.', 'on_hit') }),
  C({ id: 'r016', name: 'Cleric', image: '', rarity: 'Rare', faction: 'Light', class: 'Support', attack: 2, defense: 1, hp: 4, manaCost: 2, description: 'A holy priest.', skill: createSkill('heal', 2, 'Heal all allies 2 on summon.', 'on_summon') }),
  C({ id: 'r017', name: 'Lava Hound', image: '', rarity: 'Rare', faction: 'Fire', class: 'Beast', attack: 4, defense: 1, hp: 4, manaCost: 3, description: 'A dog made of lava.', skill: createSkill('burn', 2, 'Burn (2) on hit.', 'on_hit') }),
  C({ id: 'r018', name: 'Glacier Bear', image: '', rarity: 'Rare', faction: 'Water', class: 'Beast', attack: 4, defense: 2, hp: 5, manaCost: 3, description: 'A massive ice bear.', skill: createSkill('freeze', 1, 'Freeze on hit.', 'on_hit') }),
  C({ id: 'r019', name: 'Vine Golem', image: '', rarity: 'Rare', faction: 'Earth', class: 'Tank', attack: 3, defense: 2, hp: 6, manaCost: 3, description: 'Entangled in vines.', skill: createSkill('regenerate', 1, 'Heal 1 per turn.', 'on_turn_start') }),
  C({ id: 'r020', name: 'Thunder Bird', image: '', rarity: 'Rare', faction: 'Wind', class: 'Beast', attack: 5, defense: 0, hp: 2, manaCost: 2, description: 'Strikes with lightning.', skill: createSkill('quick_strike', 0, 'Attacks first.', 'passive') }),
  C({ id: 'r021', name: 'Void Walker', image: '', rarity: 'Rare', faction: 'Dark', class: 'Mage', attack: 4, defense: 0, hp: 3, manaCost: 2, description: 'A creature from the void.', skill: createSkill('debuff_def', 2, 'Reduce enemy DEF by 2.', 'on_hit') }),
  C({ id: 'r022', name: 'Sun Priest', image: '', rarity: 'Rare', faction: 'Light', class: 'Support', attack: 3, defense: 1, hp: 3, manaCost: 2, description: 'Channels solar energy.', skill: createSkill('buff_atk', 1, 'All allies +1 ATK.', 'passive') }),
  C({ id: 'r023', name: 'Blaze Phoenix', image: '', rarity: 'Rare', faction: 'Fire', class: 'Beast', attack: 3, defense: 0, hp: 3, manaCost: 2, description: 'Rises from ashes.', skill: createSkill('regenerate', 2, 'Heal 2 per turn.', 'on_turn_start') }),
  C({ id: 'r024', name: 'Tidal Warrior', image: '', rarity: 'Rare', faction: 'Water', class: 'Warrior', attack: 3, defense: 2, hp: 4, manaCost: 2, description: 'A warrior of the sea.', skill: createSkill('shield', 1, 'Block 1 damage.', 'passive') }),
  C({ id: 'r025', name: 'Mountain Giant', image: '', rarity: 'Rare', faction: 'Earth', class: 'Tank', attack: 3, defense: 3, hp: 6, manaCost: 4, description: 'A towering giant.', skill: createSkill('taunt', 0, 'Enemies must attack this.', 'passive') }),
  C({ id: 'r026', name: 'Whisperer', image: '', rarity: 'Rare', faction: 'Wind', class: 'Mage', attack: 3, defense: 0, hp: 2, manaCost: 2, description: 'Speaks with the wind.', skill: createSkill('draw', 1, 'Draw a card on summon.', 'on_summon') }),
  C({ id: 'r027', name: 'Abyssal Fish', image: '', rarity: 'Rare', faction: 'Water', class: 'Beast', attack: 3, defense: 1, hp: 4, manaCost: 2, description: 'From the deep ocean.', skill: createSkill('lifesteal', 2, 'Heal 2 on attack.', 'on_attack') }),
  C({ id: 'r028', name: 'Flame Archer', image: '', rarity: 'Rare', faction: 'Fire', class: 'Warrior', attack: 4, defense: 0, hp: 2, manaCost: 2, description: 'Shoots fire arrows.', skill: createSkill('burn', 1, 'Burn on hit.', 'on_hit') }),
  C({ id: 'r029', name: 'Crystal Healer', image: '', rarity: 'Rare', faction: 'Light', class: 'Support', attack: 1, defense: 1, hp: 3, manaCost: 2, description: 'Heals with crystals.', skill: createSkill('heal', 2, 'Heal 2 per turn.', 'on_turn_end') }),
  C({ id: 'r030', name: 'Shadow Stalker', image: '', rarity: 'Rare', faction: 'Dark', class: 'Assassin', attack: 4, defense: 0, hp: 3, manaCost: 2, description: 'Hunts in darkness.', skill: createSkill('stealth', 0, 'Cannot be targeted.', 'passive') }),

  // ===== EPIC CARDS (20) =====
  C({ id: 'e001', name: 'Stone Golem', image: '/assets/card_golem.jpg', rarity: 'Epic', faction: 'Earth', class: 'Tank', attack: 2, defense: 2, hp: 8, manaCost: 4, description: 'A massive stone construct.', skill: createSkill('taunt', 0, 'Enemies must attack this.', 'passive') }),
  C({ id: 'e002', name: 'Shadow Assassin', image: '/assets/card_assassin.jpg', rarity: 'Epic', faction: 'Dark', class: 'Assassin', attack: 5, defense: 0, hp: 1, manaCost: 2, description: 'Silent and deadly.', skill: createSkill('stealth', 0, 'Attacks hero directly.', 'passive') }),
  C({ id: 'e003', name: 'Cyber Samurai', image: '/assets/card_samurai.jpg', rarity: 'Epic', faction: 'Neutral', class: 'Warrior', attack: 5, defense: 1, hp: 4, manaCost: 4, description: 'A warrior from the future.', skill: createSkill('quick_strike', 0, 'Attacks first and deals +2.', 'on_attack') }),
  C({ id: 'e004', name: 'Nature Beast', image: '/assets/card_beast.jpg', rarity: 'Epic', faction: 'Earth', class: 'Beast', attack: 3, defense: 1, hp: 4, manaCost: 3, description: 'A beast of the wild.', skill: createSkill('regenerate', 2, 'Heal 2 per turn.', 'on_turn_start') }),
  C({ id: 'e005', name: 'Ice Queen', image: '/assets/card_ice_queen.jpg', rarity: 'Epic', faction: 'Water', class: 'Mage', attack: 3, defense: 3, hp: 6, manaCost: 6, description: 'Mistress of frost.', skill: createSkill('freeze', 3, 'Freeze (3) on all enemies on summon.', 'on_summon') }),
  C({ id: 'e006', name: 'Mech Tank', image: '/assets/card_mech.jpg', rarity: 'Epic', faction: 'Neutral', class: 'Tank', attack: 2, defense: 3, hp: 10, manaCost: 6, description: 'A heavily armored mech.', skill: createSkill('shield', 3, 'Block 3 damage each turn.', 'passive') }),
  C({ id: 'e007', name: 'Void Dragon', image: '/assets/card_dragon.jpg', rarity: 'Epic', faction: 'Dark', class: 'Dragon', attack: 7, defense: 1, hp: 7, manaCost: 7, description: 'A dragon of the void.', skill: createSkill('fear', 2, 'Reduce adjacent enemy ATK by 2.', 'passive') }),
  C({ id: 'e008', name: 'Celestial Angel', image: '/assets/card_angel.jpg', rarity: 'Epic', faction: 'Light', class: 'Celestial', attack: 4, defense: 2, hp: 5, manaCost: 5, description: 'A divine messenger.', skill: createSkill('heal', 3, 'Heal hero 3 each turn.', 'on_turn_end') }),
  C({ id: 'e009', name: 'Inferno Lord', image: '', rarity: 'Epic', faction: 'Fire', class: 'Demon', attack: 6, defense: 1, hp: 5, manaCost: 5, description: 'A demon of pure flame.', skill: createSkill('burn', 3, 'Burn (3) all enemies on summon.', 'on_summon') }),
  C({ id: 'e010', name: 'Storm Lord', image: '', rarity: 'Epic', faction: 'Wind', class: 'Mage', attack: 5, defense: 0, hp: 4, manaCost: 4, description: 'Master of storms.', skill: createSkill('aoe', 3, 'Deal 3 damage to all enemies.', 'on_summon') }),
  C({ id: 'e011', name: 'Earth Dragon', image: '', rarity: 'Epic', faction: 'Earth', class: 'Dragon', attack: 5, defense: 3, hp: 8, manaCost: 6, description: 'An ancient earth wyrm.', skill: createSkill('buff_def', 2, 'All allies +2 DEF.', 'passive') }),
  C({ id: 'e012', name: 'Sea Serpent', image: '', rarity: 'Epic', faction: 'Water', class: 'Dragon', attack: 6, defense: 1, hp: 6, manaCost: 5, description: 'A massive water serpent.', skill: createSkill('lifesteal', 3, 'Heal 3 on attack.', 'on_attack') }),
  C({ id: 'e013', name: 'Phoenix', image: '', rarity: 'Epic', faction: 'Fire', class: 'Dragon', attack: 5, defense: 0, hp: 5, manaCost: 5, description: 'The immortal bird.', skill: createSkill('regenerate', 3, 'Heal 3 per turn.', 'on_turn_start') }),
  C({ id: 'e014', name: 'Dark Angel', image: '', rarity: 'Epic', faction: 'Dark', class: 'Celestial', attack: 5, defense: 1, hp: 4, manaCost: 4, description: 'A fallen angel.', skill: createSkill('lifesteal', 3, 'Heal 3 on attack.', 'on_attack') }),
  C({ id: 'e015', name: 'Light Dragon', image: '', rarity: 'Epic', faction: 'Light', class: 'Dragon', attack: 6, defense: 2, hp: 7, manaCost: 6, description: 'A dragon of holy light.', skill: createSkill('heal', 2, 'Heal all allies 2 per turn.', 'on_turn_end') }),
  C({ id: 'e016', name: 'Wind Dragon', image: '', rarity: 'Epic', faction: 'Wind', class: 'Dragon', attack: 6, defense: 0, hp: 5, manaCost: 5, description: 'A dragon of gales.', skill: createSkill('quick_strike', 0, 'Attacks first, deals double.', 'on_attack') }),
  C({ id: 'e017', name: 'Fire Dragon', image: '', rarity: 'Epic', faction: 'Fire', class: 'Dragon', attack: 7, defense: 1, hp: 6, manaCost: 6, description: 'A dragon of flames.', skill: createSkill('burn', 3, 'Burn (3) on hit.', 'on_hit') }),
  C({ id: 'e018', name: 'Demon Lord', image: '', rarity: 'Epic', faction: 'Dark', class: 'Demon', attack: 6, defense: 2, hp: 5, manaCost: 5, description: 'A powerful demon.', skill: createSkill('debuff_atk', 2, 'Reduce all enemy ATK by 2.', 'on_summon') }),
  C({ id: 'e019', name: 'Arcane Golem', image: '', rarity: 'Epic', faction: 'Neutral', class: 'Tank', attack: 3, defense: 3, hp: 8, manaCost: 5, description: 'Powered by arcane magic.', skill: createSkill('shield', 2, 'Block 2 damage.', 'passive') }),
  C({ id: 'e020', name: 'Nature Dragon', image: '', rarity: 'Epic', faction: 'Earth', class: 'Dragon', attack: 5, defense: 2, hp: 7, manaCost: 6, description: 'A dragon of the forest.', skill: createSkill('regenerate', 2, 'Heal all allies 2 per turn.', 'on_turn_end') }),

  // ===== LEGENDARY CARDS (8) =====
  C({ id: 'l001', name: 'Titan of Fire', image: '', rarity: 'Legendary', faction: 'Fire', class: 'Demon', attack: 8, defense: 2, hp: 8, manaCost: 8, description: 'The fire titan himself.', skill: createSkill('burn', 4, 'Burn (4) all enemies on summon.', 'on_summon') }),
  C({ id: 'l002', name: 'Leviathan', image: '', rarity: 'Legendary', faction: 'Water', class: 'Dragon', attack: 7, defense: 3, hp: 10, manaCost: 8, description: 'The sea behemoth.', skill: createSkill('freeze', 3, 'Freeze (3) all enemies on summon.', 'on_summon') }),
  C({ id: 'l003', name: 'World Tree', image: '', rarity: 'Legendary', faction: 'Earth', class: 'Celestial', attack: 2, defense: 4, hp: 12, manaCost: 8, description: 'The tree of life.', skill: createSkill('regenerate', 3, 'Heal all allies 3 per turn.', 'on_turn_end') }),
  C({ id: 'l004', name: 'Storm King', image: '', rarity: 'Legendary', faction: 'Wind', class: 'Dragon', attack: 8, defense: 1, hp: 7, manaCost: 8, description: 'Ruler of the skies.', skill: createSkill('aoe', 4, 'Deal 4 to all enemies on summon.', 'on_summon') }),
  C({ id: 'l005', name: 'Archangel', image: '', rarity: 'Legendary', faction: 'Light', class: 'Celestial', attack: 7, defense: 3, hp: 8, manaCost: 8, description: 'The highest angel.', skill: createSkill('heal', 5, 'Heal hero 5 per turn.', 'on_turn_end') }),
  C({ id: 'l006', name: 'Dark Lord', image: '', rarity: 'Legendary', faction: 'Dark', class: 'Demon', attack: 8, defense: 2, hp: 8, manaCost: 8, description: 'The shadow sovereign.', skill: createSkill('debuff_atk', 3, 'Reduce all enemy ATK and DEF by 3.', 'on_summon') }),
  C({ id: 'l007', name: 'Eternal Phoenix', image: '', rarity: 'Legendary', faction: 'Fire', class: 'Dragon', attack: 7, defense: 0, hp: 7, manaCost: 7, description: 'The true immortal bird.', skill: createSkill('regenerate', 5, 'Heal 5 per turn.', 'on_turn_start') }),
  C({ id: 'l008', name: 'Abyssal Kraken', image: '', rarity: 'Legendary', faction: 'Water', class: 'Beast', attack: 8, defense: 2, hp: 9, manaCost: 8, description: 'Terror of the deep.', skill: createSkill('lifesteal', 4, 'Heal 4 on attack.', 'on_attack') }),

  // ===== MYTHIC CARDS (2) =====
  C({ id: 'm001', name: 'Creator', image: '', rarity: 'Mythic', faction: 'Light', class: 'Celestial', attack: 10, defense: 5, hp: 15, manaCost: 10, description: 'The one who made all.', skill: createSkill('heal', 5, 'Heal hero 5 and all allies 3 per turn.', 'on_turn_end') }),
  C({ id: 'm002', name: 'Destroyer', image: '', rarity: 'Mythic', faction: 'Dark', class: 'Demon', attack: 12, defense: 2, hp: 10, manaCost: 10, description: 'The end of everything.', skill: createSkill('aoe', 5, 'Deal 5 to all enemies on summon and each turn.', 'on_turn_end') }),
];

export const getCardById = (id: string): GameCard | undefined => {
  return ALL_CARDS.find(c => c.id === id);
};

export const getCardsByRarity = (rarity: CardRarity): GameCard[] => {
  return ALL_CARDS.filter(c => c.rarity === rarity);
};

export const getCardsByClass = (cardClass: CardClass): GameCard[] => {
  return ALL_CARDS.filter(c => c.class === cardClass);
};

export const getCardsByFaction = (faction: CardFaction): GameCard[] => {
  return ALL_CARDS.filter(c => c.faction === faction);
};

export const getCardsByManaCost = (cost: number): GameCard[] => {
  return ALL_CARDS.filter(c => c.manaCost === cost);
};

export const RARITY_COLORS: Record<CardRarity, string> = {
  Common: '#9CA3AF',
  Rare: '#3B82F6',
  Epic: '#A855F7',
  Legendary: '#EAB308',
  Mythic: '#EC4899',
};

export const CLASS_COLORS: Record<CardClass, string> = {
  Warrior: '#EF4444',
  Mage: '#3B82F6',
  Assassin: '#6B7280',
  Tank: '#10B981',
  Support: '#10B981',
  Dragon: '#F59E0B',
  Demon: '#7C3AED',
  Guardian: '#059669',
  Beast: '#D97706',
  Celestial: '#EAB308',
};

export const FACTION_COLORS: Record<CardFaction, string> = {
  Fire: '#EF4444',
  Water: '#3B82F6',
  Earth: '#10B981',
  Wind: '#06B6D4',
  Light: '#EAB308',
  Dark: '#7C3AED',
  Neutral: '#9CA3AF',
};

// Starter deck for new players
export const STARTER_DECK: GameCard[] = [
  ALL_CARDS[0], ALL_CARDS[0], ALL_CARDS[0], // Skeleton Warrior x3
  ALL_CARDS[6], ALL_CARDS[6], // Wolf x2
  ALL_CARDS[1], ALL_CARDS[1], // Goblin Scout x2
  ALL_CARDS[2], ALL_CARDS[2], // Militia x2
  ALL_CARDS[3], ALL_CARDS[3], // Slime x2
  ALL_CARDS[10], ALL_CARDS[10], // Fire Imp x2
  ALL_CARDS[13], // Crystal Golem
  ALL_CARDS[14], // Novice Mage
  ALL_CARDS[20], ALL_CARDS[20], // Squire x2
  ALL_CARDS[29], // Light Wisp
  ALL_CARDS[34], // Spark Elemental
  ALL_CARDS[35], // Healing Monk
  ALL_CARDS[37], // Sea Crab
  ALL_CARDS[40], ALL_CARDS[40], // Elven Archer x2
];
