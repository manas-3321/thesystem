import React, { useState, useEffect } from 'react';
import { useSystemStore } from '../../store/useSystemStore';
import { BGM_PLAYLIST } from '../../config/audioPlaylist';
import { Volume2, VolumeX, Sparkles, Music, SkipForward } from 'lucide-react';

export const SystemHeader: React.FC = () => {
  const {
    isMuted,
    toggleMute,
    bgmPlaying,
    bgmVolume,
    bgmTrackIndex,
    bgmAutoplayBlocked,
    toggleBgm,
    nextBgmTrack,
    player,
  } = useSystemStore();
  const [currentTime, setCurrentTime] = useState<string>('');

  const safeIndex = ((bgmTrackIndex % BGM_PLAYLIST.length) + BGM_PLAYLIST.length) % BGM_PLAYLIST.length;
  const currentTrack = BGM_PLAYLIST[safeIndex];

  useEffect(() => {
    const updateClock = () => {
      const now = new Date();
      setCurrentTime(
        now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false })
      );
    };

    updateClock();
    const interval = setInterval(updateClock, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header className="sticky top-0 z-30 w-full bg-[#040B1A]/75 backdrop-blur-xl border-b border-sky-400/15 px-4 py-3">
      <div className="max-w-lg mx-auto flex items-center justify-between">
        {/* System Title */}
        <div className="flex items-center gap-2.5">
          <div className="w-7 h-7 rounded-lg bg-gradient-to-tr from-blue-600 via-sky-500 to-cyan-300 flex items-center justify-center text-white shadow-[0_0_18px_rgba(56,189,248,0.65)]">
            <Sparkles size={14} />
          </div>
          <div className="flex flex-col">
            <span className="font-poppins font-bold text-sm tracking-wide text-white leading-tight">
              THE SYSTEM
            </span>
            <span className="text-[10px] text-sky-400 font-medium leading-none">
              SOLO LEVELING
            </span>
          </div>
        </div>

        {/* System Status & Controls */}
        <div className="flex items-center gap-1.5">
          {/* Gold display */}
          <div className="flex items-center gap-1 px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/25 text-amber-300 text-xs font-mono font-medium shadow-sm">
            <span>🪙</span>
            <span>{player.gold}</span>
          </div>

          {/* Clock */}
          <span className="hidden sm:inline-block font-mono text-xs text-slate-400 tabular-nums px-1">
            {currentTime}
          </span>

          {/* BGM Playlist Pill (Play/Pause + Skip Next) */}
          <div className="flex items-center gap-1">
            <button
              onClick={toggleBgm}
              aria-label={
                bgmPlaying && bgmAutoplayBlocked
                  ? 'Tap to Start Background Music'
                  : bgmPlaying
                  ? 'Pause Background Music'
                  : 'Play Background Music'
              }
              title={
                bgmPlaying && bgmAutoplayBlocked
                  ? 'Tap to start playlist audio'
                  : `Track ${safeIndex + 1}/${BGM_PLAYLIST.length}: ${currentTrack.title} (${Math.round(bgmVolume * 100)}%)`
              }
              className={`px-2 py-1 rounded-full flex items-center gap-1.5 border transition-all active:scale-95 ${
                bgmPlaying && bgmAutoplayBlocked
                  ? 'bg-sky-500/30 border-sky-300/70 text-sky-100 shadow-[0_0_16px_rgba(56,189,248,0.55)] animate-pulse'
                  : bgmPlaying
                  ? 'bg-sky-500/20 border-sky-400/45 text-sky-300 shadow-[0_0_14px_rgba(56,189,248,0.35)]'
                  : 'bg-white/[0.04] border-white/10 text-slate-500 hover:text-slate-300'
              }`}
            >
              <Music size={12} className={bgmPlaying ? 'text-sky-300' : 'text-slate-500'} />
              {bgmPlaying && bgmAutoplayBlocked ? (
                <span className="text-[10px] font-medium leading-none">PLAY</span>
              ) : bgmPlaying ? (
                <>
                  <div className="flex items-end gap-0.5 h-3">
                    <span className="w-0.5 h-2.5 bg-sky-400 rounded-full animate-bounce [animation-duration:800ms]" />
                    <span className="w-0.5 h-1.5 bg-cyan-300 rounded-full animate-bounce [animation-duration:550ms] [animation-delay:150ms]" />
                    <span className="w-0.5 h-3 bg-blue-400 rounded-full animate-bounce [animation-duration:700ms] [animation-delay:300ms]" />
                  </div>
                  <span className="text-[10px] font-mono leading-none text-sky-200/90">
                    {safeIndex + 1}/{BGM_PLAYLIST.length}
                  </span>
                </>
              ) : (
                <span className="text-[10px] font-mono leading-none">OFF</span>
              )}
            </button>

            <button
              onClick={nextBgmTrack}
              aria-label="Next BGM Track"
              title={`Next Track (${((safeIndex + 1) % BGM_PLAYLIST.length) + 1}/${BGM_PLAYLIST.length})`}
              className="w-7 h-7 rounded-full bg-white/[0.04] hover:bg-sky-500/20 border border-white/10 hover:border-sky-400/40 flex items-center justify-center text-slate-400 hover:text-sky-300 transition-colors active:scale-95"
            >
              <SkipForward size={12} />
            </button>
          </div>

          {/* SFX Mute Toggle */}
          <button
            onClick={toggleMute}
            aria-label={isMuted ? 'Unmute Sound Effects' : 'Mute Sound Effects'}
            title={isMuted ? 'Sound Effects Muted' : 'Sound Effects Active'}
            className="w-7 h-7 rounded-full bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-center text-slate-400 hover:text-sky-300 transition-colors"
          >
            {isMuted ? <VolumeX size={14} /> : <Volume2 size={14} />}
          </button>
        </div>
      </div>
    </header>
  );
};
