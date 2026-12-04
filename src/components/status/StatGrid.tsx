import React from 'react';
import type { Stats, StatType } from '../../types/system';
import { GAME_RULES } from '../../config/gameRules';
import { Plus } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface StatGridProps {
  stats: Stats;
  unspentPoints: number;
  onAllocate: (stat: StatType) => void;
}

export const StatGrid: React.FC<StatGridProps> = ({ stats, unspentPoints, onAllocate }) => {
  const haptics = useHaptics();
  const statList: StatType[] = ['STR', 'VIT', 'AGI', 'INT', 'PER'];

  const handleAllocate = (stat: StatType) => {
    if (unspentPoints > 0) {
      haptics.medium();
      onAllocate(stat);
    }
  };

  return (
    <div className="grid grid-cols-1 gap-2 w-full">
      {statList.map((statKey) => {
        const meta = GAME_RULES.STAT_META[statKey];
        const value = stats[statKey];
        const canUpgrade = unspentPoints > 0;

        return (
          <div
            key={statKey}
            className={`flex items-center justify-between p-2.5 px-3 rounded-xl bg-white/[0.03] border transition-all duration-200 ${
              canUpgrade
                ? 'border-violet-500/40 hover:border-violet-400/80 shadow-[0_0_12px_rgba(139,92,246,0.15)]'
                : 'border-white/[0.05]'
            }`}
          >
            {/* Stat Details */}
            <div className="flex items-center gap-3">
              <div
                className="w-9 h-9 rounded-lg flex items-center justify-center font-bold text-xs border"
                style={{
                  color: meta.color,
                  borderColor: `${meta.color}40`,
                  backgroundColor: `${meta.color}15`,
                }}
              >
                {statKey}
              </div>

              <div className="flex flex-col">
                <span className="font-medium text-xs text-slate-100">
                  {meta.name}
                </span>
                <span className="text-[11px] text-slate-400 font-normal line-clamp-1">
                  {meta.description}
                </span>
              </div>
            </div>

            {/* Value & Action */}
            <div className="flex items-center gap-2.5">
              <span
                className="font-mono font-semibold text-base tabular-nums px-2"
                style={{ color: meta.color }}
              >
                {value}
              </span>

              {/* Allocate '+' Button */}
              <button
                type="button"
                disabled={!canUpgrade}
                onClick={() => handleAllocate(statKey)}
                aria-label={`Add 1 point to ${meta.name}`}
                className={`w-8 h-8 rounded-lg flex items-center justify-center border transition-all duration-200 active:scale-95 ${
                  canUpgrade
                    ? 'bg-violet-600/30 border-violet-400 text-violet-200 shadow-[0_0_12px_rgba(167,139,250,0.5)] hover:bg-violet-600/50 animate-pulse'
                    : 'bg-white/[0.02] border-white/[0.04] text-slate-600 opacity-25 cursor-not-allowed'
                }`}
              >
                <Plus size={15} strokeWidth={2.5} />
              </button>
            </div>
          </div>
        );
      })}
    </div>
  );
};
