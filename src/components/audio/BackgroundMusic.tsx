import React, { useEffect, useRef } from 'react';
import { useSystemStore } from '../../store/useSystemStore';
import { BGM_PLAYLIST } from '../../config/audioPlaylist';

const UNLOCK_EVENTS = ['click', 'touchend', 'mousedown', 'keydown'] as const;

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const {
    bgmPlaying,
    bgmVolume,
    bgmTrackIndex,
    nextBgmTrack,
    setBgmAutoplayBlocked,
  } = useSystemStore();

  const safeIndex = ((bgmTrackIndex % BGM_PLAYLIST.length) + BGM_PLAYLIST.length) % BGM_PLAYLIST.length;
  const currentTrack = BGM_PLAYLIST[safeIndex];

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    let cancelled = false;
    let listenersAttached = false;

    const removeUnlockListeners = () => {
      if (!listenersAttached) return;
      listenersAttached = false;
      UNLOCK_EVENTS.forEach((evt) => {
        document.removeEventListener(evt, handleUserUnlock, true);
      });
    };

    const handleUserUnlock = () => {
      const target = audioRef.current;
      if (!target || !useSystemStore.getState().bgmPlaying) {
        removeUnlockListeners();
        return;
      }

      target.muted = false;
      target.volume = useSystemStore.getState().bgmVolume;

      const playPromise = target.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!cancelled) {
              setBgmAutoplayBlocked(false);
            }
            removeUnlockListeners();
          })
          .catch(() => {
            // Keep listeners attached until a valid user activation event succeeds
          });
      }
    };

    const attachUnlockListeners = () => {
      if (listenersAttached) return;
      listenersAttached = true;
      UNLOCK_EVENTS.forEach((evt) => {
        document.addEventListener(evt, handleUserUnlock, { capture: true, passive: true });
      });
    };

    const attemptPlay = () => {
      if (!useSystemStore.getState().bgmPlaying) return;
      audio.muted = false;
      audio.volume = useSystemStore.getState().bgmVolume;

      const playPromise = audio.play();
      if (playPromise !== undefined) {
        playPromise
          .then(() => {
            if (!cancelled) {
              setBgmAutoplayBlocked(false);
            }
            removeUnlockListeners();
          })
          .catch(() => {
            if (!cancelled) {
              setBgmAutoplayBlocked(true);
            }
            attachUnlockListeners();
          });
      }
    };

    if (bgmPlaying) {
      // Load the new track source cleanly when switching songs
      if (audio.getAttribute('data-loaded-src') !== currentTrack.src) {
        audio.setAttribute('data-loaded-src', currentTrack.src);
        audio.load();
      }
      attemptPlay();
      audio.addEventListener('canplay', attemptPlay, { once: true });
    } else {
      audio.pause();
      setBgmAutoplayBlocked(false);
      removeUnlockListeners();
    }

    return () => {
      cancelled = true;
      audio.removeEventListener('canplay', attemptPlay);
      removeUnlockListeners();
    };
  }, [bgmPlaying, currentTrack.src, setBgmAutoplayBlocked]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = bgmVolume;
    }
  }, [bgmVolume]);

  return (
    <audio
      ref={audioRef}
      src={currentTrack.src}
      autoPlay
      playsInline
      preload="auto"
      onEnded={() => {
        // Play next track in sequence; wraps cleanly from track 5 back to track 1
        nextBgmTrack();
      }}
      onError={() => {
        // Fallback: advance if current audio fails to decode
        nextBgmTrack();
      }}
      style={{ display: 'none' }}
    />
  );
};
