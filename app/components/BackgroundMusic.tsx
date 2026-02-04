'use client';

import { useEffect, useRef, useState } from 'react';

interface BackgroundMusicProps {
  currentSection: number;
  isPlaying: boolean;
}

// Royalty-free music tracks for different moods
// Using Pixabay royalty-free instrumental music
const MUSIC_TRACKS = {
  // Title/Opening - Inspiring orchestral
  inspiring: 'https://cdn.pixabay.com/audio/2022/03/15/audio_8c5fcb6f5d.mp3',
  // Problem/Dark moments - Dramatic/tense
  dramatic: 'https://cdn.pixabay.com/audio/2022/03/10/audio_0c4a2c4aea.mp3',
  // Discovery/Breakthrough - Wonder/hopeful
  wonder: 'https://cdn.pixabay.com/audio/2022/05/27/audio_1808fbf07a.mp3',
  // Development/Progress - Building momentum
  progress: 'https://cdn.pixabay.com/audio/2022/03/15/audio_f3d6e91a6e.mp3',
  // Impact/Victory - Triumphant
  triumphant: 'https://cdn.pixabay.com/audio/2022/05/16/audio_d3d4dd7b3b.mp3',
  // Legacy/Reflection - Reflective/peaceful
  reflective: 'https://cdn.pixabay.com/audio/2022/08/31/audio_419263719a.mp3',
};

// Map sections to music moods for penicillin presentation
const SECTION_MUSIC_MAP: Record<number, keyof typeof MUSIC_TRACKS> = {
  0: 'inspiring',    // Title - Inspiring opening
  1: 'dramatic',     // Problem - Dark, dramatic
  2: 'wonder',       // Discovery - Sense of wonder
  3: 'progress',     // Development - Building progress
  4: 'triumphant',   // Breakthrough - Victory moment
  5: 'triumphant',   // Impact - Triumphant success
  6: 'reflective',   // Legacy - Reflective ending
};

export default function BackgroundMusic({ currentSection, isPlaying }: BackgroundMusicProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [currentTrack, setCurrentTrack] = useState<string>('');
  const [volume, setVolume] = useState(0.3); // Keep background music subtle
  const fadeIntervalRef = useRef<NodeJS.Timeout | null>(null);

  // Initialize audio element
  useEffect(() => {
    audioRef.current = new Audio();
    audioRef.current.loop = true;
    audioRef.current.volume = 0;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
      if (fadeIntervalRef.current) {
        clearInterval(fadeIntervalRef.current);
      }
    };
  }, []);

  // Fade audio in/out
  const fadeAudio = (targetVolume: number, duration: number = 1000) => {
    if (!audioRef.current) return;

    const steps = 20;
    const stepDuration = duration / steps;
    const volumeStep = (targetVolume - audioRef.current.volume) / steps;

    if (fadeIntervalRef.current) {
      clearInterval(fadeIntervalRef.current);
    }

    let currentStep = 0;
    fadeIntervalRef.current = setInterval(() => {
      if (!audioRef.current || currentStep >= steps) {
        if (fadeIntervalRef.current) {
          clearInterval(fadeIntervalRef.current);
        }
        return;
      }
      audioRef.current.volume = Math.max(0, Math.min(1, audioRef.current.volume + volumeStep));
      currentStep++;
    }, stepDuration);
  };

  // Handle section changes - crossfade to new track
  useEffect(() => {
    if (!audioRef.current) return;

    const mood = SECTION_MUSIC_MAP[currentSection] || 'inspiring';
    const newTrack = MUSIC_TRACKS[mood];

    if (newTrack !== currentTrack) {
      // Fade out current track
      fadeAudio(0, 500);

      setTimeout(() => {
        if (audioRef.current) {
          audioRef.current.src = newTrack;
          audioRef.current.load();
          
          if (isPlaying) {
            audioRef.current.play().then(() => {
              fadeAudio(volume, 1000);
            }).catch(console.error);
          }
          
          setCurrentTrack(newTrack);
        }
      }, 500);
    }
  }, [currentSection, currentTrack, isPlaying, volume]);

  // Handle play/pause
  useEffect(() => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.play().then(() => {
        fadeAudio(volume, 1000);
      }).catch(console.error);
    } else {
      fadeAudio(0, 500);
      setTimeout(() => {
        audioRef.current?.pause();
      }, 500);
    }
  }, [isPlaying, volume]);

  return null; // Audio component doesn't render anything visible
}

// Export music URLs for video export script
export const PENICILLIN_MUSIC_TRACKS = MUSIC_TRACKS;
export const PENICILLIN_SECTION_MUSIC = SECTION_MUSIC_MAP;
