import React, { useMemo, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSuccessChime, playTrainWhistle } from '../core/audio';
import { shuffle } from '../core/random';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

interface PatternDef {
  cars: ArtItemId[];
  answer: ArtItemId;
  choices: ArtItemId[];
}

const PATTERNS_BY_AGE: Record<AgeLevel, PatternDef[]> = {
  1: [
    { cars: ['apple', 'banana', 'apple'], answer: 'banana', choices: ['banana', 'apple'] },
    { cars: ['cat', 'dog', 'cat'], answer: 'dog', choices: ['cat', 'dog'] },
    { cars: ['star', 'moon', 'star'], answer: 'moon', choices: ['moon', 'star'] },
  ],
  2: [
    { cars: ['apple', 'apple', 'strawberry', 'apple', 'apple'], answer: 'strawberry', choices: ['apple', 'strawberry', 'banana'] },
    { cars: ['bunny', 'carrot', 'bunny', 'carrot', 'bunny'], answer: 'carrot', choices: ['bunny', 'carrot', 'bone'] },
    { cars: ['sun', 'flower', 'butterfly', 'sun', 'flower'], answer: 'butterfly', choices: ['sun', 'flower', 'butterfly'] },
  ],
  3: [
    { cars: ['star', 'star', 'moon', 'moon', 'star', 'star', 'moon'], answer: 'moon', choices: ['star', 'moon', 'sun'] },
    { cars: ['cat', 'fish', 'dog', 'cat', 'fish'], answer: 'dog', choices: ['cat', 'fish', 'dog'] },
    { cars: ['apple', 'banana', 'strawberry', 'apple', 'banana'], answer: 'strawberry', choices: ['apple', 'banana', 'strawberry'] },
  ],
};

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const PatternTrainGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const patterns = PATTERNS_BY_AGE[ageLevel];
  const totalRounds = patterns.length;

  const [round, setRound] = useState(0);
  const [solved, setSolved] = useState(false);
  const [draggingArt, setDraggingArt] = useState<ArtItemId | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [nudgeArt, setNudgeArt] = useState<ArtItemId | null>(null);

  const slotRef = useRef<HTMLDivElement | null>(null);
  const current = patterns[round]!;
  const shuffledChoices = useMemo(() => shuffle(current.choices), [current]);

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingArt) return;
    const picked = draggingArt;
    setDraggingArt(null);
    setDragPos(null);

    const rect = slotRef.current?.getBoundingClientRect();
    if (!rect) return;
    const hit =
      e.clientX >= rect.left - 18 &&
      e.clientX <= rect.right + 18 &&
      e.clientY >= rect.top - 18 &&
      e.clientY <= rect.bottom + 18;

    if (!hit) return;

    if (picked === current.answer) {
      setSolved(true);
      playTrainWhistle();
      playSuccessChime();
      const nextRound = round + 1;
      onProgress(nextRound, totalRounds);
      if (nextRound >= totalRounds) {
        setTimeout(() => onComplete(3), 800);
      } else {
        setTimeout(() => {
          setSolved(false);
          setRound(nextRound);
        }, 900);
      }
    } else {
      playGentleNudge();
      setNudgeArt(picked);
      setTimeout(() => setNudgeArt(null), 420);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-6">
      <GhostHandHint
        mode="slide"
        label={lang === 'zh-TW' ? '看看規律，把下一節車廂拖上去！' : 'Spot the rhythm and drag the next car onto the train!'}
      />

      {/* Train Track */}
      <div
        className={`w-full overflow-x-auto pb-2 transition-transform duration-700 ${
          solved ? '-translate-x-6' : ''
        }`}
      >
        <div className="flex items-center justify-center gap-2 min-w-max px-2 py-4 bg-indigo-50/70 rounded-3xl border-4 border-indigo-200">
          <span className="text-3xl sm:text-4xl mr-1">🚂</span>
          {current.cars.map((car, idx) => (
            <div
              key={idx}
              className="w-16 h-16 sm:w-18 sm:h-18 rounded-2xl bg-white border-3 border-indigo-300 flex items-center justify-center shadow-xs"
            >
              <OriginalArt id={car} size={46} />
            </div>
          ))}

          {/* Missing Target Car */}
          <div
            ref={slotRef}
            className={`w-18 h-18 sm:w-20 sm:h-20 rounded-2xl border-4 flex items-center justify-center transition-all ${
              solved
                ? 'bg-emerald-50 border-emerald-400 scale-105'
                : 'bg-amber-50 border-dashed border-amber-400 animate-pulse'
            }`}
          >
            {solved ? (
              <OriginalArt id={current.answer} size={50} />
            ) : (
              <span className="text-2xl font-extrabold text-amber-500">?</span>
            )}
          </div>
        </div>
      </div>

      {/* Platform Choices */}
      <div className="flex flex-wrap justify-center gap-5">
        {shuffledChoices.map((art) => (
          <div
            key={art}
            onPointerDown={(e) => {
              if (solved) return;
              e.currentTarget.setPointerCapture(e.pointerId);
              setDraggingArt(art);
              setDragPos({ x: e.clientX, y: e.clientY });
            }}
            onPointerMove={(e) => {
              if (draggingArt) setDragPos({ x: e.clientX, y: e.clientY });
            }}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`w-24 h-24 rounded-3xl bg-white border-4 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing shadow-sm transition ${
              nudgeArt === art
                ? 'border-amber-400 animate-gentle-wiggle'
                : draggingArt === art
                ? 'opacity-40 border-indigo-400'
                : 'border-indigo-200 hover:scale-105'
            }`}
          >
            <OriginalArt id={art} size={64} />
          </div>
        ))}
      </div>

      {draggingArt && dragPos && (
        <div
          style={{ left: dragPos.x, top: dragPos.y, transform: 'translate(-50%, -50%)' }}
          className="fixed z-50 pointer-events-none scale-115 drop-shadow-xl"
        >
          <OriginalArt id={draggingArt} size={74} />
        </div>
      )}
    </div>
  );
};
