import { useCallback, useEffect, useRef, useState } from 'react';
import { weddingConfig } from '../config/weddingConfig';

const STORAGE_KEY = 'royal_wedding_music_enabled';

export interface MusicController {
  isPlaying: boolean;
  isMuted: boolean;
  preferenceEnabled: boolean;
  togglePlay: () => void;
  toggleMute: () => void;
  startOnInteraction: () => void;
}

export function useWeddingMusic(): MusicController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeIntervalRef = useRef<number | null>(null);

  const [preferenceEnabled, setPreferenceEnabled] = useState<boolean>(() => {
    try {
      const saved = window.sessionStorage.getItem(STORAGE_KEY);
      if (saved === null) return weddingConfig.music.enabledByDefault;
      return saved === 'true';
    } catch {
      return weddingConfig.music.enabledByDefault;
    }
  });

  const [isPlaying, setIsPlaying] = useState(false);
  const [isMuted, setIsMuted] = useState(false);

  const clearFade = () => {
    if (fadeIntervalRef.current !== null) {
      window.clearInterval(fadeIntervalRef.current);
      fadeIntervalRef.current = null;
    }
  };

  useEffect(() => {
    const audio = new Audio(weddingConfig.music.src);
    audio.loop = true;
    audio.preload = 'metadata';
    audio.volume = 0;
    audioRef.current = audio;

    const handleEnded = () => setIsPlaying(false);
    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener('ended', handleEnded);
    audio.addEventListener('pause', handlePause);
    audio.addEventListener('play', handlePlay);

    return () => {
      clearFade();
      audio.pause();
      audio.removeEventListener('ended', handleEnded);
      audio.removeEventListener('pause', handlePause);
      audio.removeEventListener('play', handlePlay);
      audioRef.current = null;
    };
  }, []);

  const persistPref = (enabled: boolean) => {
    setPreferenceEnabled(enabled);
    try {
      window.sessionStorage.setItem(STORAGE_KEY, String(enabled));
    } catch {
      // ignore storage quota errors
    }
  };

  const fadeIn = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();

    const targetVol = isMuted ? 0 : weddingConfig.music.defaultVolume;
    audio.volume = 0;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.catch === 'function') {
      playPromise.catch(() => {
        setIsPlaying(false);
      });
    }

    let step = 0;
    const totalSteps = 16;
    fadeIntervalRef.current = window.setInterval(() => {
      step += 1;
      const ratio = Math.min(1, step / totalSteps);
      if (audioRef.current) {
        audioRef.current.volume = targetVol * ratio;
      }
      if (step >= totalSteps) {
        clearFade();
      }
    }, 65);
  }, [isMuted]);

  const fadeOutAndPause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    clearFade();

    const startVol = audio.volume;
    if (startVol <= 0.01) {
      audio.pause();
      setIsPlaying(false);
      return;
    }

    let step = 0;
    const totalSteps = 12;
    fadeIntervalRef.current = window.setInterval(() => {
      step += 1;
      const ratio = Math.max(0, 1 - step / totalSteps);
      if (audioRef.current) {
        audioRef.current.volume = startVol * ratio;
      }
      if (step >= totalSteps) {
        clearFade();
        audioRef.current?.pause();
        setIsPlaying(false);
      }
    }, 45);
  }, []);

  const startOnInteraction = useCallback(() => {
    if (!preferenceEnabled) return;
    const audio = audioRef.current;
    if (!audio || !audio.paused) return;
    fadeIn();
  }, [preferenceEnabled, fadeIn]);

  const togglePlay = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    if (audio.paused) {
      persistPref(true);
      if (isMuted) {
        setIsMuted(false);
        audio.muted = false;
      }
      fadeIn();
    } else {
      persistPref(false);
      fadeOutAndPause();
    }
  }, [fadeIn, fadeOutAndPause, isMuted]);

  const toggleMute = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    audio.muted = nextMuted;
    if (!nextMuted && !audio.paused) {
      audio.volume = weddingConfig.music.defaultVolume;
    }
  }, [isMuted]);

  return {
    isPlaying,
    isMuted,
    preferenceEnabled,
    togglePlay,
    toggleMute,
    startOnInteraction,
  };
}
