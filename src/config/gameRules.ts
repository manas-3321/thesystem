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

  // Rank styling info (Violet aesthetic)
  RANK_DETAILS: {
    E: { label: 'E-Rank', color: '#94A3B8', glow: 'rgba(148, 163, 184, 0.3)', bg: 'rgba(30, 41, 59, 0.6)' },
    D: { label: 'D-Rank', color: '#60A5FA', glow: 'rgba(96, 165, 250, 0.3)', bg: 'rgba(30, 58, 138, 0.6)' },
    C: { label: 'C-Rank', color: '#34D399', glow: 'rgba(52, 211, 153, 0.3)', bg: 'rgba(6, 78, 59, 0.6)' },
    B: { label: 'B-Rank', color: '#A78BFA', glow: 'rgba(167, 139, 250, 0.4)', bg: 'rgba(76, 29, 149, 0.6)' },
    A: { label: 'A-Rank', color: '#E879F9', glow: 'rgba(232, 121, 249, 0.4)', bg: 'rgba(112, 26, 117, 0.6)' },
    S: { label: 'S-Rank', color: '#FBBF24', glow: 'rgba(251, 191, 36, 0.5)', bg: 'rgba(120, 53, 15, 0.6)' },
  } as Record<Rank, { label: string; color: string; glow: string; bg: string }>,

  // Metadata for the 5 stats with refined violet palette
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
      color: '#38BDF8',
    },
    INT: {
      name: 'Intelligence',
      code: 'INT',
      description: 'Deep coding, learning, problem solving',
      color: '#A78BFA',
    },
    PER: {
      name: 'Perception',
      code: 'PER',
      description: 'Meditation, mindfulness, sensory focus',
      color: '#E879F9',
    },
  } as Record<StatType, { name: string; code: string; description: string; color: string }>,
};
