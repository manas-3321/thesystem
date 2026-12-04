import React from 'react';
import type { Rune } from '../../types/system';
import { HudCard } from '../common/HudCard';
import { Sparkles, Check, Zap } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface RuneMatrixProps {
  runes: Rune[];
  playerGold: number;
  onUnlockRune: (runeId: string) => void;
}

export const RuneMatrix: React.FC<RuneMatrixProps> = ({
  runes,
  playerGold,
  onUnlockRune,
}) => {
  const haptics = useHaptics();

  const handleUnlock = (runeId: string) => {
    haptics.heavy();
    onUnlockRune(runeId);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="font-semibold text-sm text-white">
            Passive Rune Matrix
          </h2>
          <p className="text-[11px] text-slate-400">
            Persistent passive multiplier buffs etched into your hunter soul
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-2.5">
        {runes.map((rune) => {
          const isUnlocked = rune.unlocked;
          const cost = rune.costGold || 250;
          const canAfford = playerGold >= cost;

          return (
            <HudCard
              key={rune.id}
              variant={isUnlocked ? 'violet' : 'default'}
              className={`p-3.5 flex items-center justify-between gap-3 transition-all ${
                isUnlocked
                  ? 'border-violet-500/40 bg-violet-950/20 shadow-[0_0_20px_rgba(139,92,246,0.15)]'
                  : 'opacity-65 hover:opacity-90'
              }`}
            >
              <div className="flex items-center gap-3 flex-1 min-w-0">
                <div
                  className={`w-11 h-11 shrink-0 rounded-xl flex items-center justify-center text-xl border ${
                    isUnlocked
                      ? 'bg-violet-600/25 border-violet-400 text-violet-200 shadow-[0_0_15px_rgba(167,139,250,0.4)]'
                      : 'bg-black/30 border-white/[0.06] text-slate-500'
                  }`}
                >
                  {rune.icon}
                </div>

                <div className="flex flex-col min-w-0">
                  <div className="flex items-center gap-2">
                    <h3 className="font-semibold text-sm text-white truncate">
                      {rune.name}
                    </h3>
                    {isUnlocked && (
                      <span className="text-[10px] text-violet-300 font-medium px-2 py-0.2 rounded-full bg-violet-500/20 border border-violet-400/30 flex items-center gap-1">
                        <Check size={10} /> Active Buff
                      </span>
                    )}
                  </div>

                  <p className="text-[11px] text-slate-400 line-clamp-1 mt-0.5">
                    {rune.description}
                  </p>

                  <div className="flex items-center gap-1.5 mt-1">
                    <span className="text-[11px] font-medium text-emerald-400 flex items-center gap-1">
                      <Zap size={12} />
                      {rune.effect.type === 'xp_boost'
                        ? `+${rune.effect.percentage}% XP on ${rune.effect.targetStat} Quests`
                        : `+${rune.effect.percentage}% Gold on all Quests`}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action / Status */}
              <div className="shrink-0">
                {isUnlocked ? (
                  <div className="w-8 h-8 rounded-full bg-violet-600/20 border border-violet-400/40 flex items-center justify-center text-violet-300">
                    <Sparkles size={15} />
                  </div>
                ) : (
                  <button
                    disabled={!canAfford}
                    onClick={() => handleUnlock(rune.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium transition-all ${
                      canAfford
                        ? 'bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 shadow-[0_0_12px_rgba(251,191,36,0.2)] active:scale-95'
                        : 'bg-white/[0.02] border border-white/[0.04] text-slate-500 cursor-not-allowed opacity-50'
                    }`}
                  >
                    <span>{canAfford ? `Etch (${cost} 🪙)` : `Need ${cost} G`}</span>
                  </button>
                )}
              </div>
            </HudCard>
          );
        })}
      </div>
    </div>
  );
};
