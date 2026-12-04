import React, { useState } from 'react';
import type { SkillNode } from '../../types/system';
import { HudCard } from '../common/HudCard';
import { Lock, Check, Zap, Plus } from 'lucide-react';
import { useHaptics } from '../../hooks/useHaptics';

interface SkillTreeCanvasProps {
  nodes: SkillNode[];
  onSelectNode: (node: SkillNode) => void;
  onAddSkill: () => void;
}

export const SkillTreeCanvas: React.FC<SkillTreeCanvasProps> = ({
  nodes,
  onSelectNode,
  onAddSkill,
}) => {
  const haptics = useHaptics();
  const [selectedCategory, setSelectedCategory] = useState<'All' | 'Physical' | 'Technical' | 'Mental'>('All');

  const categories = ['All', 'Physical', 'Technical', 'Mental'] as const;

  const filteredNodes = selectedCategory === 'All'
    ? nodes
    : nodes.filter((n) => n.category === selectedCategory);

  // Group nodes by category
  const categoriesPresent = selectedCategory === 'All'
    ? ['Physical', 'Technical', 'Mental']
    : [selectedCategory];

  return (
    <div className="flex flex-col gap-3 w-full">
      {/* Category Tabs & Add Button */}
      <div className="flex items-center justify-between px-1">
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.06]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1 text-xs rounded-lg transition-all ${
                selectedCategory === cat
                  ? 'bg-violet-600/35 text-violet-200 font-medium shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <button
          onClick={onAddSkill}
          className="flex items-center gap-1 px-3 py-1 bg-violet-600/20 hover:bg-violet-600/30 border border-violet-500/30 text-violet-200 text-xs rounded-full transition-colors"
        >
          <Plus size={13} />
          <span>New Skill</span>
        </button>
      </div>

      {/* Tracks Container */}
      <div className="space-y-4">
        {categoriesPresent.map((category) => {
          const catNodes = filteredNodes.filter((n) => n.category === category);
          if (catNodes.length === 0) return null;

          return (
            <HudCard key={category} variant="violet" className="p-4">
              <div className="flex items-center justify-between mb-3 border-b border-white/[0.06] pb-2">
                <span className="text-xs font-semibold text-violet-300 uppercase tracking-wide">
                  {category} Mastery Track
                </span>
                <span className="text-[10px] text-slate-400 font-mono">
                  {catNodes.filter((n) => n.loggedHours >= n.requiredHours).length}/{catNodes.length} Mastered
                </span>
              </div>

              {/* Node Sequence List with connecting stems */}
              <div className="relative flex flex-col gap-3">
                {catNodes.map((node, idx) => {
                  const isMastered = node.loggedHours >= node.requiredHours;
                  const percent = Math.min(100, Math.round((node.loggedHours / node.requiredHours) * 100));
                  const isLocked = !node.unlocked;

                  return (
                    <div key={node.id} className="relative flex items-center">
                      {/* Stem connector to next node */}
                      {idx < catNodes.length - 1 && (
                        <div
                          className={`absolute left-5 top-10 w-0.5 h-7 -z-10 transition-colors ${
                            isMastered
                              ? 'bg-emerald-500/60 shadow-[0_0_8px_rgba(52,211,153,0.5)]'
                              : node.unlocked
                              ? 'bg-violet-500/30'
                              : 'bg-white/[0.06]'
                          }`}
                        />
                      )}

                      {/* Interactive Node Card */}
                      <button
                        type="button"
                        onClick={() => {
                          haptics.light();
                          onSelectNode(node);
                        }}
                        className={`w-full p-2.5 px-3 rounded-xl border flex items-center justify-between gap-3 transition-all text-left ${
                          isMastered
                            ? 'bg-emerald-950/20 border-emerald-500/30 hover:border-emerald-400'
                            : node.unlocked
                            ? 'bg-white/[0.03] border-white/10 hover:border-violet-400/40 shadow-sm'
                            : 'bg-black/30 border-white/[0.04] opacity-50 cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          {/* Circular Progress Node */}
                          <div className="relative w-10 h-10 shrink-0 flex items-center justify-center">
                            <svg className="w-10 h-10 -rotate-90" viewBox="0 0 36 36">
                              <circle
                                cx="18"
                                cy="18"
                                r="15"
                                fill="transparent"
                                stroke="rgba(255,255,255,0.06)"
                                strokeWidth="2.5"
                              />
                              <circle
                                cx="18"
                                cy="18"
                                r="15"
                                fill="transparent"
                                stroke={isMastered ? '#34D399' : '#8B5CF6'}
                                strokeWidth="2.5"
                                strokeDasharray="94.2"
                                strokeDashoffset={94.2 - (94.2 * percent) / 100}
                                strokeLinecap="round"
                                className="transition-all duration-500"
                              />
                            </svg>
                            <div className="absolute inset-0 flex items-center justify-center text-xs">
                              {isMastered ? (
                                <Check size={14} className="text-emerald-400" />
                              ) : isLocked ? (
                                <Lock size={13} className="text-slate-500" />
                              ) : (
                                <Zap size={13} className="text-violet-300" />
                              )}
                            </div>
                          </div>

                          {/* Info */}
                          <div className="flex flex-col">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-xs text-white">
                                {node.name}
                              </span>
                              <span className="text-[10px] text-slate-400">
                                (T{node.tier})
                              </span>
                            </div>
                            <span className="text-[11px] text-slate-400 font-mono mt-0.5">
                              {node.loggedHours.toFixed(1)} / {node.requiredHours} hrs ({percent}%)
                            </span>
                          </div>
                        </div>

                        {/* Attribute Reward Pill */}
                        {node.bonusStat && (
                          <span
                            className={`text-[10px] font-mono font-medium px-2 py-0.5 rounded-full border shrink-0 ${
                              isMastered
                                ? 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
                                : 'bg-violet-500/10 border-violet-500/20 text-violet-300'
                            }`}
                          >
                            +{node.bonusStat.value} {node.bonusStat.stat}
                          </span>
                        )}
                      </button>
                    </div>
                  );
                })}
              </div>
            </HudCard>
          );
        })}
      </div>
    </div>
  );
};
