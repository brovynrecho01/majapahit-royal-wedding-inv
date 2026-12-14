"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const AUDIO_SRC = "/audio/kebo-giro.mp3";
const TARGET_VOLUME = 0.45;
const FADE_DURATION_MS = 2000;

export interface AudioPlayerController {
  isPlaying: boolean;
  isAvailable: boolean;
  playWithFadeIn: () => Promise<void>;
  toggle: () => Promise<void>;
  pause: () => void;
}

/**
 * Seamless looping gamelan audio controller targeting `/public/audio/kebo-giro.mp3`.
 * Ramps volume smoothly from 0.0 -> 0.45 over 2.0 seconds upon "Buka Undangan".
 * Fails silently with zero console errors if audio file is unavailable or blocked.
 */
export function useAudioPlayer(): AudioPlayerController {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const fadeRafRef = useRef<number | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const [isAvailable, setIsAvailable] = useState(true);

  const cancelFade = useCallback(() => {
    if (fadeRafRef.current !== null) {
      cancelAnimationFrame(fadeRafRef.current);
      fadeRafRef.current = null;
    }
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const audio = new Audio();
    audio.src = AUDIO_SRC;
    audio.loop = true;
    audio.preload = "auto";
    audio.volume = 0;

    const handleError = () => {
      setIsAvailable(false);
      setIsPlaying(false);
    };

    const handleCanPlay = () => {
      setIsAvailable(true);
    };

    const handlePause = () => setIsPlaying(false);
    const handlePlay = () => setIsPlaying(true);

    audio.addEventListener("error", handleError);
    audio.addEventListener("canplay", handleCanPlay);
    audio.addEventListener("pause", handlePause);
    audio.addEventListener("play", handlePlay);

    audioRef.current = audio;

    return () => {
      cancelFade();
      audio.pause();
      audio.removeEventListener("error", handleError);
      audio.removeEventListener("canplay", handleCanPlay);
      audio.removeEventListener("pause", handlePause);
      audio.removeEventListener("play", handlePlay);
      audioRef.current = null;
    };
  }, [cancelFade]);

  const fadeVolume = useCallback(
    (from: number, to: number, durationMs: number, onComplete?: () => void) => {
      const audio = audioRef.current;
      if (!audio) return;

      cancelFade();
      const startTime = performance.now();

      const step = (now: number) => {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / durationMs, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const nextVol = Math.max(0, Math.min(1, from + (to - from) * eased));

        if (audioRef.current) {
          audioRef.current.volume = nextVol;
        }

        if (progress < 1) {
          fadeRafRef.current = requestAnimationFrame(step);
        } else {
          fadeRafRef.current = null;
          onComplete?.();
        }
      };

      fadeRafRef.current = requestAnimationFrame(step);
    },
    [cancelFade]
  );

  const playWithFadeIn = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    try {
      audio.volume = 0;
      await audio.play();
      setIsAvailable(true);
      setIsPlaying(true);
      fadeVolume(0, TARGET_VOLUME, FADE_DURATION_MS);
    } catch {
      // Fail silently without console errors if file is missing or blocked
      setIsPlaying(false);
      if (audio.error) {
        setIsAvailable(false);
      }
    }
  }, [fadeVolume]);

  const pause = useCallback(() => {
    const audio = audioRef.current;
    if (!audio) return;

    fadeVolume(audio.volume, 0, 450, () => {
      audio.pause();
      setIsPlaying(false);
    });
  }, [fadeVolume]);

  const toggle = useCallback(async () => {
    const audio = audioRef.current;
    if (!audio) return;

    if (isPlaying) {
      pause();
    } else {
      await playWithFadeIn();
    }
  }, [isPlaying, pause, playWithFadeIn]);

  return {
    isPlaying,
    isAvailable,
    playWithFadeIn,
    toggle,
    pause,
  };
}
