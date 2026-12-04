// ==========================================
// THE SYSTEM - Core Data Models (TypeScript)
// ==========================================

export type StatType = 'STR' | 'VIT' | 'AGI' | 'INT' | 'PER';

export interface Stats {
  STR: number;
  VIT: number;
  AGI: number;
  INT: number;
  PER: number;
}

export type Rank = 'E' | 'D' | 'C' | 'B' | 'A' | 'S';

export interface Player {
  name: string;
  level: number;
  rank: Rank;
  job: string;
  title: string;
  equippedTitleId?: string;
  hp: number;
  maxHp: number;
  mp: number;
  maxMp: number;
  currentXP: number;
  unspentStatPoints: number;
  gold: number;
  stats: Stats;
  streakDays: number;
  lastActiveDate: string;
}

export type QuestType = 'daily' | 'penalty' | 'urgent' | 'boss';

export interface Quest {
  id: string;
  title: string;
  description?: string;
  type: QuestType;
  statReward: StatType;
  currentCount: number;
  targetCount: number;
  unit: string;
  step: number;
  xpReward: number;
  goldReward: number;
  completed: boolean;
  deadline?: string;
  penaltyHp?: number;
  penaltyGold?: number;
  createdAt: string;
}

export interface SkillNode {
  id: string;
  name: string;
  category: 'Physical' | 'Mental' | 'Technical' | 'Survival';
  description: string;
  icon?: string;
  tier: number;
  requiredHours: number;
  loggedHours: number;
  unlocked: boolean;
  prerequisites: string[];
  bonusStat?: {
    stat: StatType;
    value: number;
  };
}

export interface Rune {
  id: string;
  name: string;
  description: string;
  icon: string;
  unlocked: boolean;
  costGold?: number;
  effect: {
    type: 'xp_boost' | 'gold_boost' | 'hp_regen' | 'stat_boost';
    targetStat?: StatType;
    percentage: number;
  };
}

export interface ShopItem {
  id: string;
  title: string;
  description: string;
  icon: string;
  cost: number;
  category: 'Reward' | 'Consumable' | 'Buff';
  purchasedCount: number;
  cooldownHours?: number;
  lastPurchasedAt?: string;
}

export interface PurchaseRecord {
  id: string;
  itemId: string;
  itemTitle: string;
  cost: number;
  timestamp: string;
}

export interface Title {
  id: string;
  name: string;
  description: string;
  bonusText: string;
  bonusStats?: Partial<Stats>;
  unlocked: boolean;
  unlockedAt?: string;
}

export interface Achievement {
  id: string;
  name: string;
  description: string;
  icon: string;
  xpReward: number;
  goldReward: number;
  unlocked: boolean;
  unlockedAt?: string;
  claimed?: boolean;
}

export interface HistoryEntry {
  id: string;
  date: string;
  questsCompleted: number;
  totalQuests: number;
  xpGained: number;
  goldGained: number;
  penaltyIncurred: boolean;
  notes?: string;
}

export type TabType = 'status' | 'quests' | 'skills' | 'shop' | 'profile';
