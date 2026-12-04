import React from 'react';
import { GlowButton } from '../common/GlowButton';
import { Sparkles, ArrowRight, Zap } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface LevelUpModalProps {
  isOpen: boolean;
  oldLevel: number;
  newLevel: number;
  pointsGranted: number;
  newRank: string;
  rankChanged: boolean;
  onConfirm: () => void;
}

export const LevelUpModal: React.FC<LevelUpModalProps> = ({
  isOpen,
  oldLevel,
  newLevel,
  pointsGranted,
  newRank,
  rankChanged,
  onConfirm,
}) => {
  const haptics = useHaptics();

  if (!isOpen) return null;

  const handleClose = () => {
    haptics.medium();
    onConfirm();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl animate-fadeIn">
      {/* Outer Glow & Holographic Card */}
      <div className="relative w-full max-w-sm bg-[#150D29]/90 border border-violet-500/40 shadow-[0_0_50px_rgba(139,92,246,0.4)] rounded-2xl p-6 overflow-hidden">
        {/* Soft Violet Orb Ambient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-48 h-20 bg-violet-600/30 blur-2xl pointer-events-none" />

        {/* System Header Tag */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles size={14} className="text-violet-400" />
          <span className="text-xs font-semibold tracking-wider text-violet-300 uppercase">
            System Notification
          </span>
        </div>

        {/* Large "LEVEL UP!" Title */}
        <div className="text-center my-2">
          <h2 className="font-bold text-3xl text-white tracking-tight text-glow-violet">
            Level Up!
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            Your human limitations continue to recede.
          </p>
        </div>

        {/* Level Transition Pill */}
        <div className="my-5 flex items-center justify-center gap-5 py-3 px-4 bg-white/[0.04] border border-white/[0.08] rounded-xl">
          <div className="flex flex-col items-center">
            <span className="text-[10px] text-slate-400">PREVIOUS</span>
            <span className="font-semibold text-lg text-slate-300">Lv. {oldLevel}</span>
          </div>

          <div className="flex items-center text-violet-400">
            <ArrowRight size={18} />
          </div>

          <div className="flex flex-col items-center">
            <span className="text-[10px] text-violet-300">NEW LEVEL</span>
            <span className="font-bold text-2xl text-violet-300 text-glow-violet">
              Lv. {newLevel}
            </span>
          </div>
        </div>

        {/* Rewards Breakdown */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between p-2.5 bg-violet-600/20 border border-violet-500/30 rounded-xl">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-violet-300" />
              <span className="text-xs text-slate-200">Stat Points</span>
            </div>
            <span className="font-semibold text-sm text-violet-300">
              +{pointsGranted} Points
            </span>
          </div>

          {rankChanged && (
            <div className="flex items-center justify-between p-2.5 bg-amber-500/15 border border-amber-500/30 rounded-xl">
              <div className="flex items-center gap-2">
                <Sparkles size={16} className="text-amber-300" />
                <span className="text-xs text-amber-200">Rank Ascension</span>
              </div>
              <span className="font-bold text-sm text-amber-300 text-glow-amber">
                {newRank}-Rank
              </span>
            </div>
          )}

          <div className="flex items-center justify-between p-1.5 text-[11px] text-slate-400">
            <span>Vitals Recovery</span>
            <span className="text-emerald-400 font-medium">HP & MP 100% Restored</span>
          </div>
        </div>

        {/* Confirm Action */}
        <GlowButton fullWidth variant="violet" size="lg" onClick={handleClose}>
          Confirm
        </GlowButton>
      </div>
    </div>
  );
};
