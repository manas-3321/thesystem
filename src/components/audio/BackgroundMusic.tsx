import React, { useEffect, useRef } from 'react';
import { useSystemStore } from '../../store/useSystemStore';

export const BackgroundMusic: React.FC = () => {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const { bgmPlaying, bgmVolume } = useSystemStore();

  useEffect(() => {
    const audio = audioRef.current;
    if (!audio) return;

    audio.volume = bgmVolume;

    const playAudio = () => {
      if (bgmPlaying) {
        audio.play().catch(() => {
          // Autoplay policy prevented playback. Wait for first user gesture.
          const handleFirstGesture = () => {
            if (audioRef.current && useSystemStore.getState().bgmPlaying) {
              audioRef.current.play().catch(() => {});
            }
            ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((event) => {
              document.removeEventListener(event, handleFirstGesture);
            });
          };

          ['pointerdown', 'touchstart', 'click', 'keydown'].forEach((event) => {
            document.addEventListener(event, handleFirstGesture, { passive: true });
          });
        });
      } else {
        audio.pause();
      }
    };

    playAudio();
  }, [bgmPlaying]);

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = bgmVolume;
    }
  }, [bgmVolume]);

  return (
    <audio
      ref={audioRef}
      src="/audio/bgm.mp3"
      loop
      preload="auto"
      style={{ display: 'none' }}
    />
  );
};
