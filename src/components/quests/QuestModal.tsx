import React, { useState, useEffect } from 'react';
import type { Quest, StatType } from '../../types/system';
import { GAME_RULES } from '../../config/gameRules';
import { GlowButton } from '../common/GlowButton';
import { X, Lock } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface QuestModalProps {
  isOpen: boolean;
  questToEdit: Quest | null;
  onClose: () => void;
  onSave: (questData: {
    title: string;
    description?: string;
    statReward: StatType;
    targetCount: number;
    unit: string;
    step: number;
    type: 'daily';
  }) => void;
}

const PRESETS = [
  { title: '100 Push-ups', stat: 'STR' as StatType, target: 100, unit: 'reps', step: 10 },
  { title: '100 Squats', stat: 'STR' as StatType, target: 100, unit: 'reps', step: 10 },
  { title: '5km Morning Run', stat: 'AGI' as StatType, target: 5, unit: 'km', step: 1 },
  { title: '90m Deep Coding', stat: 'INT' as StatType, target: 90, unit: 'mins', step: 15 },
  { title: 'Read 25 Pages', stat: 'INT' as StatType, target: 25, unit: 'pages', step: 5 },
  { title: '20m Meditation', stat: 'PER' as StatType, target: 20, unit: 'mins', step: 5 },
  { title: '8 Hours Sleep', stat: 'VIT' as StatType, target: 8, unit: 'hours', step: 1 },
];

export const QuestModal: React.FC<QuestModalProps> = ({
  isOpen,
  questToEdit,
  onClose,
  onSave,
}) => {
  const haptics = useHaptics();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [statReward, setStatReward] = useState<StatType>('STR');
  const [targetCount, setTargetCount] = useState<number>(100);
  const [unit, setUnit] = useState('reps');
  const [step, setStep] = useState<number>(10);

  useEffect(() => {
    if (questToEdit) {
      setTitle(questToEdit.title);
      setDescription(questToEdit.description || '');
      setStatReward(questToEdit.statReward);
      setTargetCount(questToEdit.targetCount);
      setUnit(questToEdit.unit);
      setStep(questToEdit.step);
    } else {
      setTitle('');
      setDescription('');
      setStatReward('STR');
      setTargetCount(100);
      setUnit('reps');
      setStep(10);
    }
  }, [questToEdit, isOpen]);

  if (!isOpen) return null;

  const handleApplyPreset = (p: typeof PRESETS[0]) => {
    haptics.light();
    setTitle(p.title);
    setStatReward(p.stat);
    setTargetCount(p.target);
    setUnit(p.unit);
    setStep(p.step);
  };

  // System automatically determines XP & Gold rewards (non-editable by player)
  const effortChanged =
    questToEdit &&
    (targetCount !== questToEdit.targetCount || step !== questToEdit.step);

  const systemRewards =
    questToEdit && !effortChanged
      ? { xpReward: questToEdit.xpReward, goldReward: questToEdit.goldReward }
      : GAME_RULES.calculateDailyQuestReward(targetCount, step);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || targetCount <= 0 || step <= 0) return;

    haptics.medium();
    onSave({
      title: title.trim(),
      description: description.trim(),
      statReward,
      targetCount,
      unit: unit.trim() || 'reps',
      step,
      type: 'daily',
    });
    onClose();
  };

  const statList: StatType[] = ['STR', 'VIT', 'AGI', 'INT', 'PER'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl overflow-y-auto animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#081736]/95 border border-sky-400/40 shadow-[0_0_45px_rgba(14,165,233,0.35)] rounded-2xl p-5 my-8">
        {/* Header */}
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.06]">
          <h2 className="font-semibold text-sm text-white tracking-tight">
            {questToEdit ? 'Modify Quest' : 'Inscribe New Quest'}
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/[0.05]"
            aria-label="Close Modal"
          >
            <X size={17} />
          </button>
        </div>

        {/* Quick Presets (Only on Add) */}
        {!questToEdit && (
          <div className="mb-4">
            <span className="text-[10px] text-slate-400 mb-1.5 block">
              QUICK TEMPLATES
            </span>
            <div className="flex flex-wrap gap-1.5">
              {PRESETS.map((p, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => handleApplyPreset(p)}
                  className="text-[11px] px-2.5 py-1 bg-white/[0.03] border border-white/[0.08] hover:border-sky-400/55 text-slate-300 rounded-lg transition-colors"
                >
                  {p.title}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-3 text-xs">
          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Quest Title *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 100 Push-ups, 60m Coding"
              className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-400 block mb-1">
              Description / Notes
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Build explosive physical endurance"
              className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Linked Attribute (Stat Growth) *
            </label>
            <div className="grid grid-cols-5 gap-1.5">
              {statList.map((statKey) => {
                const meta = GAME_RULES.STAT_META[statKey];
                const isSelected = statReward === statKey;
                return (
                  <button
                    key={statKey}
                    type="button"
                    onClick={() => setStatReward(statKey)}
                    className={`py-2 px-1 rounded-xl border text-center transition-all ${
                      isSelected
                        ? 'border-sky-400 bg-sky-500/30 text-white font-semibold shadow-[0_0_12px_rgba(56,189,248,0.4)]'
                        : 'border-white/[0.06] bg-white/[0.02] text-slate-400 hover:border-white/20'
                    }`}
                  >
                    <span className="block text-xs" style={{ color: isSelected ? '#38BDF8' : meta.color }}>
                      {statKey}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-slate-300 block mb-1">
                Target Goal *
              </label>
              <input
                type="number"
                min="1"
                required
                value={targetCount}
                onChange={(e) => setTargetCount(Math.max(1, parseInt(e.target.value) || 1))}
                className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white font-mono text-xs outline-none"
              />
            </div>
            <div>
              <label className="text-[11px] text-slate-300 block mb-1">
                Unit *
              </label>
              <input
                type="text"
                required
                value={unit}
                onChange={(e) => setUnit(e.target.value)}
                placeholder="reps, mins, km, pages"
                className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              One-Tap Step Increment (+) *
            </label>
            <input
              type="number"
              min="1"
              required
              value={step}
              onChange={(e) => setStep(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white font-mono text-xs outline-none"
            />
          </div>

          {/* Read-Only System Assigned Rewards */}
          <div className="p-3 rounded-xl bg-black/35 border border-sky-400/20 flex items-center justify-between">
            <div className="flex items-center gap-1.5 text-slate-300 text-[11px]">
              <Lock size={12} className="text-sky-400" />
              <span>System Reward</span>
            </div>
            <div className="flex items-center gap-2 font-mono text-xs">
              <span className="text-sky-300 font-medium bg-sky-500/15 px-2 py-0.5 rounded-md border border-sky-400/25">
                +{systemRewards.xpReward} XP
              </span>
              <span className="text-amber-300 font-medium bg-amber-500/10 px-2 py-0.5 rounded-md border border-amber-500/20">
                +{systemRewards.goldReward} G
              </span>
            </div>
          </div>

          <div className="pt-2 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs text-slate-400 hover:text-white border border-white/10 rounded-xl"
            >
              Cancel
            </button>
            <GlowButton type="submit" variant="blue" size="md" className="flex-1">
              {questToEdit ? 'Save Changes' : 'Create Quest'}
            </GlowButton>
          </div>
        </form>
      </div>
    </div>
  );
};
