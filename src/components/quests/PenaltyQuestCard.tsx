import React from 'react';
import type { Quest } from '../../types/system';
import { HudCard } from '../common/HudCard';
import { GlowButton } from '../common/GlowButton';
import { Skull, Plus, ShieldCheck, HeartCrack, Coins } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface PenaltyQuestCardProps {
  quest: Quest;
  penaltyLevel: number;
  onIncrement: (questId: string, amount?: number) => void;
  onClear: () => void;
}

export const PenaltyQuestCard: React.FC<PenaltyQuestCardProps> = ({
  quest,
  penaltyLevel,
  onIncrement,
  onClear,
}) => {
  const haptics = useHaptics();
  const percent = Math.min(100, Math.round((quest.currentCount / (quest.targetCount || 1)) * 100));
  const isFinished = quest.completed || quest.currentCount >= quest.targetCount;

  const handleStep = () => {
    haptics.heavy();
    onIncrement(quest.id, quest.step);
  };

  return (
    <div className="relative animate-shake w-full">
      <HudCard
        variant="rose"
        className="p-4 pt-4 border-rose-500/40 shadow-[0_8px_32px_rgba(244,63,94,0.2)]"
      >
        {/* Warning Title Header */}
        <div className="flex items-start justify-between gap-2 mb-3">
          <div className="flex items-start gap-2.5">
            <div className="w-8 h-8 rounded-lg bg-rose-500/20 border border-rose-500/30 flex items-center justify-center text-rose-400">
              <Skull size={18} className="animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-semibold text-sm text-rose-300">
                  {quest.title}
                </h3>
              </div>
              <p className="text-[11px] text-slate-300 mt-0.5 line-clamp-2 leading-relaxed">
                {quest.description}
              </p>
            </div>
          </div>

          <span className="shrink-0 text-[10px] font-medium px-2 py-0.5 bg-rose-500/20 text-rose-300 border border-rose-500/30 rounded-full">
            Tier {penaltyLevel}
          </span>
        </div>

        {/* Penalties Incurred Pill */}
        <div className="grid grid-cols-2 gap-2 my-3 p-2 px-3 bg-black/40 border border-white/[0.06] rounded-xl text-xs">
          <div className="flex items-center gap-1.5 text-slate-300">
            <HeartCrack size={13} className="text-rose-400" />
            <span>HP Loss:</span>
            <strong className="text-rose-400 font-mono">-{quest.penaltyHp || 35}</strong>
          </div>
          <div className="flex items-center gap-1.5 text-slate-300">
            <Coins size={13} className="text-amber-400" />
            <span>Gold Loss:</span>
            <strong className="text-amber-400 font-mono">-{quest.penaltyGold || 40}</strong>
          </div>
        </div>

        {/* Progress Bar Track */}
        <div className="space-y-1.5 mb-3.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 text-[11px]">Survival Progress</span>
            <span className="font-mono text-xs tabular-nums text-slate-200">
              <strong className="text-rose-400">{quest.currentCount}</strong> / {quest.targetCount}{' '}
              <span className="text-[10px] text-slate-400 uppercase">{quest.unit}</span> ({percent}%)
            </span>
          </div>

          <div className="h-2 w-full bg-black/40 rounded-full border border-white/[0.06] overflow-hidden p-[1px]">
            <div
              className="h-full bg-gradient-to-r from-rose-600 to-rose-400 rounded-full transition-all duration-300"
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center gap-2">
          {isFinished ? (
            <GlowButton
              fullWidth
              variant="violet"
              size="md"
              onClick={onClear}
              className="border-emerald-500/40 text-emerald-300 bg-emerald-500/20 hover:bg-emerald-500/30"
            >
              <ShieldCheck size={16} className="mr-1.5" /> Survival Complete • Clear Penalty
            </GlowButton>
          ) : (
            <>
              <button
                type="button"
                onClick={() => onIncrement(quest.id, 1)}
                className="px-3 py-2 min-h-[44px] bg-white/[0.04] border border-white/10 hover:border-white/20 text-slate-300 font-mono text-xs rounded-xl font-medium active:scale-95"
              >
                +1
              </button>

              <GlowButton
                fullWidth
                variant="rose"
                size="md"
                onClick={handleStep}
                className="flex items-center justify-center gap-1.5"
              >
                <Plus size={15} strokeWidth={2.5} /> Add {quest.step} {quest.unit}
              </GlowButton>
            </>
          )}
        </div>
      </HudCard>
    </div>
  );
};
