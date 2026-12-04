import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Player, StatType, TabType, Quest, ShopItem, Title, Achievement, PurchaseRecord, Stats, SkillNode, Rune } from '../types/system';
import { GAME_RULES } from '../config/gameRules';
import { BGM_PLAYLIST } from '../config/audioPlaylist';
import {
  INITIAL_PLAYER,
  INITIAL_DAILY_QUESTS,
  INITIAL_SHOP_ITEMS,
  INITIAL_TITLES,
  INITIAL_ACHIEVEMENTS,
  INITIAL_SKILL_NODES,
  INITIAL_RUNES,
  INITIAL_EMERGENCY_QUESTS,
} from '../config/initialData';
import { soundEngine } from '../utils/audio';
import { getTodayDateString } from '../utils/date';

interface LevelUpInfo {
  isOpen: boolean;
  oldLevel: number;
  newLevel: number;
  pointsGranted: number;
  newRank: string;
  rankChanged: boolean;
}

interface StatIncreaseNotice {
  stat: StatType;
  newTotal: number;
}

interface SystemStore {
  // Core State
  player: Player;
  dailyQuests: Quest[];
  penaltyQuest: Quest | null;
  penaltyLevel: number;
  lastResetDate: string;
  statProgress: Record<StatType, number>;
  activeTab: TabType;
  isMuted: boolean;
  bgmPlaying: boolean;
  bgmVolume: number;
  bgmTrackIndex: number;
  bgmAutoplayBlocked: boolean;
  levelUpModal: LevelUpInfo | null;
  statIncreaseNotice: StatIncreaseNotice | null;
  forceUnderThreeHoursSim: boolean;

  // Shop & Profile
  shopItems: ShopItem[];
  purchaseHistory: PurchaseRecord[];
  titles: Title[];
  achievements: Achievement[];

  // Phase 4: Skills, Runes & Emergency Quests
  skillNodes: SkillNode[];
  runes: Rune[];
  emergencyQuests: Quest[];

  // Actions
  setActiveTab: (tab: TabType) => void;
  toggleMute: () => void;
  toggleBgm: () => void;
  setBgmPlaying: (playing: boolean) => void;
  setBgmVolume: (volume: number) => void;
  nextBgmTrack: () => void;
  prevBgmTrack: () => void;
  setBgmTrackIndex: (index: number) => void;
  setBgmAutoplayBlocked: (blocked: boolean) => void;
  importFullBackup: (data: Partial<SystemStore>) => boolean;
  updatePlayerProfile: (updates: Partial<Pick<Player, 'name' | 'job'>>) => void;
  allocateStatPoint: (stat: StatType) => boolean;
  addXP: (amount: number) => void;
  dismissLevelUp: () => void;
  dismissStatIncreaseNotice: () => void;

  // Quest Actions
  incrementQuest: (questId: string, customAmount?: number) => void;
  addCustomQuest: (
    questData: Omit<Quest, 'id' | 'createdAt' | 'completed' | 'currentCount' | 'xpReward' | 'goldReward'>
  ) => void;
  updateQuest: (
    questId: string,
    updates: Partial<Omit<Quest, 'id' | 'createdAt' | 'xpReward' | 'goldReward'>>
  ) => void;
  deleteQuest: (questId: string) => void;
  reorderQuests: (fromIndex: number, toIndex: number) => void;
  completePenaltyQuest: () => void;

  // Midnight & Penalty
  checkMidnightReset: () => boolean;
  simulateMidnightReset: () => void;
  toggleSimulateUnderThreeHours: () => void;

  // Shop
  purchaseReward: (itemId: string) => boolean;
  addCustomReward: (rewardData: Omit<ShopItem, 'id' | 'purchasedCount'>) => void;
  deleteReward: (itemId: string) => void;

  // Titles & Achievements
  equipTitle: (titleId: string) => void;
  claimAchievement: (achievementId: string) => void;
  checkAutoUnlocks: () => void;

