import React, { useEffect, useRef } from 'react';
import { useSystemStore } from '../../store/useSystemStore';

const UNLOCK_EVENTS = ['click', 'touchend', 'mousedown', 'keydown'] as const;

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { bgmPlaying, bgmVolume, setBgmAutoplayBlocked } = useSystemStore();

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

    const attemptAutoPlay = () => {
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
      attemptAutoPlay();
      // Retry automatically once media metadata/audio frames finish loading
      audio.addEventListener('canplay', attemptAutoPlay, { once: true });
    } else {
      audio.pause();
      setBgmAutoplayBlocked(false);
      removeUnlockListeners();
    }

    return () => {
      cancelled = true;
      audio.removeEventListener('canplay', attemptAutoPlay);
      removeUnlockListeners();
    };
  }, [bgmPlaying, setBgmAutoplayBlocked]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = bgmVolume;
    }
  }, [bgmVolume]);

  return (
    <audio
      ref={audioRef}
      src="/audio/bgm.mp3"
      autoPlay
      loop
      playsInline
      preload="auto"
      style={{ display: 'none' }}
    />
  );
};
