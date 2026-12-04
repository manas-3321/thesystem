import React from 'react';
import type { SkillNode } from '../../types/system';
import { GlowButton } from '../common/GlowButton';
import { X, Check, Lock, Sparkles, Clock } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface SkillNodeModalProps {
  node: SkillNode | null;
  onClose: () => void;
  onLogHours: (nodeId: string, hours: number) => void;
}

export const SkillNodeModal: React.FC<SkillNodeModalProps> = ({
  node,
  onClose,
  onLogHours,
}) => {
  const haptics = useHaptics();

  if (!node) return null;

  const isMastered = node.loggedHours >= node.requiredHours;
  const percent = Math.min(100, Math.round((node.loggedHours / node.requiredHours) * 100));

  const handleAddHours = (h: number) => {
    haptics.medium();
    onLogHours(node.id, h);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-sm bg-[#081736]/95 border border-sky-400/45 shadow-[0_0_45px_rgba(14,165,233,0.4)] rounded-2xl p-5">
        {/* Header */}
        <div className="flex items-center justify-between mb-3.5 pb-2 border-b border-white/[0.06]">
          <div className="flex items-center gap-2">
            <span className="text-[10px] font-medium px-2 py-0.5 rounded-full bg-sky-500/20 text-sky-300 border border-sky-400/35">
              Tier {node.tier} • {node.category}
            </span>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/[0.05]"
          >
            <X size={17} />
          </button>
        </div>

        {/* Title & Status */}
        <div className="mb-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-base text-white tracking-tight">
              {node.name}
            </h3>
            {isMastered && (
              <span className="text-[10px] text-emerald-300 font-medium px-1.5 py-0.2 rounded bg-emerald-500/20 border border-emerald-500/30 flex items-center gap-1">
                <Check size={11} /> Mastered
              </span>
            )}
            {!node.unlocked && (
              <span className="text-[10px] text-slate-400 font-medium px-1.5 py-0.2 rounded bg-black/40 border border-white/10 flex items-center gap-1">
                <Lock size={11} /> Locked
              </span>
            )}
          </div>
          <p className="text-xs text-slate-300 mt-1 leading-relaxed">
            {node.description}
          </p>
        </div>

        {/* Bonus Stat Reward */}
        {node.bonusStat && (
          <div className="p-2.5 px-3 rounded-xl bg-sky-500/15 border border-sky-400/30 mb-4 flex items-center justify-between text-xs">
            <div className="flex items-center gap-2">
              <Sparkles size={14} className="text-sky-300" />
              <span className="text-slate-300">Mastery Attribute Bonus:</span>
            </div>
            <strong className="text-sky-300 font-mono">
              +{node.bonusStat.value} {node.bonusStat.stat}
            </strong>
          </div>
        )}

        {/* Progress Track */}
        <div className="space-y-1.5 mb-5">
          <div className="flex justify-between items-center text-xs">
            <span className="text-slate-400 flex items-center gap-1">
              <Clock size={12} /> Practice Hours:
            </span>
            <span className="font-mono text-xs tabular-nums text-slate-200">
              <strong className={isMastered ? 'text-emerald-400' : 'text-sky-300'}>
                {node.loggedHours.toFixed(1)}
              </strong>{' '}
              / {node.requiredHours} hrs ({percent}%)
            </span>
          </div>

          <div className="h-2 w-full bg-black/40 rounded-full border border-white/[0.06] overflow-hidden p-[1px]">
            <div
              className={`h-full rounded-full transition-all duration-300 ${
                isMastered
                  ? 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]'
                  : 'bg-gradient-to-r from-blue-600 via-sky-500 to-cyan-300 shadow-[0_0_12px_rgba(56,189,248,0.6)]'
              }`}
              style={{ width: `${percent}%` }}
            />
          </div>
        </div>

        {/* Log Hours Action Buttons */}
        {node.unlocked ? (
          <div>
            <span className="text-[11px] text-slate-400 mb-2 block font-medium">
              Log Real-Life Practice:
            </span>
            <div className="grid grid-cols-3 gap-2">
              <GlowButton variant="ghost" size="sm" onClick={() => handleAddHours(0.5)}>
                +30m
              </GlowButton>
              <GlowButton variant="blue" size="sm" onClick={() => handleAddHours(1)}>
                +1.0 hr
              </GlowButton>
              <GlowButton variant="blue" size="sm" onClick={() => handleAddHours(2)}>
                +2.0 hrs
              </GlowButton>
            </div>
          </div>
        ) : (
          <div className="p-3 bg-black/30 border border-white/[0.06] rounded-xl text-center">
            <p className="text-xs text-slate-400">
              Prerequisite node not yet mastered. Complete the preceding skill to unlock this node.
            </p>
          </div>
        )}
      </div>
    </div>
  );
};
