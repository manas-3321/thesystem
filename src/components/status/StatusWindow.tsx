import React, { useState } from 'react';
import { useSystemStore } from '../../store/useSystemStore';
import { GAME_RULES } from '../../config/gameRules';
import { HudCard } from '../common/HudCard';
import { VitalBar } from '../common/VitalBar';
import { GlowButton } from '../common/GlowButton';
import { RadarChart } from './RadarChart';
import { StatGrid } from './StatGrid';
import { Heart, Activity, Sparkles, Edit2, Check, Flame, ChevronDown, ChevronUp } from 'lucide-react';

export const StatusWindow: React.FC = () => {
  const { player, updatePlayerProfile, allocateStatPoint, addXP } = useSystemStore();

  const [isEditingProfile, setIsEditingProfile] = useState(false);
  const [editedName, setEditedName] = useState(player.name);
  const [editedJob, setEditedJob] = useState(player.job);
  const [viewMode, setViewMode] = useState<'both' | 'chart' | 'grid'>('both');
  const [showDevTools, setShowDevTools] = useState(false);

  const rankInfo = GAME_RULES.RANK_DETAILS[player.rank];
  const requiredXp = GAME_RULES.xpToNext(player.level);

  const handleSaveProfile = () => {
    updatePlayerProfile({
      name: editedName.trim() || player.name,
      job: editedJob.trim() || player.job,
    });
    setIsEditingProfile(false);
  };

  return (
    <div className="flex flex-col gap-3.5 pb-20 w-full max-w-lg mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between px-1">
        <h1 className="font-semibold text-lg text-white tracking-tight">
          Status Window
        </h1>
        <span
          className="px-3 py-0.5 rounded-full font-medium text-xs tracking-wide border shadow-xs"
          style={{
            color: rankInfo.color,
            borderColor: `${rankInfo.color}60`,
            backgroundColor: rankInfo.bg,
            boxShadow: `0 0 14px ${rankInfo.glow}`,
          }}
        >
          {rankInfo.label}
        </span>
      </div>

      {/* Main Profile Info Card */}
      <HudCard variant="blue" className="p-4 pt-4">
        <div className="flex justify-between items-start mb-3.5">
          <div className="flex-1 pr-3">
            {isEditingProfile ? (
              <div className="space-y-2">
                <div>
                  <label className="text-[10px] text-slate-400 font-medium">NAME</label>
                  <input
                    type="text"
                    value={editedName}
                    onChange={(e) => setEditedName(e.target.value)}
                    className="w-full bg-black/40 border border-sky-400/45 px-2.5 py-1.5 text-sm text-white rounded-lg focus:outline-none focus:border-sky-300"
                    placeholder="Hunter Name"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-medium">JOB / CLASS</label>
                  <input
                    type="text"
                    value={editedJob}
                    onChange={(e) => setEditedJob(e.target.value)}
                    className="w-full bg-black/40 border border-sky-400/45 px-2.5 py-1.5 text-xs text-slate-200 rounded-lg focus:outline-none focus:border-sky-300"
                    placeholder="e.g. Developer, Student, Runner"
                  />
                </div>
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    onClick={handleSaveProfile}
                    className="flex items-center gap-1 px-3 py-1 bg-sky-500/25 border border-sky-400 text-sky-100 text-xs rounded-lg hover:bg-sky-500/40"
                  >
                    <Check size={12} /> Save
                  </button>
                </div>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2">
                  <h2 className="font-bold text-xl text-white tracking-tight">
                    {player.name}
                  </h2>
                  <button
                    onClick={() => {
                      setEditedName(player.name);
                      setEditedJob(player.job);
                      setIsEditingProfile(true);
                    }}
                    className="text-slate-400 hover:text-sky-300 transition-colors p-1"
                    title="Edit Name & Job"
                    aria-label="Edit Name & Job"
                  >
                    <Edit2 size={13} />
                  </button>
                </div>

                <div className="flex flex-wrap items-center gap-2 mt-0.5">
                  <span className="text-xs text-slate-300">
                    Job: <span className="text-sky-300 font-medium">{player.job}</span>
                  </span>
                  <span className="text-slate-600">•</span>
                  <span className="text-xs text-amber-300 flex items-center gap-1 font-medium">
                    <Sparkles size={11} /> {player.title}
                  </span>
                </div>
              </div>
            )}
          </div>

          {/* Level Circle Display */}
          <div className="flex flex-col items-center justify-center p-2.5 px-3 rounded-xl bg-sky-950/50 border border-sky-400/35 min-w-[68px] shadow-[0_0_16px_rgba(14,165,233,0.2)]">
            <span className="text-[10px] text-sky-300 font-medium">LEVEL</span>
            <span className="font-bold text-2xl text-white leading-none my-0.5 text-glow-blue">
              {player.level}
            </span>
            <span className="text-[9px] text-slate-300">
              {player.rank}-Rank
            </span>
          </div>
        </div>

        {/* Vital Status Bars */}
        <div className="space-y-2.5 pt-3 border-t border-white/[0.06]">
          <VitalBar
            label="HP"
            sublabel="Energy / Sleep"
            current={player.hp}
            max={player.maxHp}
            color="emerald"
            icon={<Heart size={13} className="text-emerald-400" />}
          />

          <VitalBar
            label="MP"
            sublabel="Deep Focus"
            current={player.mp}
            max={player.maxMp}
            color="cyan"
            icon={<Activity size={13} className="text-cyan-400" />}
          />

          <VitalBar
            label="EXP"
            sublabel="Progress"
            current={player.currentXP}
            max={requiredXp}
            color="blue"
            icon={<Flame size={13} className="text-sky-400" />}
          />
        </div>
      </HudCard>

      {/* Unspent Stat Points Banner */}
      {player.unspentStatPoints > 0 ? (
        <div className="p-3 bg-gradient-to-r from-sky-500/25 via-blue-500/15 to-transparent border border-sky-400/50 rounded-xl shadow-[0_0_22px_rgba(14,165,233,0.28)] animate-pulse">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-sky-400 animate-ping" />
              <span className="font-semibold text-xs text-white">
                Unspent Stat Points:
              </span>
            </div>
            <span className="font-bold text-base text-sky-300 text-glow-blue">
              +{player.unspentStatPoints} PTS
            </span>
          </div>
          <p className="text-[11px] text-slate-200 mt-0.5">
            Tap the glowing (+) buttons in the grid below to assign points.
          </p>
        </div>
      ) : null}

      {/* View Segmented Controls */}
      <div className="flex items-center justify-between px-1 pt-1">
        <span className="font-semibold text-xs text-slate-400 tracking-wide uppercase">
          Attributes
        </span>
        <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-lg border border-white/[0.08]">
          {(['both', 'chart', 'grid'] as const).map((m) => (
            <button
              key={m}
              onClick={() => setViewMode(m)}
              className={`px-2.5 py-0.5 text-[11px] rounded-md transition-all duration-200 ${
                viewMode === m
                  ? 'bg-sky-500/35 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.3)]'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              {m.toUpperCase()}
            </button>
          ))}
        </div>
      </div>

      {/* Attributes Content with Smooth Sub-Tab Transition */}
      <div key={viewMode} className="flex flex-col gap-3.5 animate-subtab-fade">
        {/* Radar Chart Card */}
        {(viewMode === 'both' || viewMode === 'chart') && (
          <HudCard variant="blue" className="p-3 pt-4 flex flex-col items-center">
            <RadarChart stats={player.stats} size={250} />
            <div className="mt-1 text-center">
              <span className="text-[11px] text-slate-400">
                Total Stat Points:{' '}
                <strong className="text-sky-300 font-mono">
                  {Object.values(player.stats).reduce((a, b) => a + b, 0)}
                </strong>
              </span>
            </div>
          </HudCard>
        )}

        {/* Numeric Stat Grid Card */}
        {(viewMode === 'both' || viewMode === 'grid') && (
          <HudCard variant="blue" className="p-3 pt-3">
            <StatGrid
              stats={player.stats}
              unspentPoints={player.unspentStatPoints}
              onAllocate={allocateStatPoint}
            />
          </HudCard>
        )}
      </div>

      {/* Minimal Collapsible Simulation Drawer */}
      <div className="pt-1">
        <button
          onClick={() => setShowDevTools(!showDevTools)}
          className="w-full flex items-center justify-between px-3 py-2 rounded-xl bg-white/[0.02] border border-white/[0.05] text-xs text-slate-500 hover:text-slate-300 transition-colors"
        >
          <span>Simulation Controls (XP / Level Testing)</span>
          {showDevTools ? <ChevronUp size={14} /> : <ChevronDown size={14} />}
        </button>

        {showDevTools && (
          <HudCard variant="default" className="p-3 mt-2 border-white/[0.06] animate-subtab-fade">
            <div className="grid grid-cols-3 gap-2">
              <GlowButton variant="blue" size="sm" onClick={() => addXP(50)}>
                +50 XP
              </GlowButton>
              <GlowButton variant="blue" size="sm" onClick={() => addXP(150)}>
                +150 XP
              </GlowButton>
              <GlowButton variant="blue" size="sm" onClick={() => addXP(requiredXp)}>
                +1 Level
              </GlowButton>
            </div>
          </HudCard>
        )}
      </div>
    </div>
  );
};
