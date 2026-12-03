import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import { SEED_BOOKS } from '../data/seed';
import type { AudioTrackType, ContentItem } from '../types/domain';
import { useLearningProgress } from './LearningProgressContext';

export const PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 2] as const;
export type PlaybackSpeed = (typeof PLAYBACK_SPEEDS)[number];

interface AudioPlayerContextValue {
  currentBook: ContentItem;
  trackType: AudioTrackType;
  chapterIndex: number;
  isPlaying: boolean;
  currentTime: number;
  duration: number;
  playbackRate: PlaybackSpeed;
  voiceNarrationEnabled: boolean;
  playBook: (book: ContentItem, track?: AudioTrackType, chapterIdx?: number) => void;
  togglePlay: () => void;
  pause: () => void;
  seek: (seconds: number) => void;
  skip: (deltaSeconds: number) => void;
  setPlaybackRate: (rate: PlaybackSpeed) => void;
  cyclePlaybackRate: () => void;
  setTrackType: (track: AudioTrackType) => void;
  setChapterIndex: (idx: number) => void;
  setVoiceNarrationEnabled: (enabled: boolean) => void;
}

const AudioPlayerContext = createContext<AudioPlayerContextValue | null>(null);

export function formatTime(totalSeconds: number): string {
  const s = Math.max(0, Math.floor(totalSeconds));
  const mins = Math.floor(s / 60);
  const secs = s % 60;
  return `${mins}:${secs.toString().padStart(2, '0')}`;
}

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const { getBookProgress, updateBookProgress } = useLearningProgress();
  const [currentBook, setCurrentBook] = useState<ContentItem>(SEED_BOOKS[0]);
  const [trackType, setTrackTypeState] = useState<AudioTrackType>('english');
  const [chapterIndex, setChapterIndexState] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(() => {
    const p = getBookProgress(SEED_BOOKS[0].id);
    return p.audioPositionSeconds || 0;
  });
  const [playbackRate, setPlaybackRateState] = useState<PlaybackSpeed>(1);
  const [voiceNarrationEnabled, setVoiceNarrationEnabled] = useState<boolean>(true);

  const audioElRef = useRef<HTMLAudioElement | null>(null);

  const duration =
    trackType === 'english'
      ? currentBook.audioDurationSeconds || 180
      : currentBook.bilingualDurationSeconds || 150;

  const stopSpeech = () => {
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
  };

  const startNarration = (book: ContentItem, track: AudioTrackType, chIdx: number, rate: PlaybackSpeed) => {
    stopSpeech();
    const url = track === 'english' ? book.audioUrl : book.bilingualAudioUrl;
    if (url) {
      const el = new Audio(url);
      el.playbackRate = rate;
      audioElRef.current = el;
      el.play().catch(() => {});
      return;
    }

    if (!voiceNarrationEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) {
      return;
    }

    const chapter = book.chapters[chIdx] || book.chapters[0];
    if (!chapter) return;
    const text =
      track === 'english'
        ? `${book.title}. Chapter ${chapter.number}: ${chapter.title}. ${chapter.englishTranscript}`
        : chapter.bilingualTeachingNotes.scriptEnFa;
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'en-US';
    utterance.rate = rate;
    window.speechSynthesis.speak(utterance);
  };

  // Timer progression while playing
  useEffect(() => {
    if (!isPlaying) return;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.5 * playbackRate;
        if (next >= duration) {
          setIsPlaying(false);
          stopSpeech();
          return duration;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackRate, duration]);

  // Persist independent progress for English audio vs Bilingual teaching audio
  useEffect(() => {
    const pct = Math.min(100, Math.round((currentTime / Math.max(1, duration)) * 100));
    if (trackType === 'english') {
      updateBookProgress(currentBook.id, {
        audioPercent: pct,
        audioPositionSeconds: Math.round(currentTime),
      });
    } else {
      updateBookProgress(currentBook.id, {
        teachingPercent: pct,
        teachingPositionSeconds: Math.round(currentTime),
      });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [Math.floor(currentTime / 3), currentBook.id, trackType]);

  const playBook = (book: ContentItem, track: AudioTrackType = 'english', chIdx = 0) => {
    const isSame = book.id === currentBook.id && track === trackType && chIdx === chapterIndex;
    setCurrentBook(book);
    setTrackTypeState(track);
    setChapterIndexState(chIdx);
    if (!isSame) {
      const saved = getBookProgress(book.id);
      const startPos =
        track === 'english'
          ? Math.min(saved.audioPositionSeconds || 0, (book.audioDurationSeconds || 180) - 5)
          : Math.min(saved.teachingPositionSeconds || 0, (book.bilingualDurationSeconds || 150) - 5);
      setCurrentTime(Math.max(0, startPos));
    }
    setIsPlaying(true);
    startNarration(book, track, chIdx, playbackRate);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopSpeech();
    } else {
      setIsPlaying(true);
      startNarration(currentBook, trackType, chapterIndex, playbackRate);
    }
  };

  const pause = () => {
    setIsPlaying(false);
    stopSpeech();
  };

  const seek = (seconds: number) => {
    setCurrentTime(Math.max(0, Math.min(duration, seconds)));
  };

  const skip = (deltaSeconds: number) => {
    setCurrentTime((prev) => Math.max(0, Math.min(duration, prev + deltaSeconds)));
  };

  const setPlaybackRate = (rate: PlaybackSpeed) => {
    setPlaybackRateState(rate);
    if (audioElRef.current) {
      audioElRef.current.playbackRate = rate;
    }
    if (isPlaying) {
      startNarration(currentBook, trackType, chapterIndex, rate);
    }
  };

  const cyclePlaybackRate = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(playbackRate);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    setPlaybackRate(next);
  };

  const setTrackType = (track: AudioTrackType) => {
    setTrackTypeState(track);
    const saved = getBookProgress(currentBook.id);
    const pos = track === 'english' ? saved.audioPositionSeconds : saved.teachingPositionSeconds;
    setCurrentTime(pos || 0);
    if (isPlaying) {
      startNarration(currentBook, track, chapterIndex, playbackRate);
    }
  };

  const setChapterIndex = (idx: number) => {
    setChapterIndexState(idx);
    setCurrentTime(0);
    if (isPlaying) {
      startNarration(currentBook, trackType, idx, playbackRate);
    }
  };

  return (
    <AudioPlayerContext.Provider
      value={{
        currentBook,
        trackType,
        chapterIndex,
        isPlaying,
        currentTime,
        duration,
        playbackRate,
        voiceNarrationEnabled,
        playBook,
        togglePlay,
        pause,
        seek,
        skip,
        setPlaybackRate,
        cyclePlaybackRate,
        setTrackType,
        setChapterIndex,
        setVoiceNarrationEnabled,
      }}
    >
      {children}
    </AudioPlayerContext.Provider>
  );
}

export function useAudioPlayer() {
  const ctx = useContext(AudioPlayerContext);
  if (!ctx) throw new Error('useAudioPlayer must be used within AudioPlayerProvider');
  return ctx;
}
