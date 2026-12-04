import React, { useState } from 'react';
import type { Quest } from '../../types/system';
import { useSystemStore } from '../../store/useSystemStore';
import { CountdownBanner } from './CountdownBanner';
import { PenaltyQuestCard } from './PenaltyQuestCard';
import { QuestCard } from './QuestCard';
import { QuestModal } from './QuestModal';
import { HudCard } from '../common/HudCard';
import { GlowButton } from '../common/GlowButton';
import { Plus, Sparkles, AlertOctagon, ChevronDown, ChevronUp } from 'lucide-react';

export const DailyQuestsView: React.FC = () => {
  const {
    dailyQuests,
    penaltyQuest,
    penaltyLevel,
    statIncreaseNotice,
    forceUnderThreeHoursSim,
    incrementQuest,
    addCustomQuest,
    updateQuest,
    deleteQuest,
    reorderQuests,
    completePenaltyQuest,
    simulateMidnightReset,
    toggleSimulateUnderThreeHours,
    dismissStatIncreaseNotice,
  } = useSystemStore();

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [questToEdit, setQuestToEdit] = useState<Quest | null>(null);
  const [showDevTools, setShowDevTools] = useState(false);

  const completedCount = dailyQuests.filter((q) => q.completed).length;
  const totalCount = dailyQuests.length;

  const handleOpenAddModal = () => {
    setQuestToEdit(null);
    setIsModalOpen(true);
  };

  const handleOpenEditModal = (quest: Quest) => {
    setQuestToEdit(quest);
    setIsModalOpen(true);
  };

  const handleSaveQuest = (
    questData: Omit<Quest, 'id' | 'createdAt' | 'completed' | 'currentCount' | 'xpReward' | 'goldReward'>
  ) => {
    if (questToEdit) {
      updateQuest(questToEdit.id, questData);
    } else {
      addCustomQuest(questData);
    }
  };

  return (
    <div className="flex flex-col gap-3.5 pb-20 w-full max-w-lg mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between px-1">
        <h1 className="font-semibold text-lg text-white tracking-tight">
          Daily Quests
        </h1>
        <button
          onClick={handleOpenAddModal}
          className="flex items-center gap-1.5 px-3 py-1 bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/45 text-sky-100 font-medium text-xs rounded-full transition-colors shadow-[0_0_14px_rgba(56,189,248,0.2)]"
        >
          <Plus size={14} />
          <span>New Quest</span>
        </button>
      </div>

      {/* Natural Stat Increase Toast */}
      {statIncreaseNotice && (
        <div className="p-3 bg-emerald-500/15 border border-emerald-500/30 rounded-xl shadow-[0_0_20px_rgba(52,211,153,0.2)] animate-fadeIn">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles size={15} className="text-emerald-400" />
              <span className="font-medium text-xs text-white">
                Attribute Growth!
              </span>
            </div>
            <button
              onClick={dismissStatIncreaseNotice}
              className="text-[10px] text-slate-400 hover:text-white"
            >
              Dismiss
            </button>
          </div>
          <p className="text-xs text-slate-200 mt-0.5">
            Through consistent discipline, your{' '}
            <strong className="text-emerald-400">
              {statIncreaseNotice.stat}
            </strong>{' '}
            stat increased to{' '}
            <strong className="text-emerald-400 font-mono">
              {statIncreaseNotice.newTotal}
            </strong>!
          </p>
        </div>
      )}

      {/* Pinned Midnight Countdown & Urgency Banner */}
      <CountdownBanner
        completedCount={completedCount}
        totalCount={totalCount}
        forceUnderThreeHours={forceUnderThreeHoursSim}
      />

      {/* Active Penalty Quest Card */}
      {penaltyQuest && (
        <PenaltyQuestCard
          quest={penaltyQuest}
          penaltyLevel={penaltyLevel}
          onIncrement={incrementQuest}
          onClear={completePenaltyQuest}
        />
      )}

      {/* Daily Quest Cards List */}
      <div className="space-y-2.5">
        {dailyQuests.map((quest, index) => (
          <QuestCard
            key={quest.id}
            quest={quest}
            isFirst={index === 0}
            isLast={index === dailyQuests.length - 1}
            onIncrement={incrementQuest}
            onEdit={handleOpenEditModal}
            onDelete={deleteQuest}
            onMoveUp={() => reorderQuests(index, index - 1)}
            onMoveDown={() => reorderQuests(index, index + 1)}
          />
        ))}

        {dailyQuests.length === 0 && (
          <HudCard variant="default" className="p-8 text-center">
            <p className="text-slate-400 text-sm">
              No daily quests registered.
            </p>
            <GlowButton variant="blue" size="sm" onClick={handleOpenAddModal} className="mt-3">
              Add First Quest
            </GlowButton>
          </HudCard>
        )}
      </div>

      {/* Minimal Collapsible Simulation Drawer */}
      <div className="pt-1">
        <button
          onClick={() => setShowDevTools(!showDevTools)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.04] text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span>Simulation Controls (Midnight & Penalty Testing)</span>
          {showDevTools ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {showDevTools && (
          <HudCard variant="default" className="p-3 mt-2 border-white/[0.06]">
            <div className="grid grid-cols-2 gap-2">
              <button
                onClick={simulateMidnightReset}
                className="flex items-center justify-center gap-1.5 py-2 px-3 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs rounded-xl transition-all"
              >
                <AlertOctagon size={13} />
                <span>Trigger Midnight</span>
              </button>

              <button
                onClick={toggleSimulateUnderThreeHours}
                className={`flex items-center justify-center gap-1.5 py-2 px-3 border text-xs rounded-xl transition-all ${
                  forceUnderThreeHoursSim
                    ? 'bg-rose-500/20 border-rose-500/40 text-rose-300'
                    : 'bg-white/[0.03] border-white/10 text-slate-300 hover:border-white/20'
                }`}
              >
                <span>{forceUnderThreeHoursSim ? 'Disable <3h Alert' : 'Simulate <3h Alert'}</span>
              </button>
            </div>
          </HudCard>
        )}
      </div>

      {/* Quest Inscription / Edit Modal */}
      <QuestModal
        isOpen={isModalOpen}
        questToEdit={questToEdit}
        onClose={() => setIsModalOpen(false)}
        onSave={handleSaveQuest}
      />
    </div>
  );
};
