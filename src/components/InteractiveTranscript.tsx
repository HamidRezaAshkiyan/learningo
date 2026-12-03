import { useState } from 'react';
import {
  cleanWord,
  lookupEnglishWord,
  speakPronunciation,
} from '../data/persianDictionary';
import type { DictionaryResult } from '../types/domain';
import { useLearningProgress } from '../context/LearningProgressContext';
import { Icon } from './Icon';

interface InteractiveTranscriptProps {
  text: string;
  bookTitle?: string;
  initialSelectedWord?: string;
  compact?: boolean;
}

export function InteractiveTranscript({
  text,
  bookTitle,
  initialSelectedWord,
  compact = false,
}: InteractiveTranscriptProps) {
  const { saveWord, removeWord, isWordSaved } = useLearningProgress();
  const [selectedWord, setSelectedWord] = useState<string | null>(initialSelectedWord || null);
  const [loading, setLoading] = useState(false);
  const [entry, setEntry] = useState<DictionaryResult | null>(null);

  const handleWordClick = async (token: string) => {
    const cleaned = cleanWord(token);
    if (!cleaned) return;
    setSelectedWord(cleaned);
    setLoading(true);
    const res = await lookupEnglishWord(cleaned);
    setEntry(res);
    setLoading(false);
  };

  const [initialized, setInitialized] = useState(false);
  if (initialSelectedWord && !initialized) {
    setInitialized(true);
    lookupEnglishWord(initialSelectedWord).then((res) => setEntry(res));
  }

  const tokens = text.split(/(\s+)/);
  const saved = entry ? isWordSaved(entry.word) : false;

  return (
    <div className="space-y-4">
      {/* English passage is explicitly LTR for natural reading */}
      <p
        dir="ltr"
        lang="en"
        className={`text-left font-english ${
          compact ? 'text-[15px] leading-7' : 'text-[17px] leading-8'
        } text-light-on-surface`}
      >
        {tokens.map((token, idx) => {
          if (/^\s+$/.test(token)) return <span key={idx}>{token}</span>;
          const cleaned = cleanWord(token);
          if (!cleaned) return <span key={idx}>{token}</span>;
          const isActive = selectedWord === cleaned;
          return (
            <button
              key={idx}
              type="button"
              onClick={() => handleWordClick(token)}
              className={`inline rounded px-0.5 transition-colors duration-state cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
                isActive
                  ? 'bg-light-secondary-container text-light-on-secondary-container font-semibold'
                  : 'hover:bg-light-surface-container-high underline decoration-dotted decoration-light-outline-variant underline-offset-4'
              }`}
            >
              {token}
            </button>
          );
        })}
      </p>

      {/* Compact Dictionary Popup Card (RTL Persian chrome + LTR English word/IPA) */}
      {(loading || entry) && (
        <div
          dir="rtl"
          role="region"
          aria-live="polite"
          aria-label="دیکشنری تعاملی فارسی"
          className="rounded-lg bg-light-surface-container-lowest border border-light-outline-variant p-4 shadow-sm"
        >
          {loading ? (
            <div className="flex items-center gap-2 text-body-md text-light-on-surface-variant">
              <Icon name="translate" className="text-brand-teal animate-pulse" />
              <span>در حال جستجوی واژه «{selectedWord}»…</span>
            </div>
          ) : entry ? (
            <div className="space-y-2.5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-2 flex-wrap" dir="ltr">
                  <h4 className="font-english font-bold text-title-lg text-light-primary capitalize">
                    {entry.word}
                  </h4>
                  {entry.ipa && (
                    <span className="font-mono text-mono-md text-light-on-surface-variant">
                      {entry.ipa}
                    </span>
                  )}
                  <span className="text-label-sm px-2 py-0.5 rounded-full bg-light-surface-container text-light-on-surface-variant">
                    {entry.partOfSpeech}
                  </span>
                </div>

                <div className="flex items-center gap-1.5 shrink-0">
                  <button
                    type="button"
                    onClick={() => speakPronunciation(entry.word, entry.audioUrl)}
                    title="پخش تلفظ واژه"
                    className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-light-surface-container-low hover:bg-light-surface-container text-light-primary text-label-sm transition-colors duration-state"
                  >
                    <Icon name="volume_up" className="text-[18px] text-brand-teal" />
                    <span>تلفظ</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      saved ? removeWord(entry.word) : saveWord(entry, bookTitle)
                    }
                    title={saved ? 'حذف از فلش‌کارت‌ها' : 'ذخیره در فلش‌کارت‌های فارسی'}
                    className={`inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full text-label-sm transition-colors duration-state ${
                      saved
                        ? 'bg-light-secondary-container text-light-on-secondary-container'
                        : 'bg-light-primary text-light-on-primary hover:bg-brand-navy'
                    }`}
                  >
                    <Icon
                      name={saved ? 'bookmark_added' : 'bookmark_add'}
                      filled={saved}
                      className="text-[17px]"
                    />
                    <span>{saved ? 'ذخیره شد' : 'ذخیره'}</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setEntry(null);
                      setSelectedWord(null);
                    }}
                    aria-label="بستن دیکشنری"
                    className="p-1 rounded-full text-light-outline hover:bg-light-surface-container"
                  >
                    <Icon name="close" className="text-[18px]" />
                  </button>
                </div>
              </div>

              {/* Persian Meaning (RTL) */}
              <div className="flex items-center gap-2 flex-wrap rounded-md bg-light-surface-container-low px-3 py-2 border border-light-outline-variant/60">
                <span className="text-label-sm text-light-secondary font-semibold">معنی فارسی:</span>
                <span className="text-[15px] font-semibold text-light-primary">
                  {entry.persian.join('، ')}
                </span>
              </div>

              <p dir="ltr" lang="en" className="text-left font-english text-body-md text-light-on-surface">
                {entry.definition}
              </p>

              {entry.example && (
                <p
                  dir="ltr"
                  lang="en"
                  className="text-left font-english text-body-md italic text-light-on-surface-variant border-l-2 border-brand-teal pl-3"
                >
                  “{entry.example}”
                </p>
              )}
            </div>
          ) : null}
        </div>
      )}
    </div>
  );
}
