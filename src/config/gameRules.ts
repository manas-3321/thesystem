import type { Rank, StatType, Quest } from '../types/system';

// ==========================================
// GAME RULES & BALANCING CONFIGURATION
// ==========================================

export const GAME_RULES = {
  // XP curve: xpToNext(level) = round(100 * level^1.5)
  xpToNext: (level: number): number => {
    return Math.round(100 * Math.pow(level, 1.5));
  },

  // Stat points granted on each level up
  STAT_POINTS_PER_LEVEL: 5,

  // Completions of stat-linked quests needed to trigger a natural +1 stat increase
  COMPLETIONS_PER_STAT_GROWTH: 5,

  // Max HP calculation based on Vitality
  calculateMaxHp: (vitality: number): number => {
    return 100 + vitality * 15;
  },

  // Max MP calculation based on Intelligence
  calculateMaxMp: (intelligence: number): number => {
    return 50 + intelligence * 10;
  },

  // Rank thresholds based on level
  calculateRank: (level: number): Rank => {
    if (level >= 100) return 'S';
    if (level >= 70) return 'A';
    if (level >= 45) return 'B';
    if (level >= 25) return 'C';
    if (level >= 10) return 'D';
    return 'E';
  },

  // System-assigned Daily Quest rewards (not user-editable)
  calculateDailyQuestReward: (
    targetCount: number,
    step: number
  ): { xpReward: number; goldReward: number } => {
    const steps = Math.max(1, Math.ceil(targetCount / Math.max(1, step)));
    const xpReward = Math.min(80, Math.max(25, 25 + steps * 2));
    const goldReward = Math.min(100, Math.max(30, 30 + Math.round(steps * 2.5)));
    return { xpReward, goldReward };
  },

  // System-assigned Emergency & Boss Quest rewards (not user-editable)
  calculateEmergencyQuestReward: (
    isBoss: boolean,
    targetCount: number,
    step: number
  ): { xpReward: number; goldReward: number } => {
    const steps = Math.max(1, Math.ceil(targetCount / Math.max(1, step)));
    if (isBoss) {
      const xpReward = Math.min(1000, Math.max(500, 450 + steps * 15));
      const goldReward = Math.min(1250, Math.max(600, 550 + steps * 20));
      return { xpReward, goldReward };
    }
    const xpReward = Math.min(500, Math.max(250, 220 + steps * 10));
    const goldReward = Math.min(600, Math.max(300, 260 + steps * 12));
    return { xpReward, goldReward };
  },

  // Penalty quest generator formulas
  PENALTY: {
    baseWorkloadMultiplier: 1.5,
    escalationMultiplierPerDay: 0.25,
    hpPenaltyPercent: 0.25,
    goldPenaltyPercent: 0.20,
    minHpLoss: 30,
    minGoldLoss: 40,
    redemptionXp: 120,
  },

  // Generate a Penalty Quest from incomplete quests
  generatePenaltyQuest: (incompleteQuests: Quest[], penaltyLevel: number = 1): Quest => {
    const mult = 1.5 + (penaltyLevel - 1) * 0.25;

    let title = 'SURVIVE IN THE PENALTY ZONE';
    let targetCount = 150;
    let unit = 'reps';
    let step = 10;
    let statReward: StatType = 'VIT';

    if (incompleteQuests.length > 0) {
      const primary = incompleteQuests[0];
      targetCount = Math.round(primary.targetCount * mult);
      unit = primary.unit;
      step = primary.step;
      statReward = primary.statReward;
      title = `PENALTY: ${primary.title.toUpperCase()} (+${Math.round((mult - 1) * 100)}% LOAD)`;
    }

    return {
      id: `penalty-${Date.now()}`,
      title,
      description: `Survival trial active (Severity Level ${penaltyLevel}). Complete this trial to escape the Penalty Zone.`,
      type: 'penalty',
      statReward,
      currentCount: 0,
      targetCount,
      unit,
      step,
      xpReward: Math.round(100 * mult),
      goldReward: Math.round(50 * mult),
      completed: false,
      penaltyHp: 40 * penaltyLevel,
      penaltyGold: 50 * penaltyLevel,
      createdAt: new Date().toISOString(),
    };
  },

  // Rank styling info (Bright Blue Solo Leveling aesthetic)
  RANK_DETAILS: {
    E: { label: 'E-Rank', color: '#94A3B8', glow: 'rgba(148, 163, 184, 0.35)', bg: 'rgba(15, 30, 58, 0.7)' },
    D: { label: 'D-Rank', color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.45)', bg: 'rgba(23, 55, 122, 0.65)' },
    C: { label: 'C-Rank', color: '#34D399', glow: 'rgba(52, 211, 153, 0.4)', bg: 'rgba(6, 78, 59, 0.6)' },
    B: { label: 'B-Rank', color: '#38BDF8', glow: 'rgba(56, 189, 248, 0.5)', bg: 'rgba(12, 74, 110, 0.7)' },
    A: { label: 'A-Rank', color: '#22D3EE', glow: 'rgba(34, 211, 238, 0.55)', bg: 'rgba(8, 51, 88, 0.75)' },
    S: { label: 'S-Rank', color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.55)', bg: 'rgba(120, 53, 15, 0.65)' },
  } as Record<Rank, { label: string; color: string; glow: string; bg: string }>,

  // Metadata for the 5 stats with vibrant luminous blue palette
  STAT_META: {
    STR: {
      name: 'Strength',
      code: 'STR',
      description: 'Physical power, lifts, bodyweight mastery',
      color: '#FB7185',
    },
    VIT: {
      name: 'Vitality',
      code: 'VIT',
      description: 'Stamina, health recovery, sleep resilience',
      color: '#34D399',
    },
    AGI: {
      name: 'Agility',
      code: 'AGI',
      description: 'Speed, running, cardio & reflexes',
      color: '#60A5FA',
    },
    INT: {
      name: 'Intelligence',
      code: 'INT',
      description: 'Deep coding, learning, problem solving',
      color: '#38BDF8',
    },
    PER: {
      name: 'Perception',
      code: 'PER',
      description: 'Meditation, mindfulness, sensory focus',
      color: '#22D3EE',
    },
  } as Record<StatType, { name: string; code: string; description: string; color: string }>,
};
