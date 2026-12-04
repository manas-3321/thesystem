import React from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { HudCard } from '../common/HudCard';
import { Clock, AlertTriangle, CheckCircle2 } from 'lucide-react';

interface CountdownBannerProps {
  completedCount: number;
  totalCount: number;
  forceUnderThreeHours?: boolean;
}

export const CountdownBanner: React.FC<CountdownBannerProps> = ({
  completedCount,
  totalCount,
  forceUnderThreeHours = false,
}) => {
  const { formatted, isUnderThreeHours } = useCountdown(forceUnderThreeHours);
  const allCompleted = totalCount > 0 && completedCount === totalCount;
  const showUrgentWarning = isUnderThreeHours && !allCompleted;
  const percent = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  return (
    <div className="flex flex-col gap-2.5 w-full">
      {/* Pinned Countdown HUD Card */}
      <HudCard
        variant={showUrgentWarning ? 'rose' : 'blue'}
        className="p-3.5 pt-4"
      >
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-2">
            <Clock
              size={15}
              className={showUrgentWarning ? 'text-rose-400 animate-pulse' : 'text-sky-400'}
            />
            <span className="font-medium text-xs text-slate-300">
              Midnight Reset
            </span>
          </div>

          {/* Live Digital Timer */}
          <div
            className={`font-mono font-semibold text-xs tracking-wider tabular-nums px-3 py-1 rounded-full border ${
              showUrgentWarning
                ? 'bg-rose-500/20 border-rose-500/40 text-rose-300 animate-pulse'
                : 'bg-sky-500/10 border-sky-400/25 text-sky-300'
            }`}
          >
            {formatted} <span className="text-[10px] text-slate-400 font-normal">remaining</span>
          </div>
        </div>

        {/* Quest Completion Status */}
        <div className="space-y-1.5 mt-2.5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-300 flex items-center gap-1.5">
              {allCompleted ? (
                <CheckCircle2 size={13} className="text-emerald-400" />
              ) : (
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400 shadow-[0_0_8px_rgba(56,189,248,0.8)]" />
              )}
              Daily Progress:
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-300">
              <strong className={allCompleted ? 'text-emerald-400' : 'text-sky-300'}>
                {completedCount}
              </strong>{' '}
              / {totalCount} ({percent}%)
            </span>
          </div>

          {/* Progress Bar */}
          <div className="h-2 w-full bg-black/40 rounded-full border border-white/[0.06] overflow-hidden p-[1px]">
            <div
              className={`h-full rounded-full transition-all duration-500 ${
                allCompleted
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-400'
                  : showUrgentWarning
                  ? 'bg-gradient-to-r from-rose-600 to-rose-400'
                  : 'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.6)]'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>
      </HudCard>

      {/* Red Warning Alert Banner (Under 3 Hours Remaining & Incomplete) */}
      {showUrgentWarning && (
        <div className="p-3 bg-rose-500/15 border border-rose-500/30 rounded-xl shadow-[0_0_20px_rgba(244,63,94,0.2)] animate-pulse">
          <div className="flex items-start gap-2.5">
            <AlertTriangle size={17} className="text-rose-400 shrink-0 mt-0.5" />
            <div className="flex flex-col">
              <span className="font-semibold text-xs text-rose-300">
                Penalty Warning: Midnight Approaching
              </span>
              <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                Under 3 hours remaining. Incomplete daily quests will incur the <strong className="text-rose-400">Penalty Zone</strong> trial with HP and Gold penalties!
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
