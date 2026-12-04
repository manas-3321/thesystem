import React, { useState } from 'react';
import type { SkillNode, StatType } from '../../types/system';
import { GlowButton } from '../common/GlowButton';
import { X } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface AddSkillModalProps {
  isOpen: boolean;
  existingNodes: SkillNode[];
  onClose: () => void;
  onAdd: (node: Omit<SkillNode, 'id' | 'loggedHours' | 'unlocked'>) => void;
}

export const AddSkillModal: React.FC<AddSkillModalProps> = ({
  isOpen,
  existingNodes,
  onClose,
  onAdd,
}) => {
  const haptics = useHaptics();

  const [name, setName] = useState('');
  const [category, setCategory] = useState<'Physical' | 'Technical' | 'Mental' | 'Survival'>('Physical');
  const [description, setDescription] = useState('');
  const [requiredHours, setRequiredHours] = useState<number>(20);
  const [tier, setTier] = useState<number>(1);
  const [prerequisiteId, setPrerequisiteId] = useState<string>('');
  const [bonusStat, setBonusStat] = useState<StatType>('STR');
  const [bonusValue, setBonusValue] = useState<number>(3);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || requiredHours <= 0) return;

    haptics.medium();
    onAdd({
      name: name.trim(),
      category,
      description: description.trim() || `Mastery protocol for ${name.trim()}`,
      requiredHours,
      tier,
      prerequisites: prerequisiteId ? [prerequisiteId] : [],
      bonusStat: {
        stat: bonusStat,
        value: bonusValue,
      },
    });

    onClose();
  };

  const eligiblePrereqs = existingNodes.filter((n) => n.category === category);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl">
      <div className="relative w-full max-w-md bg-[#140D26]/95 border border-violet-500/30 shadow-[0_0_40px_rgba(139,92,246,0.3)] rounded-2xl p-5 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.06]">
          <h2 className="font-semibold text-sm text-white tracking-tight">
            Inscribe Real-World Skill
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-full hover:bg-white/[0.05]"
          >
            <X size={17} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Skill Name *
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Handstand, React Native, French A1"
              className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-400 block mb-1">
              Description / Technique Focus
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Form, breathing, balance requirements"
              className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-slate-300 block mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-2.5 py-2 text-white text-xs outline-none"
              >
                <option value="Physical">Physical</option>
                <option value="Technical">Technical</option>
                <option value="Mental">Mental</option>
                <option value="Survival">Survival</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-slate-300 block mb-1">
                Tier Level (1-4)
              </label>
              <input
                type="number"
                min="1"
                max="4"
                value={tier}
                onChange={(e) => setTier(parseInt(e.target.value) || 1)}
                className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-3 py-2 text-white font-mono text-xs outline-none"
              />
            </div>
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Hours Required to Master *
            </label>
            <input
              type="number"
              min="1"
              required
              value={requiredHours}
              onChange={(e) => setRequiredHours(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-3 py-2 text-white font-mono text-xs outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Prerequisite Parent Skill (Optional)
            </label>
            <select
              value={prerequisiteId}
              onChange={(e) => setPrerequisiteId(e.target.value)}
              className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-2.5 py-2 text-white text-xs outline-none"
            >
              <option value="">None (Unlock Immediately)</option>
              {eligiblePrereqs.map((p) => (
                <option key={p.id} value={p.id}>
                  {p.name} (T{p.tier})
                </option>
              ))}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <div>
              <label className="text-[11px] text-slate-300 block mb-1">
                Reward Attribute
              </label>
              <select
                value={bonusStat}
                onChange={(e) => setBonusStat(e.target.value as StatType)}
                className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-2.5 py-2 text-white text-xs outline-none"
              >
                <option value="STR">STR</option>
                <option value="VIT">VIT</option>
                <option value="AGI">AGI</option>
                <option value="INT">INT</option>
                <option value="PER">PER</option>
              </select>
            </div>

            <div>
              <label className="text-[11px] text-slate-300 block mb-1">
                Bonus Amount (+)
              </label>
              <input
                type="number"
                min="1"
                max="20"
                value={bonusValue}
                onChange={(e) => setBonusValue(parseInt(e.target.value) || 1)}
                className="w-full bg-black/40 border border-white/10 focus:border-violet-400 rounded-xl px-3 py-2 text-violet-300 font-mono text-xs outline-none"
              />
            </div>
          </div>

          <div className="pt-3 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs text-slate-400 hover:text-white border border-white/10 rounded-xl"
            >
              Cancel
            </button>
            <GlowButton type="submit" variant="violet" size="md" className="flex-1">
              Inscribe Skill
            </GlowButton>
          </div>
        </form>
      </div>
    </div>
  );
};
