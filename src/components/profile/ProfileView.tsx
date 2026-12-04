import React, { useState, useRef } from 'react';
import { useSystemStore } from '../../store/useSystemStore';
import { HudCard } from '../common/HudCard';
import {
  Award,
  Flame,
  Check,
  Lock,
  Sparkles,
  CheckCircle2,
  Music,
  Volume2,
  VolumeX,
  Download,
  Upload,
  Bell,
  AlertTriangle,
  RotateCcw,
  SkipBack,
  SkipForward,
  Play,
  Pause
} from 'lucide-react';
import { BGM_PLAYLIST } from '../../config/audioPlaylist';
import { useHaptics } from '../../hooks/useHaptics';
import { exportSystemData, importSystemData } from '../../utils/backup';
import { requestNotificationPermission, isNotificationGranted, sendSystemNotification } from '../../utils/notifications';

export const ProfileView: React.FC = () => {
  const {
    player,
    titles,
    achievements,
    equipTitle,
    claimAchievement,
    bgmPlaying,
    bgmVolume,
    bgmTrackIndex,
    toggleBgm,
    setBgmVolume,
    nextBgmTrack,
    prevBgmTrack,
    setBgmTrackIndex,
    isMuted,
    toggleMute,
    resetToDefaults
  } = useSystemStore();

  const safeTrackIndex = ((bgmTrackIndex % BGM_PLAYLIST.length) + BGM_PLAYLIST.length) % BGM_PLAYLIST.length;
  const activeTrack = BGM_PLAYLIST[safeTrackIndex];

  const haptics = useHaptics();
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const [activeTab, setActiveTab] = useState<'titles' | 'achievements' | 'stats' | 'settings'>('titles');
  const [backupMessage, setBackupMessage] = useState<{ text: string; isError: boolean } | null>(null);
  const [notifGranted, setNotifGranted] = useState<boolean>(() => isNotificationGranted());
  const [showResetConfirm, setShowResetConfirm] = useState(false);

  const handleEquip = (titleId: string) => {
    haptics.medium();
    equipTitle(titleId);
  };

  const handleClaim = (achievementId: string) => {
    haptics.heavy();
    claimAchievement(achievementId);
  };

  const handleExportBackup = () => {
    haptics.medium();
    exportSystemData();
    setBackupMessage({ text: 'System backup exported successfully.', isError: false });
    setTimeout(() => setBackupMessage(null), 4000);
  };

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    haptics.heavy();
    const result = await importSystemData(file);
    setBackupMessage({ text: result.message, isError: !result.success });
    setTimeout(() => setBackupMessage(null), 5000);

    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }
  };

  const handleRequestNotification = async () => {
    haptics.medium();
    const granted = await requestNotificationPermission();
    setNotifGranted(granted);
    if (granted) {
      sendSystemNotification('THE SYSTEM', {
        body: 'System alerts activated. Quest warnings will arrive before midnight.',
      });
      setBackupMessage({ text: 'Quest notifications enabled successfully!', isError: false });
    } else {
      setBackupMessage({ text: 'Notification permission denied in browser.', isError: true });
    }
    setTimeout(() => setBackupMessage(null), 4000);
  };

  const handleConfirmReset = () => {
    haptics.heavy();
    resetToDefaults();
    setShowResetConfirm(false);
    setBackupMessage({ text: 'System restored to initial baseline.', isError: false });
    setTimeout(() => setBackupMessage(null), 4000);
  };

  const unlockedTitlesCount = titles.filter((t) => t.unlocked).length;
  const unlockedAchCount = achievements.filter((a) => a.unlocked).length;

  return (
    <div className="flex flex-col gap-3.5 pb-20 w-full max-w-lg mx-auto">
      {/* Top Header */}
      <div className="flex items-center justify-between px-1">
        <div>
          <h1 className="font-semibold text-lg text-white tracking-tight">
            Hunter Archives
          </h1>
          <p className="text-[11px] text-slate-400">
            Titles, achievements and system settings
          </p>
        </div>

        {/* Streak Flame Badge */}
        <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-amber-500/15 to-rose-500/15 border border-amber-500/30 text-amber-300 font-mono text-xs font-semibold shadow-[0_0_15px_rgba(251,191,36,0.15)]">
          <Flame size={14} className="text-amber-400" />
          <span>{player.streakDays} Day Streak</span>
        </div>
      </div>

      {/* Segmented Control */}
      <div className="flex items-center gap-1 bg-white/[0.04] p-1 rounded-xl border border-white/[0.08] px-1">
        <button
          onClick={() => setActiveTab('titles')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeTab === 'titles'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Titles ({unlockedTitlesCount}/{titles.length})
        </button>
        <button
          onClick={() => setActiveTab('achievements')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeTab === 'achievements'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Awards ({unlockedAchCount}/{achievements.length})
        </button>
        <button
          onClick={() => setActiveTab('stats')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeTab === 'stats'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Career
        </button>
        <button
          onClick={() => setActiveTab('settings')}
          className={`flex-1 py-1.5 text-xs rounded-lg transition-all duration-200 text-center ${
            activeTab === 'settings'
              ? 'bg-sky-500/30 text-sky-100 font-medium shadow-[0_0_12px_rgba(56,189,248,0.28)]'
              : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          Settings
        </button>
      </div>

      {/* Toast Feedback */}
      {backupMessage && (
        <div
          className={`px-3.5 py-2.5 rounded-xl border text-xs flex items-center gap-2 transition-all ${
            backupMessage.isError
              ? 'bg-rose-500/15 border-rose-500/30 text-rose-300'
              : 'bg-emerald-500/15 border-emerald-500/30 text-emerald-300'
          }`}
        >
          <Sparkles size={14} className="shrink-0" />
          <span>{backupMessage.text}</span>
        </div>
      )}

      <div key={activeTab} className="animate-subtab-fade">
        {/* Titles View */}
        {activeTab === 'titles' && (
          <div className="space-y-2.5">
            {titles.map((title) => {
              const isEquipped = player.equippedTitleId === title.id;
              const isUnlocked = title.unlocked;

              return (
                <HudCard
                  key={title.id}
                  variant={isEquipped ? 'blue' : 'default'}
                  className={`p-3.5 flex items-center justify-between gap-3 transition-all ${
                    isEquipped
                      ? 'border-sky-400/50 bg-sky-950/30 shadow-[0_0_22px_rgba(14,165,233,0.22)]'
                      : isUnlocked
                      ? 'hover:border-white/20'
                      : 'opacity-55'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                        isEquipped
                          ? 'bg-sky-500/20 text-sky-300 border border-sky-400/45 shadow-[0_0_14px_rgba(56,189,248,0.35)]'
                          : isUnlocked
                          ? 'bg-white/[0.05] text-slate-300 border border-white/10'
                          : 'bg-white/[0.02] text-slate-600 border border-white/[0.04]'
                      }`}
                    >
                      {isUnlocked ? <Award size={18} /> : <Lock size={16} />}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2">
                        <h4 className="font-semibold text-xs text-white truncate">
                          {title.name}
                        </h4>
                        {isEquipped && (
                          <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-sky-500/25 text-sky-300 border border-sky-400/45 font-mono font-medium">
                            EQUIPPED
                          </span>
                        )}
                      </div>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        {title.description}
                      </p>
                      <span className="text-[10px] text-sky-400 font-mono block mt-0.5">
                        {title.bonusText}
                      </span>
                    </div>
                  </div>

                  {/* Equip Action */}
                  <div className="shrink-0">
                    {isEquipped ? (
                      <div className="w-8 h-8 rounded-xl bg-sky-500/20 border border-sky-400/45 flex items-center justify-center text-sky-300">
                        <Check size={16} />
                      </div>
                    ) : isUnlocked ? (
                      <button
                        onClick={() => handleEquip(title.id)}
                        className="px-3 py-1.5 rounded-xl bg-white/[0.06] hover:bg-sky-500/30 border border-white/10 hover:border-sky-400/45 text-slate-300 hover:text-sky-100 text-xs font-medium transition-all active:scale-95"
                      >
                        Equip
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-500 font-mono px-2 py-1">
                        Locked
                      </span>
                    )}
                  </div>
                </HudCard>
              );
            })}
          </div>
        )}

        {/* Achievements View */}
        {activeTab === 'achievements' && (
          <div className="space-y-2.5">
            {achievements.map((ach) => {
              const isUnlocked = ach.unlocked;
              const isClaimed = ach.claimed;

              return (
                <HudCard
                  key={ach.id}
                  variant={isClaimed ? 'default' : isUnlocked ? 'blue' : 'default'}
                  className={`p-3.5 flex items-center justify-between gap-3 transition-all ${
                    isClaimed
                      ? 'opacity-70 border-white/[0.06]'
                      : isUnlocked
                      ? 'border-amber-500/40 bg-amber-500/[0.03] shadow-[0_0_15px_rgba(251,191,36,0.1)]'
                      : 'opacity-55'
                  }`}
                >
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <div
                      className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 text-base ${
                        isUnlocked
                          ? 'bg-amber-500/15 border border-amber-500/30'
                          : 'bg-white/[0.02] border border-white/[0.05] grayscale'
                      }`}
                    >
                      {ach.icon}
                    </div>

                    <div className="min-w-0 flex-1">
                      <h4 className="font-semibold text-xs text-white truncate">
                        {ach.name}
                      </h4>
                      <p className="text-[11px] text-slate-400 truncate mt-0.5">
                        {ach.description}
                      </p>
                      <div className="flex items-center gap-2 mt-1">
                        <span className="text-[10px] text-sky-300 font-mono">
                          +{ach.xpReward} XP
                        </span>
                        <span className="text-[10px] text-amber-300 font-mono">
                          +{ach.goldReward} Gold
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Claim / Status */}
                  <div className="shrink-0">
                    {isClaimed ? (
                      <div className="flex items-center gap-1 text-[11px] text-emerald-400 font-medium px-2 py-1">
                        <CheckCircle2 size={13} /> Claimed
                      </div>
                    ) : isUnlocked ? (
                      <button
                        onClick={() => handleClaim(ach.id)}
                        className="px-3 py-1.5 rounded-xl bg-amber-500/20 hover:bg-amber-500/30 border border-amber-500/40 text-amber-200 text-xs font-medium animate-pulse transition-all active:scale-95 shadow-[0_0_12px_rgba(251,191,36,0.3)]"
                      >
                        Claim
                      </button>
                    ) : (
                      <span className="text-[11px] text-slate-500 font-mono px-2 py-1">
                        Incomplete
                      </span>
                    )}
                  </div>
                </HudCard>
              );
            })}
          </div>
        )}

        {/* Hunter Overview & Stats */}
        {activeTab === 'stats' && (
          <div className="space-y-3">
            <HudCard variant="blue" className="p-4">
              <h3 className="font-semibold text-sm text-white mb-3 flex items-center gap-2">
                <Sparkles size={15} className="text-sky-400" />
                Hunter Career Overview
              </h3>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                  <span className="text-slate-400 text-[11px] block">Level & Rank</span>
                  <span className="text-sm font-semibold text-sky-300 mt-0.5 block">
                    Lv. {player.level} • {player.rank}-Rank
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                  <span className="text-slate-400 text-[11px] block">Daily Streak</span>
                  <span className="text-sm font-semibold text-amber-300 mt-0.5 block flex items-center gap-1">
                    <Flame size={14} /> {player.streakDays} Consecutive Days
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                  <span className="text-slate-400 text-[11px] block">Gold In Vault</span>
                  <span className="text-sm font-semibold text-amber-300 mt-0.5 block font-mono">
                    {player.gold} Gold
                  </span>
                </div>

                <div className="p-2.5 rounded-xl bg-black/40 border border-white/[0.06]">
                  <span className="text-slate-400 text-[11px] block">Equipped Title</span>
                  <span className="text-sm font-semibold text-sky-200 mt-0.5 block truncate">
                    {player.title}
                  </span>
                </div>
              </div>
            </HudCard>
          </div>
        )}

        {/* System Settings & Data Vault */}
        {activeTab === 'settings' && (
          <div className="space-y-3">
            {/* Audio Engine Configuration */}
            <HudCard variant="blue" className="p-4 space-y-3.5">
              <h3 className="font-semibold text-sm text-white flex items-center gap-2">
                <Music size={15} className="text-sky-400" />
                Audio Ambience & Sound Effects
              </h3>

              {/* BGM Ambient Playlist Player */}
              <div className="p-3 rounded-xl bg-black/40 border border-white/[0.06] space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <div className="min-w-0">
                    <span className="text-xs font-semibold text-white block truncate">
                      {activeTrack.title}
                    </span>
                    <span className="text-[11px] text-sky-300/80 block">
                      Track {safeTrackIndex + 1} of {BGM_PLAYLIST.length} • Sequential Loop
                    </span>
                  </div>
                  <div className="flex items-center gap-1 shrink-0">
                    <button
                      onClick={prevBgmTrack}
                      aria-label="Previous Track"
                      className="w-8 h-8 rounded-xl bg-white/[0.04] hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 flex items-center justify-center text-slate-300 transition-all active:scale-95"
                    >
                      <SkipBack size={13} />
                    </button>
                    <button
                      onClick={toggleBgm}
                      aria-label={bgmPlaying ? 'Pause Music' : 'Play Music'}
                      className={`px-2.5 h-8 rounded-xl text-xs font-medium border flex items-center gap-1 transition-all active:scale-95 ${
                        bgmPlaying
                          ? 'bg-sky-500/25 border-sky-400/50 text-sky-200 shadow-[0_0_12px_rgba(56,189,248,0.35)]'
                          : 'bg-white/[0.04] border-white/10 text-slate-400'
                      }`}
                    >
                      {bgmPlaying ? <Pause size={13} /> : <Play size={13} />}
                      <span>{bgmPlaying ? 'Playing' : 'Paused'}</span>
                    </button>
                    <button
                      onClick={nextBgmTrack}
                      aria-label="Next Track"
                      className="w-8 h-8 rounded-xl bg-white/[0.04] hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 flex items-center justify-center text-slate-300 transition-all active:scale-95"
                    >
                      <SkipForward size={13} />
                    </button>
                  </div>
                </div>

                {/* 5-Track Playlist Selector */}
                <div className="space-y-1">
                  {BGM_PLAYLIST.map((track, idx) => {
                    const isCurrent = idx === safeTrackIndex;
                    return (
                      <button
                        key={track.id}
                        type="button"
                        onClick={() => setBgmTrackIndex(idx)}
                        className={`w-full px-2.5 py-1.5 rounded-lg border text-left flex items-center justify-between transition-all ${
                          isCurrent
                            ? 'bg-sky-500/20 border-sky-400/45 text-sky-100'
                            : 'bg-white/[0.02] border-white/[0.04] text-slate-400 hover:bg-white/[0.05] hover:text-slate-200'
                        }`}
                      >
                        <div className="flex items-center gap-2 min-w-0">
                          <span className={`font-mono text-[10px] w-4 ${isCurrent ? 'text-sky-300 font-semibold' : 'text-slate-500'}`}>
                            0{idx + 1}
                          </span>
                          <span className="text-[11px] font-medium truncate">
                            {track.title}
                          </span>
                        </div>
                        <span className="text-[10px] text-slate-500 shrink-0 ml-2">
                          {isCurrent && bgmPlaying ? 'Active' : track.subtitle}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {/* Volume Slider */}
                <div className="space-y-1 pt-0.5">
                  <div className="flex justify-between text-[11px] font-mono text-slate-400">
                    <span>Music Volume</span>
                    <span className="text-sky-300">{Math.round(bgmVolume * 100)}%</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="1"
                    step="0.05"
                    value={bgmVolume}
                    onChange={(e) => setBgmVolume(parseFloat(e.target.value))}
                    className="w-full accent-sky-400 bg-white/10 rounded-lg cursor-pointer h-1.5"
                  />
                </div>
              </div>

              {/* SFX Synthesizer Toggle */}
              <div className="flex items-center justify-between p-3 rounded-xl bg-black/40 border border-white/[0.06]">
                <div>
                  <span className="text-xs font-semibold text-white block">
                    Mechanical Sound Synthesizer
                  </span>
                  <span className="text-[11px] text-slate-400">
                    Web Audio API task check-offs, fanfares & alarms
                  </span>
                </div>
                <button
                  onClick={toggleMute}
                  className={`p-2 rounded-xl border transition-all active:scale-95 ${
                    !isMuted
                      ? 'bg-sky-500/25 border-sky-400/50 text-sky-200'
                      : 'bg-white/[0.04] border-white/10 text-slate-500'
                  }`}
                >
                  {!isMuted ? <Volume2 size={16} /> : <VolumeX size={16} />}
                </button>
              </div>
            </HudCard>

            {/* Browser Notifications */}
            <HudCard variant="default" className="p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-white flex items-center gap-2">
                    <Bell size={15} className="text-amber-400" />
                    Quest Urgency Notifications
                  </h3>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Sends alert when daily quests have under 3 hours remaining
                  </span>
                </div>
                <button
                  onClick={handleRequestNotification}
                  className={`px-3 py-1.5 rounded-xl text-xs font-medium border transition-all active:scale-95 ${
                    notifGranted
                      ? 'bg-emerald-500/20 border-emerald-500/40 text-emerald-300'
                      : 'bg-amber-500/20 border-amber-500/40 text-amber-300'
                  }`}
                >
                  {notifGranted ? 'Active' : 'Enable'}
                </button>
              </div>
            </HudCard>

            {/* Data Vault: Export & Import */}
            <HudCard variant="default" className="p-4 space-y-3">
              <div>
                <h3 className="font-semibold text-sm text-white flex items-center gap-2">
                  <Download size={15} className="text-sky-400" />
                  System Data Vault (JSON Backup)
                </h3>
                <p className="text-[11px] text-slate-400 mt-0.5">
                  Save complete player progression or restore on another device.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <button
                  onClick={handleExportBackup}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-sky-500/20 hover:bg-sky-500/35 border border-sky-400/40 text-sky-200 text-xs font-medium transition-all active:scale-95 shadow-sm"
                >
                  <Download size={14} />
                  Export JSON
                </button>

                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="flex items-center justify-center gap-2 px-3 py-2.5 rounded-xl bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 text-slate-200 text-xs font-medium transition-all active:scale-95"
                >
                  <Upload size={14} />
                  Import JSON
                </button>

                {/* Hidden file input */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept=".json,application/json"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            </HudCard>

            {/* Danger Zone: Factory Reset */}
            <HudCard variant="default" className="p-4 border-rose-500/20 bg-rose-950/10 space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="font-semibold text-sm text-rose-300 flex items-center gap-2">
                    <AlertTriangle size={15} className="text-rose-400" />
                    Reset System Progression
                  </h3>
                  <span className="text-[11px] text-slate-400 block mt-0.5">
                    Wipe current stats, quests and restore starting baseline
                  </span>
                </div>
              </div>

              {showResetConfirm ? (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/30 space-y-2">
                  <p className="text-xs text-rose-300 font-medium">
                    Are you sure? All stats, quests, runes and titles will be reset.
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      onClick={handleConfirmReset}
                      className="flex-1 py-1.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white text-xs font-medium transition-all"
                    >
                      Yes, Reset Everything
                    </button>
                    <button
                      onClick={() => setShowResetConfirm(false)}
                      className="flex-1 py-1.5 rounded-lg bg-white/10 text-slate-300 text-xs font-medium hover:bg-white/20 transition-all"
                    >
                      Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  className="w-full flex items-center justify-center gap-2 px-3 py-2 rounded-xl bg-rose-500/10 hover:bg-rose-500/20 border border-rose-500/30 text-rose-300 text-xs font-medium transition-all active:scale-95"
                >
                  <RotateCcw size={14} />
                  Reset To Default
                </button>
              )}
            </HudCard>
          </div>
        )}
      </div>
    </div>
  );
};
