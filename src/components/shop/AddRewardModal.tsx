import React, { useState } from 'react';
import type { ShopItem } from '../../types/system';
import { GlowButton } from '../common/GlowButton';
import { X } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface AddRewardModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAdd: (reward: Omit<ShopItem, 'id' | 'purchasedCount'>) => void;
}

const EMOJI_OPTIONS = ['🎮', '🍕', '🍿', '☕', '🎁', '🎸', '✈️', '🍣', '🍦', '📚', '🏖️', '🎧'];

export const AddRewardModal: React.FC<AddRewardModalProps> = ({
  isOpen,
  onClose,
  onAdd,
}) => {
  const haptics = useHaptics();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [cost, setCost] = useState<number>(100);
  const [icon, setIcon] = useState('🎮');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || cost <= 0) return;

    haptics.medium();
    onAdd({
      title: title.trim(),
      description: description.trim(),
      cost,
      icon,
      category: 'Reward',
    });

    setTitle('');
    setDescription('');
    setCost(100);
    setIcon('🎮');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-xl animate-fadeIn">
      <div className="relative w-full max-w-md bg-[#081736]/95 border border-sky-400/40 shadow-[0_0_45px_rgba(14,165,233,0.35)] rounded-2xl p-5">
        <div className="flex items-center justify-between mb-4 pb-2 border-b border-white/[0.06]">
          <h2 className="font-semibold text-sm text-white tracking-tight">
            Inscribe Custom Reward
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

        <form onSubmit={handleSubmit} className="space-y-3.5 text-xs">
          {/* Icon Selector */}
          <div>
            <label className="text-[11px] text-slate-300 block mb-1.5">
              Reward Icon
            </label>
            <div className="flex flex-wrap gap-2">
              {EMOJI_OPTIONS.map((e) => (
                <button
                  key={e}
                  type="button"
                  onClick={() => setIcon(e)}
                  className={`w-9 h-9 text-lg rounded-xl flex items-center justify-center border transition-all ${
                    icon === e
                      ? 'border-amber-400 bg-amber-500/20 shadow-[0_0_12px_rgba(251,191,36,0.3)] scale-105'
                      : 'border-white/[0.06] bg-white/[0.02] hover:border-white/20'
                  }`}
                >
                  {e}
                </button>
              ))}
            </div>
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Reward Name *
            </label>
            <input
              type="text"
              required
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. 1 Hour Gaming, Movie Night, Pizza"
              className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-400 block mb-1">
              Description / Rules
            </label>
            <input
              type="text"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="e.g. Play favorite game completely guilt-free"
              className="w-full bg-black/40 border border-white/10 focus:border-sky-400 rounded-xl px-3 py-2 text-white text-xs outline-none"
            />
          </div>

          <div>
            <label className="text-[11px] text-slate-300 block mb-1">
              Gold Cost (🪙) *
            </label>
            <input
              type="number"
              min="1"
              required
              value={cost}
              onChange={(e) => setCost(Math.max(1, parseInt(e.target.value) || 1))}
              className="w-full bg-black/40 border border-white/10 focus:border-amber-400 rounded-xl px-3 py-2 text-amber-300 font-mono text-xs outline-none"
            />
          </div>

          <div className="pt-3 flex gap-2">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 py-2.5 text-xs text-slate-400 hover:text-white border border-white/10 rounded-xl"
            >
              Cancel
            </button>
            <GlowButton type="submit" variant="blue" size="md" className="flex-1">
              Add to Vault
            </GlowButton>
          </div>
        </form>
      </div>
    </div>
  );
};