  // Phase 4: Skill Tree & Runes Actions
  logSkillHours: (nodeId: string, hours: number) => void;
  addCustomSkillNode: (nodeData: Omit<SkillNode, 'id' | 'loggedHours' | 'unlocked'>) => void;
  unlockRune: (runeId: string) => boolean;

  // Phase 4: Emergency & Boss Quests Actions
  incrementEmergencyQuest: (questId: string, amount?: number) => void;
  addEmergencyQuest: (
    questData: Omit<Quest, 'id' | 'createdAt' | 'completed' | 'currentCount' | 'xpReward' | 'goldReward'>
  ) => void;
  deleteEmergencyQuest: (questId: string) => void;

  resetToDefaults: () => void;
}

export const useSystemStore = create<SystemStore>()(
  persist(
    (set, get) => ({
      player: INITIAL_PLAYER,
      dailyQuests: INITIAL_DAILY_QUESTS,
      penaltyQuest: null,
      penaltyLevel: 0,
      lastResetDate: getTodayDateString(),
      statProgress: {
        STR: 0,
        VIT: 0,
        AGI: 0,
        INT: 0,
        PER: 0,
      },
      activeTab: 'status',
      isMuted: false,
      bgmPlaying: true,
      bgmVolume: 0.35,
      bgmTrackIndex: 0,
      bgmAutoplayBlocked: false,
      levelUpModal: null,
      statIncreaseNotice: null,
      forceUnderThreeHoursSim: false,

      // Initial Vault & Shop State
      shopItems: INITIAL_SHOP_ITEMS,
      purchaseHistory: [],
      titles: INITIAL_TITLES,
      achievements: INITIAL_ACHIEVEMENTS,

      // Phase 4: Skills, Runes, Emergency Quests
      skillNodes: INITIAL_SKILL_NODES,
      runes: INITIAL_RUNES,
      emergencyQuests: INITIAL_EMERGENCY_QUESTS,

      setActiveTab: (tab) => {
        soundEngine.playClick();
        set({ activeTab: tab });
      },

      toggleMute: () => {
        const next = !get().isMuted;
        soundEngine.setMuted(next);
        set({ isMuted: next });
      },

      toggleBgm: () => {
        set((s) => {
          // If browser blocked initial autoplay, tapping toggle should resume instead of turning off
          if (s.bgmPlaying && s.bgmAutoplayBlocked) {
            return { bgmPlaying: true, bgmAutoplayBlocked: false };
          }
          return { bgmPlaying: !s.bgmPlaying, bgmAutoplayBlocked: false };
        });
      },

      setBgmPlaying: (playing: boolean) => {
        set({ bgmPlaying: playing, bgmAutoplayBlocked: false });
      },

      setBgmVolume: (volume: number) => {
        const clamped = Math.max(0, Math.min(1, volume));
        set({ bgmVolume: clamped });
      },

      nextBgmTrack: () => {
        set((s) => ({
          bgmTrackIndex: (s.bgmTrackIndex + 1) % BGM_PLAYLIST.length,
        }));
      },

      prevBgmTrack: () => {
        set((s) => ({
          bgmTrackIndex: (s.bgmTrackIndex - 1 + BGM_PLAYLIST.length) % BGM_PLAYLIST.length,
        }));
      },

      setBgmTrackIndex: (index: number) => {
        const safeIndex = ((index % BGM_PLAYLIST.length) + BGM_PLAYLIST.length) % BGM_PLAYLIST.length;
        set({ bgmTrackIndex: safeIndex, bgmPlaying: true, bgmAutoplayBlocked: false });
      },

      setBgmAutoplayBlocked: (blocked: boolean) => {
        set({ bgmAutoplayBlocked: blocked });
      },

      importFullBackup: (data: Partial<SystemStore>) => {
        try {
          if (!data.player || !data.dailyQuests) return false;
          set((s) => ({
            ...s,
            player: data.player || s.player,
            dailyQuests: data.dailyQuests || s.dailyQuests,
            penaltyQuest: data.penaltyQuest !== undefined ? data.penaltyQuest : s.penaltyQuest,
            penaltyLevel: data.penaltyLevel !== undefined ? data.penaltyLevel : s.penaltyLevel,
            lastResetDate: data.lastResetDate || s.lastResetDate,
            statProgress: data.statProgress || s.statProgress,
            shopItems: data.shopItems || s.shopItems,
            purchaseHistory: data.purchaseHistory || s.purchaseHistory,
            titles: data.titles || s.titles,
            achievements: data.achievements || s.achievements,
            skillNodes: data.skillNodes || s.skillNodes,
            runes: data.runes || s.runes,
            emergencyQuests: data.emergencyQuests || s.emergencyQuests,
            isMuted: data.isMuted !== undefined ? data.isMuted : s.isMuted,
            bgmPlaying: data.bgmPlaying !== undefined ? data.bgmPlaying : s.bgmPlaying,
            bgmVolume: data.bgmVolume !== undefined ? data.bgmVolume : s.bgmVolume,
          }));
          return true;
        } catch {
          return false;
        }
      },

      updatePlayerProfile: (updates) => {
        set((state) => ({
          player: {
            ...state.player,
            ...updates,
          },
        }));
      },

      allocateStatPoint: (stat: StatType) => {
        const { player } = get();
        if (player.unspentStatPoints <= 0) return false;

        const currentVal = player.stats[stat];
        const newStats = {
          ...player.stats,
          [stat]: currentVal + 1,
        };

        const newMaxHp = stat === 'VIT' ? GAME_RULES.calculateMaxHp(newStats.VIT) : player.maxHp;
        const newMaxMp = stat === 'INT' ? GAME_RULES.calculateMaxMp(newStats.INT) : player.maxMp;

        soundEngine.playStatPoint();

        set((state) => ({
          player: {
            ...state.player,
            stats: newStats,
            unspentStatPoints: state.player.unspentStatPoints - 1,
            maxHp: newMaxHp,
            hp: stat === 'VIT' ? Math.min(state.player.hp + 15, newMaxHp) : state.player.hp,
            maxMp: newMaxMp,
            mp: stat === 'INT' ? Math.min(state.player.mp + 10, newMaxMp) : state.player.mp,
          },
        }));

        return true;
      },

      addXP: (amount: number) => {
        if (amount <= 0) return;

        const state = get();
        let currentXP = state.player.currentXP + amount;
        let level = state.player.level;
        let unspentPoints = state.player.unspentStatPoints;
        const initialLevel = level;
        const initialRank = state.player.rank;

        let leveledUp = false;
        let requiredXP = GAME_RULES.xpToNext(level);

        while (currentXP >= requiredXP) {
          currentXP -= requiredXP;
          level += 1;
          unspentPoints += GAME_RULES.STAT_POINTS_PER_LEVEL;
          leveledUp = true;
          requiredXP = GAME_RULES.xpToNext(level);
        }

        const newRank = GAME_RULES.calculateRank(level);
        const rankChanged = newRank !== initialRank;

        const updatedMaxHp = GAME_RULES.calculateMaxHp(state.player.stats.VIT);
        const updatedMaxMp = GAME_RULES.calculateMaxMp(state.player.stats.INT);

        set({
          player: {
            ...state.player,
            level,
            rank: newRank,
            currentXP,
            unspentStatPoints: unspentPoints,
            hp: leveledUp ? updatedMaxHp : state.player.hp,
            maxHp: updatedMaxHp,
            mp: leveledUp ? updatedMaxMp : state.player.mp,
            maxMp: updatedMaxMp,
          },
        });

        if (leveledUp) {
          soundEngine.playLevelUp();
          set({
            levelUpModal: {
              isOpen: true,
              oldLevel: initialLevel,
              newLevel: level,
              pointsGranted: (level - initialLevel) * GAME_RULES.STAT_POINTS_PER_LEVEL,
              newRank,
              rankChanged,
            },
          });
          get().checkAutoUnlocks();
        }
      },

      dismissLevelUp: () => {
        soundEngine.playClick();
        set({ levelUpModal: null });
      },

      dismissStatIncreaseNotice: () => {
        set({ statIncreaseNotice: null });
      },

      // Quests Logic with Rune Buff Multipliers
      incrementQuest: (questId: string, customAmount?: number) => {
        const state = get();
        if (state.penaltyQuest && state.penaltyQuest.id === questId) {
          const quest = state.penaltyQuest;
          const delta = customAmount ?? quest.step;
          const nextCount = Math.min(quest.targetCount, quest.currentCount + delta);
          const wasCompleted = quest.completed;
          const nowCompleted = nextCount >= quest.targetCount;

          if (nowCompleted && !wasCompleted) {
            soundEngine.playQuestComplete();
            set({
              penaltyQuest: {
                ...quest,
                currentCount: nextCount,
                completed: true,
              },
            });
            get().completePenaltyQuest();
          } else {
            soundEngine.playStepTick();
            set({
              penaltyQuest: {
                ...quest,
                currentCount: nextCount,
              },
            });
          }
          return;
        }

        const questIndex = state.dailyQuests.findIndex((q) => q.id === questId);
        if (questIndex === -1) return;

        const quest = state.dailyQuests[questIndex];
        const delta = customAmount ?? quest.step;
        const nextCount = Math.min(quest.targetCount, quest.currentCount + delta);
        const wasCompleted = quest.completed;
        const nowCompleted = nextCount >= quest.targetCount;

        const updatedQuests = [...state.dailyQuests];
        updatedQuests[questIndex] = {
          ...quest,
          currentCount: nextCount,
          completed: nowCompleted,
        };

        if (nowCompleted && !wasCompleted) {
          soundEngine.playQuestComplete();

          // Calculate Rune Buffs
          let xpMultiplier = 1;
          let goldMultiplier = 1;

          state.runes.forEach((rune) => {
            if (rune.unlocked) {
              if (rune.effect.type === 'xp_boost' && rune.effect.targetStat === quest.statReward) {
                xpMultiplier += rune.effect.percentage / 100;
              }
              if (rune.effect.type === 'gold_boost') {
                goldMultiplier += rune.effect.percentage / 100;
              }
            }
          });

          const finalXp = Math.round(quest.xpReward * xpMultiplier);
          const finalGold = Math.round(quest.goldReward * goldMultiplier);

          get().addXP(finalXp);
          const nextGold = state.player.gold + finalGold;

          const statKey = quest.statReward;
          const currentProgress = (state.statProgress[statKey] || 0) + 1;
          let newStatProgress = { ...state.statProgress, [statKey]: currentProgress };
          let newStats = { ...state.player.stats };
          let statIncreased = false;

          if (currentProgress >= GAME_RULES.COMPLETIONS_PER_STAT_GROWTH) {
            newStatProgress[statKey] = 0;
            newStats[statKey] = newStats[statKey] + 1;
            statIncreased = true;
            soundEngine.playStatPoint();
          }

          set((s) => ({
            dailyQuests: updatedQuests,
            statProgress: newStatProgress,
            player: {
              ...s.player,
              gold: nextGold,
              stats: newStats,
            },
            statIncreaseNotice: statIncreased
              ? { stat: statKey, newTotal: newStats[statKey] }
              : s.statIncreaseNotice,
          }));

          get().checkAutoUnlocks();
        } else {
          soundEngine.playStepTick();
          set({ dailyQuests: updatedQuests });
        }
      },

      addCustomQuest: (questData) => {
        soundEngine.playClick();
        const { xpReward, goldReward } = GAME_RULES.calculateDailyQuestReward(
          questData.targetCount,
          questData.step
        );
        const newQuest: Quest = {
          ...questData,
          xpReward,
          goldReward,
          id: `quest-${Date.now()}`,
          currentCount: 0,
          completed: false,
          createdAt: new Date().toISOString(),
        };

        set((state) => ({
          dailyQuests: [...state.dailyQuests, newQuest],
        }));
      },

      updateQuest: (questId, updates) => {
        soundEngine.playClick();
        set((state) => ({
          dailyQuests: state.dailyQuests.map((q) => {
            if (q.id !== questId) return q;
            const nextTarget = updates.targetCount ?? q.targetCount;
            const nextStep = updates.step ?? q.step;
            const effortChanged = nextTarget !== q.targetCount || nextStep !== q.step;
            const systemRewards = effortChanged
              ? GAME_RULES.calculateDailyQuestReward(nextTarget, nextStep)
              : { xpReward: q.xpReward, goldReward: q.goldReward };

            return {
              ...q,
              ...updates,
              xpReward: systemRewards.xpReward,
              goldReward: systemRewards.goldReward,
            };
          }),
        }));
      },

      deleteQuest: (questId) => {
        soundEngine.playClick();
        set((state) => ({
          dailyQuests: state.dailyQuests.filter((q) => q.id !== questId),
        }));
      },

      reorderQuests: (fromIndex, toIndex) => {
        const { dailyQuests } = get();
        if (
          fromIndex < 0 ||
          fromIndex >= dailyQuests.length ||
          toIndex < 0 ||
          toIndex >= dailyQuests.length
        ) {
          return;
        }

        const reordered = [...dailyQuests];
        const [movedItem] = reordered.splice(fromIndex, 1);
        reordered.splice(toIndex, 0, movedItem);

        soundEngine.playClick();
        set({ dailyQuests: reordered });
      },

      completePenaltyQuest: () => {
        const state = get();
        if (!state.penaltyQuest) return;

        soundEngine.playRelief();
        get().addXP(GAME_RULES.PENALTY.redemptionXp);

        set({
          penaltyQuest: null,
          penaltyLevel: 0,
        });
      },

      // Idempotent Midnight Reset
      checkMidnightReset: () => {
        const state = get();
        const today = getTodayDateString();

        if (state.lastResetDate === today) {
          return false;
        }

        const incompleteQuests = state.dailyQuests.filter((q) => !q.completed);
        const hadIncomplete = incompleteQuests.length > 0;

        let nextPenaltyQuest = state.penaltyQuest;
        let nextPenaltyLevel = state.penaltyLevel;
        let hpDeduction = 0;
        let goldDeduction = 0;

        if (hadIncomplete || nextPenaltyQuest !== null) {
          nextPenaltyLevel += 1;
          nextPenaltyQuest = GAME_RULES.generatePenaltyQuest(
            hadIncomplete ? incompleteQuests : [state.dailyQuests[0]],
            nextPenaltyLevel
          );

          const maxHp = state.player.maxHp;
          hpDeduction = Math.max(
            GAME_RULES.PENALTY.minHpLoss,
            Math.round(maxHp * GAME_RULES.PENALTY.hpPenaltyPercent * nextPenaltyLevel)
          );
          goldDeduction = Math.max(
            GAME_RULES.PENALTY.minGoldLoss,
            Math.round(state.player.gold * GAME_RULES.PENALTY.goldPenaltyPercent)
          );

          soundEngine.playPenaltyAlarm();
        }

        const resetQuests = state.dailyQuests.map((q) => ({
          ...q,
          currentCount: 0,
          completed: false,
        }));

        const newHp = Math.max(1, state.player.hp - hpDeduction);
        const newGold = Math.max(0, state.player.gold - goldDeduction);
        const newStreak = hadIncomplete ? 0 : state.player.streakDays + 1;

        set((s) => ({
          lastResetDate: today,
          dailyQuests: resetQuests,
          penaltyQuest: nextPenaltyQuest,
          penaltyLevel: nextPenaltyLevel,
          player: {
            ...s.player,
            hp: newHp,
            gold: newGold,
            streakDays: newStreak,
            lastActiveDate: today,
          },
        }));

        get().checkAutoUnlocks();
        return true;
      },

      simulateMidnightReset: () => {
        const state = get();
        const incompleteQuests = state.dailyQuests.filter((q) => !q.completed);
        const hadIncomplete = incompleteQuests.length > 0;

        let nextPenaltyLevel = state.penaltyLevel + 1;
        let nextPenaltyQuest = GAME_RULES.generatePenaltyQuest(
          hadIncomplete ? incompleteQuests : [state.dailyQuests[0]],
          nextPenaltyLevel
        );

        soundEngine.playPenaltyAlarm();

        const hpDeduction = 35 * nextPenaltyLevel;
        const goldDeduction = 40;

        const resetQuests = state.dailyQuests.map((q) => ({
          ...q,
          currentCount: 0,
          completed: false,
        }));

        set((s) => ({
          dailyQuests: resetQuests,
          penaltyQuest: nextPenaltyQuest,
          penaltyLevel: nextPenaltyLevel,
          player: {
            ...s.player,
            hp: Math.max(1, s.player.hp - hpDeduction),
            gold: Math.max(0, s.player.gold - goldDeduction),
          },
        }));
      },

      toggleSimulateUnderThreeHours: () => {
        soundEngine.playClick();
        set((state) => ({
          forceUnderThreeHoursSim: !state.forceUnderThreeHoursSim,
        }));
      },

      // Shop Actions
      purchaseReward: (itemId: string) => {
        const state = get();
        const item = state.shopItems.find((i) => i.id === itemId);
        if (!item) return false;

        if (state.player.gold < item.cost) {
          return false;
        }

        soundEngine.playPurchaseSound();

        const newGold = state.player.gold - item.cost;
        const record: PurchaseRecord = {
          id: `purch-${Date.now()}`,
          itemId: item.id,
          itemTitle: item.title,
          cost: item.cost,
          timestamp: new Date().toISOString(),
        };

        const updatedItems = state.shopItems.map((i) =>
          i.id === itemId
            ? {
                ...i,
                purchasedCount: i.purchasedCount + 1,
                lastPurchasedAt: new Date().toISOString(),
              }
            : i
        );

        set((s) => ({
          player: {
            ...s.player,
            gold: newGold,
          },
          shopItems: updatedItems,
          purchaseHistory: [record, ...s.purchaseHistory],
        }));

        get().checkAutoUnlocks();
        return true;
      },

      addCustomReward: (rewardData) => {
        soundEngine.playClick();
        const newItem: ShopItem = {
          ...rewardData,
          id: `shop-${Date.now()}`,
          purchasedCount: 0,
        };

        set((state) => ({
          shopItems: [...state.shopItems, newItem],
        }));
      },

      deleteReward: (itemId: string) => {
        soundEngine.playClick();
        set((state) => ({
          shopItems: state.shopItems.filter((i) => i.id !== itemId),
        }));
      },

      // Titles & Achievements
      equipTitle: (titleId: string) => {
        const state = get();
        const nextTitle = state.titles.find((t) => t.id === titleId && t.unlocked);
        if (!nextTitle) return;

        const currentTitle = state.titles.find((t) => t.id === state.player.equippedTitleId);

        const newStats: Stats = { ...state.player.stats };

        if (currentTitle && currentTitle.bonusStats) {
          (Object.keys(currentTitle.bonusStats) as StatType[]).forEach((stat) => {
            const val = currentTitle.bonusStats?.[stat] || 0;
            newStats[stat] = Math.max(1, newStats[stat] - val);
          });
        }

        if (nextTitle.bonusStats) {
          (Object.keys(nextTitle.bonusStats) as StatType[]).forEach((stat) => {
            const val = nextTitle.bonusStats?.[stat] || 0;
            newStats[stat] = newStats[stat] + val;
          });
        }

        soundEngine.playEquipSound();

        set((s) => ({
          player: {
            ...s.player,
            equippedTitleId: nextTitle.id,
            title: nextTitle.name,
            stats: newStats,
            maxHp: GAME_RULES.calculateMaxHp(newStats.VIT),
            maxMp: GAME_RULES.calculateMaxMp(newStats.INT),
          },
        }));
      },

      claimAchievement: (achievementId: string) => {
        const state = get();
        const ach = state.achievements.find((a) => a.id === achievementId && a.unlocked && !a.claimed);
        if (!ach) return;

        soundEngine.playAchievementClaim();

        get().addXP(ach.xpReward);
        const newGold = state.player.gold + ach.goldReward;

        set((s) => ({
          player: {
            ...s.player,
            gold: newGold,
          },
          achievements: s.achievements.map((a) =>
            a.id === achievementId ? { ...a, claimed: true } : a
          ),
        }));
      },

      checkAutoUnlocks: () => {
        const state = get();
        const { player, dailyQuests, titles, achievements } = state;

        let titleUpdated = false;
        const newTitles = titles.map((t) => {
          if (t.unlocked) return t;
          let unlockConditionMet = false;

          if (t.id === 't-2' && player.streakDays >= 7) unlockConditionMet = true;
          if (t.id === 't-3' && player.streakDays >= 30) unlockConditionMet = true;
          if (t.id === 't-4' && player.stats.INT >= 25) unlockConditionMet = true;
          if (t.id === 't-5' && player.level >= 100) unlockConditionMet = true;

          if (unlockConditionMet) {
            titleUpdated = true;
            return { ...t, unlocked: true, unlockedAt: new Date().toISOString() };
          }
          return t;
        });

        let achUpdated = false;
        const newAchs = achievements.map((a) => {
          if (a.unlocked) return a;
          let unlockConditionMet = false;

          const allCompleted = dailyQuests.length > 0 && dailyQuests.every((q) => q.completed);
          if (a.id === 'ach-2' && allCompleted) unlockConditionMet = true;
          if (a.id === 'ach-3' && player.gold >= 500) unlockConditionMet = true;
          if (a.id === 'ach-4' && player.level >= 10) unlockConditionMet = true;

          if (unlockConditionMet) {
            achUpdated = true;
            return { ...a, unlocked: true, unlockedAt: new Date().toISOString() };
          }
          return a;
        });

        if (titleUpdated || achUpdated) {
          set({
            titles: newTitles,
            achievements: newAchs,
          });
        }
      },

      // Phase 4: Skill Tree Hours & Mastery
      logSkillHours: (nodeId: string, hours: number) => {
        const state = get();
        const nodeIndex = state.skillNodes.findIndex((n) => n.id === nodeId);
        if (nodeIndex === -1) return;

        const node = state.skillNodes[nodeIndex];
        const nextLogged = node.loggedHours + hours;
        const reachedMastery = nextLogged >= node.requiredHours;
        const wasMastered = node.loggedHours >= node.requiredHours;

        let updatedNodes = [...state.skillNodes];
        updatedNodes[nodeIndex] = {
          ...node,
          loggedHours: nextLogged,
        };

        // If newly mastered: award permanent stat bonus
        let newStats = { ...state.player.stats };
        if (reachedMastery && !wasMastered) {
          soundEngine.playSkillUnlock();
          if (node.bonusStat) {
            newStats[node.bonusStat.stat] += node.bonusStat.value;
          }
        } else {
          soundEngine.playStepTick();
        }

        // Check if children can now be unlocked
        updatedNodes = updatedNodes.map((n) => {
          if (n.unlocked) return n;
          const prereqsMet = n.prerequisites.every((prereqId) => {
            const parent = updatedNodes.find((p) => p.id === prereqId);
            return parent && parent.loggedHours >= parent.requiredHours;
          });
          return prereqsMet ? { ...n, unlocked: true } : n;
        });

        set((s) => ({
          skillNodes: updatedNodes,
          player: {
            ...s.player,
            stats: newStats,
            maxHp: GAME_RULES.calculateMaxHp(newStats.VIT),
            maxMp: GAME_RULES.calculateMaxMp(newStats.INT),
          },
        }));
      },

      addCustomSkillNode: (nodeData) => {
        soundEngine.playClick();
        const newNode: SkillNode = {
          ...nodeData,
          id: `skill-${Date.now()}`,
          loggedHours: 0,
          unlocked: nodeData.prerequisites.length === 0,
        };

        set((s) => ({
          skillNodes: [...s.skillNodes, newNode],
        }));
      },

      unlockRune: (runeId: string) => {
        const state = get();
        const rune = state.runes.find((r) => r.id === runeId);
        if (!rune || rune.unlocked) return false;

        const cost = rune.costGold || 250;
        if (state.player.gold < cost) return false;

        soundEngine.playRuneUnlock();

        set((s) => ({
          player: {
            ...s.player,
            gold: s.player.gold - cost,
          },
          runes: s.runes.map((r) =>
            r.id === runeId ? { ...r, unlocked: true } : r
          ),
        }));
        return true;
      },

      // Phase 4: Emergency & Boss Quests
      incrementEmergencyQuest: (questId: string, amount?: number) => {
        const state = get();
        const qIndex = state.emergencyQuests.findIndex((q) => q.id === questId);
        if (qIndex === -1) return;

        const quest = state.emergencyQuests[qIndex];
        const delta = amount ?? quest.step;
        const nextCount = Math.min(quest.targetCount, quest.currentCount + delta);
        const wasCompleted = quest.completed;
        const nowCompleted = nextCount >= quest.targetCount;

        const updated = [...state.emergencyQuests];
        updated[qIndex] = {
          ...quest,
          currentCount: nextCount,
          completed: nowCompleted,
        };

        if (nowCompleted && !wasCompleted) {
          soundEngine.playLevelUp();
          get().addXP(quest.xpReward);
          const nextGold = state.player.gold + quest.goldReward;

          set((s) => ({
            emergencyQuests: updated,
            player: {
              ...s.player,
              gold: nextGold,
            },
          }));
        } else {
          soundEngine.playStepTick();
          set({ emergencyQuests: updated });
        }
      },

      addEmergencyQuest: (questData) => {
        soundEngine.playClick();
        const { xpReward, goldReward } = GAME_RULES.calculateEmergencyQuestReward(
          questData.type === 'boss',
          questData.targetCount,
          questData.step
        );
        const newQuest: Quest = {
          ...questData,
          xpReward,
          goldReward,
          id: `emer-${Date.now()}`,
          currentCount: 0,
          completed: false,
          createdAt: new Date().toISOString(),
        };

        set((s) => ({
          emergencyQuests: [...s.emergencyQuests, newQuest],
        }));
      },

      deleteEmergencyQuest: (questId: string) => {
        soundEngine.playClick();
        set((s) => ({
          emergencyQuests: s.emergencyQuests.filter((q) => q.id !== questId),
        }));
      },

      resetToDefaults: () => {
        set({
          player: INITIAL_PLAYER,
          dailyQuests: INITIAL_DAILY_QUESTS,
          penaltyQuest: null,
          penaltyLevel: 0,
          lastResetDate: getTodayDateString(),
          activeTab: 'status',
          levelUpModal: null,
          statIncreaseNotice: null,
          forceUnderThreeHoursSim: false,
          shopItems: INITIAL_SHOP_ITEMS,
          purchaseHistory: [],
          titles: INITIAL_TITLES,
          achievements: INITIAL_ACHIEVEMENTS,
          skillNodes: INITIAL_SKILL_NODES,
          runes: INITIAL_RUNES,
          emergencyQuests: INITIAL_EMERGENCY_QUESTS,
          bgmPlaying: true,
          bgmVolume: 0.35,
          bgmTrackIndex: 0,
        });
      },
    }),
    {
      name: 'the_system_solo_leveling_v4',
      partialize: (state) => ({
        player: state.player,
        dailyQuests: state.dailyQuests,
        penaltyQuest: state.penaltyQuest,
        penaltyLevel: state.penaltyLevel,
        lastResetDate: state.lastResetDate,
        statProgress: state.statProgress,
        isMuted: state.isMuted,
        bgmPlaying: state.bgmPlaying,
        bgmVolume: state.bgmVolume,
        bgmTrackIndex: state.bgmTrackIndex,
        shopItems: state.shopItems,
        purchaseHistory: state.purchaseHistory,
        titles: state.titles,
        achievements: state.achievements,
        skillNodes: state.skillNodes,
        runes: state.runes,
        emergencyQuests: state.emergencyQuests,
      }),
    }
  )
);
