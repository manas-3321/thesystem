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
      <div className="relative w-full max-w-sm bg-[#081736]/95 border border-sky-400/50 shadow-[0_0_55px_rgba(14,165,233,0.48)] rounded-2xl p-6 overflow-hidden">
        {/* Bright Blue Orb Ambient */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-52 h-24 bg-sky-500/35 blur-2xl pointer-events-none" />

        {/* System Header Tag */}
        <div className="flex items-center justify-center gap-2 mb-3">
          <Sparkles size={14} className="text-sky-400" />
          <span className="text-xs font-semibold tracking-wider text-sky-300 uppercase">
            System Notification
          </span>
        </div>

        {/* Large "LEVEL UP!" Title */}
        <div className="text-center my-2">
          <h2 className="font-bold text-3xl text-white tracking-tight text-glow-blue">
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

          <div className="flex items-center text-sky-400">
            <ArrowRight size={18} />
          </div>

          <div className="flex flex-col items-center">
            <span className="text-[10px] text-sky-300">NEW LEVEL</span>
            <span className="font-bold text-2xl text-sky-300 text-glow-blue">
              Lv. {newLevel}
            </span>
          </div>
        </div>

        {/* Rewards Breakdown */}
        <div className="space-y-2 mb-6">
          <div className="flex items-center justify-between p-2.5 bg-sky-500/20 border border-sky-400/35 rounded-xl">
            <div className="flex items-center gap-2">
              <Zap size={16} className="text-sky-300" />
              <span className="text-xs text-slate-200">Stat Points</span>
            </div>
            <span className="font-semibold text-sm text-sky-300">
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
        <GlowButton fullWidth variant="blue" size="lg" onClick={handleClose}>
          Confirm
        </GlowButton>
      </div>
    </div>
  );
};
