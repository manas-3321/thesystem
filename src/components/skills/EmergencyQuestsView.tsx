import React, { useState, useEffect } from 'react';
import type { Quest } from '../../types/system';
import { HudCard } from '../common/HudCard';
import { GlowButton } from '../common/GlowButton';
import { AlertTriangle, Clock, Skull, Plus, Check, Trash2 } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface EmergencyQuestsViewProps {
  quests: Quest[];
  onIncrement: (questId: string, amount?: number) => void;
  onAddQuest: (questData: Omit<Quest, 'id' | 'createdAt' | 'completed' | 'currentCount'>) => void;
  onDeleteQuest: (questId: string) => void;
}

export const EmergencyQuestsView: React.FC<EmergencyQuestsViewProps> = ({
  quests,
  onIncrement,
  onAddQuest,
  onDeleteQuest,
}) => {
  const haptics = useHaptics();
  const [showAddModal, setShowAddModal] = useState(false);
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isBoss, setIsBoss] = useState(false);
  const [targetCount, setTargetCount] = useState<number>(20);
  const [unit, setUnit] = useState('hours');
  const [step, setStep] = useState<number>(1);
  const [xpReward, setXpReward] = useState<number>(500);
  const [goldReward, setGoldReward] = useState<number>(500);
  const [penaltyHp, setPenaltyHp] = useState<number>(60);
  const [penaltyGold, setPenaltyGold] = useState<number>(100);

  // Live countdown helper
  const [now, setNow] = useState(Date.now());
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now()), 1000);
    return () => clearInterval(timer);
  }, []);

  const formatDeadlineRemaining = (deadline?: string) => {
    if (!deadline) return 'No Deadline';
    const diff = new Date(deadline).getTime() - now;
    if (diff <= 0) return 'EXPIRED';

    const hours = Math.floor(diff / (1000 * 3600));
    const mins = Math.floor((diff % (1000 * 3600)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    return `${hours}h ${mins}m ${secs}s remaining`;
  };

  const handleCreate = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    haptics.medium();
    onAddQuest({
      title: title.trim(),
      description: description.trim(),
      type: isBoss ? 'boss' : 'urgent',
      statReward: isBoss ? 'STR' : 'INT',
      targetCount,
      unit,
      step,
      xpReward,
      goldReward,
      penaltyHp,
      penaltyGold,
      deadline: new Date(Date.now() + 48 * 3600 * 1000).toISOString(),
    });

    setTitle('');
    setDescription('');
    setShowAddModal(false);
  };

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="flex items-center justify-between px-1">
        <div>
          <h2 className="font-semibold text-sm text-white flex items-center gap-1.5">
            <AlertTriangle size={15} className="text-rose-400" />
            Urgent Milestones & Boss Trials
          </h2>
          <p className="text-[11px] text-slate-400">
            High stakes, severe penalty on failure, massive rewards on completion
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-1 px-3 py-1 bg-rose-500/15 hover:bg-rose-500/25 border border-rose-500/30 text-rose-300 text-xs rounded-full transition-colors"
        >
          <Plus size={13} />
          <span>New Trial</span>
        </button>
      </div>

      <div className="space-y-3">
        {quests.map((quest) => {
          const isCompleted = quest.completed || quest.currentCount >= quest.targetCount;
          const percent = Math.min(100, Math.round((quest.currentCount / quest.targetCount) * 100));
          const isBossQuest = quest.type === 'boss';

          return (
            <HudCard
              key={quest.id}
              variant="rose"
              className={`p-4 border-rose-500/35 transition-all shadow-[0_8px_32px_rgba(244,63,94,0.12)] ${
                isCompleted ? 'border-emerald-500/30 bg-[#0E1F18]/40' : ''
              }`}
            >
              <div className="flex items-start justify-between gap-2 mb-2">
                <div className="flex items-center gap-2">
                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border uppercase ${
                      isBossQuest
                        ? 'bg-rose-500/25 border-rose-500/50 text-rose-200 animate-pulse'
                        : 'bg-amber-500/20 border-amber-500/40 text-amber-200'
                    }`}
                  >
                    {isBossQuest ? 'Boss Raid' : 'Urgent Quest'}
                  </span>
                  <span className="text-[11px] text-slate-400 font-mono flex items-center gap-1">
                    <Clock size={11} />
                    {formatDeadlineRemaining(quest.deadline)}
                  </span>
                </div>

                <button
                  onClick={() => onDeleteQuest(quest.id)}
                  className="text-slate-500 hover:text-rose-400 p-1"
                >
                  <Trash2 size={13} />
                </button>
              </div>

              <h3 className="font-semibold text-sm text-white tracking-tight">
                {quest.title}
              </h3>
              {quest.description && (
                <p className="text-xs text-slate-300 mt-0.5 leading-relaxed">
                  {quest.description}
                </p>
              )}

              {/* Stakes & Rewards Pill */}
              <div className="grid grid-cols-2 gap-2 my-2.5 p-2 px-2.5 bg-black/40 border border-white/[0.06] rounded-xl text-[11px]">
                <div className="flex items-center gap-1 text-slate-300">
                  <span className="text-emerald-400 font-medium">Reward:</span>
                  <strong className="text-violet-300 font-mono">+{quest.xpReward} XP</strong>
                  <strong className="text-amber-300 font-mono">+{quest.goldReward} G</strong>
                </div>
                <div className="flex items-center gap-1 text-slate-300 justify-end">
                  <span className="text-rose-400 font-medium">Penalty:</span>
                  <strong className="text-rose-400 font-mono">-{quest.penaltyHp || 50} HP</strong>
                  <strong className="text-amber-400 font-mono">-{quest.penaltyGold || 100} G</strong>
                </div>
              </div>

              {/* Multi-step Boss / Urgent Progress Track */}
              <div className="space-y-1 mb-3">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-[11px] text-slate-400">
                    {isBossQuest ? 'Boss Subjugation Progress' : 'Completion Track'}
                  </span>
                  <span className="font-mono text-xs tabular-nums text-slate-200">
                    <strong className={isCompleted ? 'text-emerald-400' : 'text-rose-400'}>
                      {quest.currentCount}
                    </strong>{' '}
                    / {quest.targetCount} {quest.unit} ({percent}%)
                  </span>
                </div>

                <div className="h-2 w-full bg-black/40 rounded-full border border-white/[0.06] overflow-hidden p-[1px]">
                  <div
                    className={`h-full rounded-full transition-all duration-300 ${
                      isCompleted
                        ? 'bg-gradient-to-r from-emerald-600 to-emerald-400 shadow-[0_0_10px_rgba(52,211,153,0.5)]'
                        : isBossQuest
                        ? 'bg-gradient-to-r from-rose-600 via-purple-600 to-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.4)]'
                        : 'bg-gradient-to-r from-amber-600 to-rose-400 shadow-[0_0_10px_rgba(244,63,94,0.4)]'
                    }`}
                    style={{ width: `${percent}%` }}
                  />
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-2">
                {isCompleted ? (
                  <div className="w-full py-2 px-3 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center gap-1.5 text-emerald-300 font-medium text-xs">
                    <Check size={14} strokeWidth={2.5} /> Subjugation Complete • Trial Conquered
                  </div>
                ) : (
                  <>
                    <button
                      type="button"
                      onClick={() => onIncrement(quest.id, 1)}
                      className="px-3 py-2 min-h-[40px] bg-white/[0.03] border border-white/10 hover:border-rose-400/40 text-slate-200 font-mono text-xs rounded-xl font-medium active:scale-95"
                    >
                      +1
                    </button>

                    <button
                      type="button"
                      onClick={() => onIncrement(quest.id, quest.step)}
                      className="flex-1 py-2 px-4 min-h-[40px] bg-rose-500/20 border border-rose-500/40 hover:bg-rose-500/30 active:bg-rose-500/40 text-rose-200 font-medium text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-[0_0_15px_rgba(244,63,94,0.2)] active:scale-[0.98] transition-all"
                    >
                      <Plus size={15} strokeWidth={2.5} />
                      <span>+{quest.step} {quest.unit}</span>
                    </button>
                  </>
                )}
              </div>
            </HudCard>
          );
        })}

        {quests.length === 0 && (
          <HudCard variant="default" className="p-8 text-center">
            <Skull size={28} className="mx-auto text-slate-500 mb-2" />
            <p className="text-slate-400 text-sm">No emergency or boss trials active.</p>
            <GlowButton variant="rose" size="sm" onClick={() => setShowAddModal(true)} className="mt-3">
              Inscribe New Trial
            </GlowButton>
          </HudCard>
        )}
      </div>

      {/* Add Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl">
          <div className="relative w-full max-w-md bg-[#140D26]/95 border border-rose-500/30 shadow-[0_0_40px_rgba(244,63,94,0.3)] rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.06]">
              <h2 className="font-semibold text-sm text-white">
                Inscribe Emergency / Boss Trial
              </h2>
              <button onClick={() => setShowAddModal(false)} className="text-slate-400 hover:text-white p-1">
                <Trash2 size={15} />
              </button>
            </div>

            <form onSubmit={handleCreate} className="space-y-3 text-xs">
              <div>
                <label className="text-[11px] text-slate-300 block mb-1">Trial Name *</label>
                <input
                  type="text"
                  required
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="e.g. Finish Term Paper, Complete 500 Pushups"
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white text-xs outline-none"
                />
              </div>

              <div>
                <label className="text-[11px] text-slate-300 block mb-1">Trial Variant</label>
                <div className="grid grid-cols-2 gap-2">
                  <button
                    type="button"
                    onClick={() => setIsBoss(false)}
                    className={`py-2 rounded-xl border text-center transition-all ${
                      !isBoss
                        ? 'bg-amber-500/20 border-amber-500/40 text-amber-200 font-semibold'
                        : 'bg-white/[0.03] border-white/10 text-slate-400'
                    }`}
                  >
                    Urgent Quest
                  </button>
                  <button
                    type="button"
                    onClick={() => setIsBoss(true)}
                    className={`py-2 rounded-xl border text-center transition-all ${
                      isBoss
                        ? 'bg-rose-500/20 border-rose-500/40 text-rose-200 font-semibold shadow-sm'
                        : 'bg-white/[0.03] border-white/10 text-slate-400'
                    }`}
                  >
                    Boss Raid
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Target Total *</label>
                  <input
                    type="number"
                    min="1"
                    required
                    value={targetCount}
                    onChange={(e) => setTargetCount(Math.max(1, parseInt(e.target.value) || 1))}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Unit *</label>
                  <input
                    type="text"
                    required
                    value={unit}
                    onChange={(e) => setUnit(e.target.value)}
                    placeholder="hours, reps, pages"
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white text-xs outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[11px] text-slate-300 block mb-1">Step Increment *</label>
                <input
                  type="number"
                  min="1"
                  required
                  value={step}
                  onChange={(e) => setStep(Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-white font-mono text-xs outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">XP Reward</label>
                  <input
                    type="number"
                    value={xpReward}
                    onChange={(e) => setXpReward(parseInt(e.target.value) || 0)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-violet-300 font-mono text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Gold Reward</label>
                  <input
                    type="number"
                    value={goldReward}
                    onChange={(e) => setGoldReward(parseInt(e.target.value) || 0)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-amber-300 font-mono text-xs outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2">
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">HP Failure Loss</label>
                  <input
                    type="number"
                    value={penaltyHp}
                    onChange={(e) => setPenaltyHp(parseInt(e.target.value) || 0)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-rose-400 font-mono text-xs outline-none"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-slate-300 block mb-1">Gold Seizure</label>
                  <input
                    type="number"
                    value={penaltyGold}
                    onChange={(e) => setPenaltyGold(parseInt(e.target.value) || 0)}
                    className="w-full bg-black/40 border border-white/10 rounded-xl px-3 py-2 text-amber-400 font-mono text-xs outline-none"
                  />
                </div>
              </div>

              <div className="pt-3 flex gap-2">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="flex-1 py-2.5 text-xs text-slate-400 hover:text-white border border-white/10 rounded-xl"
                >
                  Cancel
                </button>
                <GlowButton type="submit" variant="rose" size="md" className="flex-1">
                  Inscribe Trial
                </GlowButton>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
