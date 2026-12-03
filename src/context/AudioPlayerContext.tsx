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

function resolveAudioUrl(url?: string): string | undefined {
  if (!url) return undefined;
  if (/^https?:\/\//i.test(url)) return url;
  const base = import.meta.env.BASE_URL || '/';
  const clean = url.replace(/^\/+/, '');
  return `${base}${clean}`;
}

export function AudioPlayerProvider({ children }: { children: React.ReactNode }) {
  const { getBookProgress, updateBookProgress } = useLearningProgress();
  const [currentBook, setCurrentBook] = useState<ContentItem>(SEED_BOOKS[0]);
  const [trackType, setTrackTypeState] = useState<AudioTrackType>('english');
  const [chapterIndex, setChapterIndexState] = useState<number>(0);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentTime, setCurrentTime] = useState<number>(0);
  const [duration, setDuration] = useState<number>(SEED_BOOKS[0].audioDurationSeconds || 30);
  const [playbackRate, setPlaybackRateState] = useState<PlaybackSpeed>(1);
  const [voiceNarrationEnabled, setVoiceNarrationEnabled] = useState<boolean>(true);

  const audioElRef = useRef<HTMLAudioElement | null>(null);
  const activeUrlRef = useRef<string | undefined>(undefined);

  const getTrackUrl = (book: ContentItem, track: AudioTrackType) => {
    const raw =
      track === 'english'
        ? book.audioUrl
        : book.bilingualAudioUrl || book.audioUrl;
    return resolveAudioUrl(raw);
  };

  const stopAll = () => {
    if (audioElRef.current) {
      audioElRef.current.pause();
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
  };

  const ensureAudioElement = () => {
    if (!audioElRef.current && typeof Audio !== 'undefined') {
      const el = new Audio();
      el.preload = 'metadata';
      el.addEventListener('loadedmetadata', () => {
        if (Number.isFinite(el.duration) && el.duration > 0) {
          setDuration(el.duration);
        }
      });
      el.addEventListener('timeupdate', () => {
        setCurrentTime(el.currentTime);
      });
      el.addEventListener('ended', () => {
        setIsPlaying(false);
        setCurrentTime(el.duration || 0);
      });
      audioElRef.current = el;
    }
    return audioElRef.current;
  };

  const startPlayback = (
    book: ContentItem,
    track: AudioTrackType,
    chIdx: number,
    rate: PlaybackSpeed,
    startSeconds?: number
  ) => {
    const url = getTrackUrl(book, track);
    if (url) {
      if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
      const el = ensureAudioElement();
      if (!el) return;
      if (activeUrlRef.current !== url) {
        el.src = url;
        activeUrlRef.current = url;
        el.load();
      }
      el.playbackRate = rate;
      if (typeof startSeconds === 'number' && Number.isFinite(startSeconds)) {
        el.currentTime = startSeconds;
      }
      el.play()
        .then(() => setIsPlaying(true))
        .catch(() => setIsPlaying(false));
      return;
    }

    // Fallback for newly created titles without an uploaded MP3
    stopAll();
    const fallbackDur =
      track === 'english'
        ? book.audioDurationSeconds || 30
        : book.bilingualDurationSeconds || 30;
    setDuration(fallbackDur);
    if (typeof startSeconds === 'number') setCurrentTime(startSeconds);
    setIsPlaying(true);

    if (voiceNarrationEnabled && typeof window !== 'undefined' && 'speechSynthesis' in window) {
      const chapter = book.chapters[chIdx] || book.chapters[0];
      if (!chapter) return;
      const text =
        track === 'english'
          ? `${book.title}. ${chapter.englishTranscript}`
          : chapter.bilingualTeachingNotes.scriptEnFa;
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.lang = 'en-US';
      utterance.rate = rate;
      window.speechSynthesis.speak(utterance);
    }
  };

  // Fallback timer ONLY when playing a title without a real MP3 URL
  useEffect(() => {
    const url = getTrackUrl(currentBook, trackType);
    if (!isPlaying || url) return;
    const timer = window.setInterval(() => {
      setCurrentTime((prev) => {
        const next = prev + 0.5 * playbackRate;
        if (next >= duration) {
          setIsPlaying(false);
          stopAll();
          return duration;
        }
        return next;
      });
    }, 500);
    return () => window.clearInterval(timer);
  }, [isPlaying, playbackRate, duration, currentBook, trackType]);

  // Persist independent progress for English audio vs Bilingual teaching audio
  useEffect(() => {
    if (currentTime <= 0 || duration <= 0) return;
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
  }, [Math.floor(currentTime / 2), currentBook.id, trackType]);

  const playBook = (book: ContentItem, track: AudioTrackType = 'english', chIdx = 0) => {
    const isSame = book.id === currentBook.id && track === trackType && chIdx === chapterIndex;
    setCurrentBook(book);
    setTrackTypeState(track);
    setChapterIndexState(chIdx);
    const defaultDur =
      track === 'english'
        ? book.audioDurationSeconds || 30
        : book.bilingualDurationSeconds || 30;
    setDuration(defaultDur);

    let startPos: number | undefined = undefined;
    if (!isSame) {
      const saved = getBookProgress(book.id);
      const savedPos =
        track === 'english' ? saved.audioPositionSeconds : saved.teachingPositionSeconds;
      startPos = savedPos && savedPos < defaultDur - 2 ? savedPos : 0;
      setCurrentTime(startPos);
    }
    startPlayback(book, track, chIdx, playbackRate, startPos);
  };

  const togglePlay = () => {
    if (isPlaying) {
      setIsPlaying(false);
      stopAll();
    } else {
      startPlayback(currentBook, trackType, chapterIndex, playbackRate);
    }
  };

  const pause = () => {
    setIsPlaying(false);
    stopAll();
  };

  const seek = (seconds: number) => {
    const clamped = Math.max(0, Math.min(duration, seconds));
    setCurrentTime(clamped);
    if (audioElRef.current && activeUrlRef.current) {
      audioElRef.current.currentTime = clamped;
    }
  };

  const skip = (deltaSeconds: number) => {
    const base =
      audioElRef.current && activeUrlRef.current ? audioElRef.current.currentTime : currentTime;
    seek(base + deltaSeconds);
  };

  const setPlaybackRate = (rate: PlaybackSpeed) => {
    setPlaybackRateState(rate);
    if (audioElRef.current) {
      audioElRef.current.playbackRate = rate;
    }
  };

  const cyclePlaybackRate = () => {
    const idx = PLAYBACK_SPEEDS.indexOf(playbackRate);
    const next = PLAYBACK_SPEEDS[(idx + 1) % PLAYBACK_SPEEDS.length];
    setPlaybackRate(next);
  };

  const setTrackType = (track: AudioTrackType) => {
    setTrackTypeState(track);
    const defaultDur =
      track === 'english'
        ? currentBook.audioDurationSeconds || 30
        : currentBook.bilingualDurationSeconds || 30;
    setDuration(defaultDur);
    setCurrentTime(0);
    if (isPlaying) {
      startPlayback(currentBook, track, chapterIndex, playbackRate, 0);
    } else {
      activeUrlRef.current = undefined;
    }
  };

  const setChapterIndex = (idx: number) => {
    setChapterIndexState(idx);
    setCurrentTime(0);
    if (isPlaying) {
      startPlayback(currentBook, trackType, idx, playbackRate, 0);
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
