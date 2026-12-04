import React from 'react';
import type { Quest } from '../../types/system';
import { GAME_RULES } from '../../config/gameRules';
import { HudCard } from '../common/HudCard';
import { Check, Plus, Edit2, Trash2, ArrowUp, ArrowDown } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface QuestCardProps {
  quest: Quest;
  isFirst: boolean;
  isLast: boolean;
  onIncrement: (questId: string, amount?: number) => void;
  onEdit: (quest: Quest) => void;
  onDelete: (questId: string) => void;
  onMoveUp: () => void;
  onMoveDown: () => void;
}

export const QuestCard: React.FC<QuestCardProps> = ({
  quest,
  isFirst,
  isLast,
  onIncrement,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
}) => {
  const haptics = useHaptics();
  const meta = GAME_RULES.STAT_META[quest.statReward];
  const percent = Math.min(100, Math.round((quest.currentCount / (quest.targetCount || 1)) * 100));
  const isCompleted = quest.completed || quest.currentCount >= quest.targetCount;

  const handleStep = () => {
    haptics.light();
    onIncrement(quest.id, quest.step);
  };

  const handleSingleStep = () => {
    haptics.light();
    onIncrement(quest.id, 1);
  };

  return (
    <HudCard
      variant={isCompleted ? 'default' : 'violet'}
      className={`p-3.5 transition-all duration-300 ${
        isCompleted
          ? 'border-emerald-500/30 bg-[#0E1F18]/40'
          : 'hover:border-violet-400/30'
      }`}
    >
      {/* Top Header: Stat Badge & Action Icons */}
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-1.5">
          {/* Stat Pill */}
          <span
            className="text-[10px] font-semibold px-2 py-0.5 rounded-md border"
            style={{
              color: meta.color,
              borderColor: `${meta.color}35`,
              backgroundColor: `${meta.color}15`,
            }}
          >
            {meta.code}
          </span>

          {/* Reward Badges */}
          <span className="text-[10px] font-mono text-violet-300 font-medium bg-violet-500/10 px-2 py-0.5 rounded-md border border-violet-500/20">
            +{quest.xpReward} XP
          </span>
          <span className="text-[10px] font-mono text-amber-300 font-medium bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
            +{quest.goldReward} G
          </span>
        </div>

        {/* Card Controls */}
        <div className="flex items-center gap-0.5 text-slate-400">
          <button
            type="button"
            disabled={isFirst}
            onClick={onMoveUp}
            aria-label="Move Quest Up"
            className="p-1 hover:text-violet-300 disabled:opacity-20 transition-colors"
          >
            <ArrowUp size={13} />
          </button>
          <button
            type="button"
            disabled={isLast}
            onClick={onMoveDown}
            aria-label="Move Quest Down"
            className="p-1 hover:text-violet-300 disabled:opacity-20 transition-colors"
          >
            <ArrowDown size={13} />
          </button>
          <button
            type="button"
            onClick={() => onEdit(quest)}
            aria-label="Edit Quest"
            className="p-1 hover:text-violet-300 transition-colors"
          >
            <Edit2 size={13} />
          </button>
          <button
            type="button"
            onClick={() => onDelete(quest.id)}
            aria-label="Delete Quest"
            className="p-1 hover:text-rose-400 transition-colors"
          >
            <Trash2 size={13} />
          </button>
        </div>
      </div>

      {/* Quest Title & Description */}
      <div className="mb-2.5">
        <h3
          className={`font-semibold text-sm tracking-tight transition-colors ${
            isCompleted ? 'text-emerald-400' : 'text-slate-100'
          }`}
        >
          {quest.title}
        </h3>
        {quest.description && (
          <p className="text-[11px] text-slate-400 mt-0.5 line-clamp-1">
            {quest.description}
          </p>
        )}
      </div>

      {/* Progress Track */}
      <div className="space-y-1 mb-3">
        <div className="flex justify-between items-center text-xs">
          <span className="text-[11px] text-slate-400">Progress</span>
          <span className="font-mono text-xs tabular-nums text-slate-200">
            <strong className={isCompleted ? 'text-emerald-400' : 'text-violet-300'}>
              {quest.currentCount}
            </strong>{' '}
            / {quest.targetCount} <span className="uppercase text-[10px] text-slate-400">{quest.unit}</span> ({percent}%)
          </span>
        </div>

        <div className="h-1.5 w-full bg-black/40 rounded-full border border-white/[0.06] overflow-hidden p-[0.5px]">
          <div
            className={`h-full transition-all duration-300 rounded-full ${
              isCompleted
                ? 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                : 'bg-gradient-to-r from-violet-600 to-purple-400 shadow-[0_0_8px_rgba(167,139,250,0.5)]'
            }`}
            style={{ width: `${percent}%` }}
          />
        </div>
      </div>

      {/* Quick Step Buttons / Completed State */}
      <div className="flex items-center gap-2">
        {isCompleted ? (
          <div className="w-full py-2 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center gap-1.5 text-emerald-300 font-medium text-xs">
            <Check size={14} strokeWidth={2.5} /> Completed
          </div>
        ) : (
          <>
            <button
              type="button"
              onClick={handleSingleStep}
              className="px-3 py-2 min-h-[40px] bg-white/[0.03] border border-white/10 hover:border-violet-400/40 text-slate-200 font-mono text-xs rounded-xl font-medium active:scale-95 transition-colors select-none"
            >
              +1
            </button>

            <button
              type="button"
              onClick={handleStep}
              className="flex-1 py-2 px-4 min-h-[40px] bg-violet-600/25 border border-violet-500/40 hover:bg-violet-600/35 active:bg-violet-600/45 text-violet-200 font-medium text-xs tracking-wide rounded-xl flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(139,92,246,0.2)] active:scale-[0.98] transition-all select-none"
            >
              <Plus size={15} strokeWidth={2.5} />
              <span>+{quest.step} {quest.unit}</span>
            </button>
          </>
        )}
      </div>
    </HudCard>
  );
};
