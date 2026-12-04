import React, { useState } from 'react';
import type { SkillNode } from '../../types/system';
import { useSystemStore } from '../../store/useSystemStore';
import { SkillTreeCanvas } from './SkillTreeCanvas';
import { SkillNodeModal } from './SkillNodeModal';
import { AddSkillModal } from './AddSkillModal';
import { RuneMatrix } from './RuneMatrix';
import { EmergencyQuestsView } from './EmergencyQuestsView';

export const SkillsRootView: React.FC = () => {
  const {
    skillNodes,
    runes,
    emergencyQuests,
    player,
    logSkillHours,
    addCustomSkillNode,
    unlockRune,
    incrementEmergencyQuest,
    addEmergencyQuest,
    deleteEmergencyQuest,
  } = useSystemStore();

  const [activeSubTab, setActiveSubTab] = useState<'skills' | 'runes' | 'emergency'>('skills');
  const [selectedNode, setSelectedNode] = useState<SkillNode | null>(null);
  const [isAddSkillModalOpen, setIsAddSkillModalOpen] = useState(false);

  return (
    <div className="flex flex-col gap-3.5 pb-20 w-full max-w-lg mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="font-semibold text-lg text-white tracking-tight">
            Skill & Rune Matrix
          </h1>
          <p className="text-[11px] text-slate-400">
            Real-world mastery trees, passive runes, and emergency boss raids
          </p>
        </div>
      </div>

      {/* Segmented Sub-Tab Control */}
      <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08] px-1">
        <button
          onClick={() => setActiveSubTab('skills')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeSubTab === 'skills'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Skill Trees
        </button>
        <button
          onClick={() => setActiveSubTab('runes')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeSubTab === 'runes'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Runes ({runes.filter((r) => r.unlocked).length}/{runes.length})
        </button>
        <button
          onClick={() => setActiveSubTab('emergency')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeSubTab === 'emergency'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Trials & Bosses
        </button>
      </div>

      {/* Main Content with Smooth Sub-Tab Transition */}
      <div key={activeSubTab} className="animate-subtab-fade">
        {activeSubTab === 'skills' && (
          <SkillTreeCanvas
            nodes={skillNodes}
            onSelectNode={(node) => setSelectedNode(node)}
            onAddSkill={() => setIsAddSkillModalOpen(true)}
          />
        )}

        {activeSubTab === 'runes' && (
          <RuneMatrix
            runes={runes}
            playerGold={player.gold}
            onUnlockRune={unlockRune}
          />
        )}

        {activeSubTab === 'emergency' && (
          <EmergencyQuestsView
            quests={emergencyQuests}
            onIncrement={incrementEmergencyQuest}
            onAddQuest={addEmergencyQuest}
            onDeleteQuest={deleteEmergencyQuest}
          />
        )}
      </div>

      {/* Modals */}
      <SkillNodeModal
        node={selectedNode}
        onClose={() => setSelectedNode(null)}
        onLogHours={logSkillHours}
      />

      <AddSkillModal
        isOpen={isAddSkillModalOpen}
        existingNodes={skillNodes}
        onClose={() => setIsAddSkillModalOpen(false)}
        onAdd={addCustomSkillNode}
      />
    </div>
  );
};
