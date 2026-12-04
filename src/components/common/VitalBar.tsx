import React from 'react';

interface VitalBarProps {
  label: string;
  current: number;
  max: number;
  color?: 'emerald' | 'sky' | 'violet' | 'rose' | 'amber' | 'cyan' | 'green' | 'blue' | 'purple' | 'gold';
  icon?: React.ReactNode;
  showPercentage?: boolean;
  sublabel?: string;
  className?: string;
}

export const VitalBar: React.FC<VitalBarProps> = ({
  label,
  current,
  max,
  color = 'violet',
  icon,
  showPercentage = true,
  sublabel,
  className = '',
}) => {
  const percentage = Math.min(100, Math.max(0, Math.round((current / (max || 1)) * 100)));

  // Normalize legacy colors to violet ambience palette
  const normalizedColor = {
    green: 'emerald',
    blue: 'sky',
    purple: 'violet',
    cyan: 'violet',
    gold: 'amber',
    crimson: 'rose',
    emerald: 'emerald',
    sky: 'sky',
    violet: 'violet',
    rose: 'rose',
    amber: 'amber',
  }[color] || 'violet';

  const barStyles = {
    emerald: 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_12px_rgba(52,211,153,0.5)]',
    sky: 'bg-gradient-to-r from-blue-600 to-sky-400 shadow-[0_0_12px_rgba(96,165,250,0.5)]',
    violet: 'bg-gradient-to-r from-violet-600 to-purple-400 shadow-[0_0_12px_rgba(167,139,250,0.5)]',
    rose: 'bg-gradient-to-r from-rose-600 to-rose-400 shadow-[0_0_12px_rgba(244,63,94,0.5)]',
    amber: 'bg-gradient-to-r from-amber-600 to-amber-400 shadow-[0_0_12px_rgba(251,191,36,0.5)]',
  }[normalizedColor];

  const textColor = {
    emerald: 'text-emerald-400',
    sky: 'text-sky-400',
    violet: 'text-violet-300',
    rose: 'text-rose-400',
    amber: 'text-amber-400',
  }[normalizedColor];

  return (
    <div className={`flex flex-col gap-1.5 w-full ${className}`}>
      <div className="flex justify-between items-center text-xs">
        <div className="flex items-center gap-1.5 font-medium">
          {icon}
          <span className={textColor}>{label}</span>
          {sublabel && <span className="text-[11px] text-slate-400 font-normal">({sublabel})</span>}
        </div>
        <div className="flex items-center gap-2 font-mono tabular-nums text-[11px] text-slate-300">
          <span>
            {current.toLocaleString()} / {max.toLocaleString()}
          </span>
          {showPercentage && (
            <span className={`text-[10px] px-1.5 py-0.5 rounded-full bg-white/[0.05] border border-white/10 ${textColor}`}>
              {percentage}%
            </span>
          )}
        </div>
      </div>

      {/* Progress Track */}
      <div className="relative h-2 w-full bg-black/40 rounded-full border border-white/[0.08] overflow-hidden p-[1px]">
        <div
          className={`h-full rounded-full transition-all duration-500 ease-out ${barStyles}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
