import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playPopSound, playSuccessChime } from '../core/audio';
import { shuffle } from '../core/random';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

const ANIMALS: ArtItemId[] = ['bunny', 'cat', 'dog', 'bear', 'frog', 'butterfly'];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const PeekabooBushGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 4;
  const bushCount = ageLevel === 1 ? 3 : ageLevel === 2 ? 4 : 6;

  const [round, setRound] = useState(0);
  const [openedBushes, setOpenedBushes] = useState<Set<number>>(new Set());
  const [dragOffset, setDragOffset] = useState<{ idx: number; dx: number } | null>(null);
  const [startX, setStartX] = useState<number>(0);

  const { bushes, target } = useMemo(() => {
    const chosen = shuffle(ANIMALS).slice(0, bushCount);
    const targetPet = chosen[Math.floor(Math.random() * chosen.length)]!;
    return { bushes: chosen, target: targetPet };
  }, [round, bushCount]);

  const openBush = (idx: number, pet: ArtItemId) => {
    if (openedBushes.has(idx)) return;
    const next = new Set(openedBushes);
    next.add(idx);
    setOpenedBushes(next);

    if (pet === target) {
      playSuccessChime();
      const nextRound = round + 1;
      onProgress(nextRound, totalRounds);
      if (nextRound >= totalRounds) {
        setTimeout(() => onComplete(3), 500);
      } else {
        setTimeout(() => {
          setOpenedBushes(new Set());
          setRound(nextRound);
        }, 700);
      }
    } else {
      playGentleNudge();
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-5">
      <div className="flex items-center gap-3 bg-white px-5 py-3 rounded-3xl border-3 border-lime-300 shadow-xs">
        <span className="font-extrabold text-slate-700 text-base sm:text-lg">
          {lang === 'zh-TW' ? '誰躲在草叢後面？找到：' : 'Who is hiding? Find:'}
        </span>
        <div className="p-1.5 rounded-2xl bg-lime-50 border border-lime-200 animate-float-slow">
          <OriginalArt id={target} size={54} />
        </div>
      </div>

      <GhostHandHint
        mode="slide"
        label={lang === 'zh-TW' ? '把草叢往旁邊拉開看看！' : 'Slide the bush aside to peek!'}
      />

      <div className={`grid ${bushCount <= 4 ? 'grid-cols-2' : 'grid-cols-3'} gap-5 w-full max-w-lg`}>
        {bushes.map((pet, idx) => {
          const isOpened = openedBushes.has(idx);
          const isTarget = pet === target;
          const dx = dragOffset?.idx === idx ? dragOffset.dx : 0;

          return (
            <div
              key={`${round}-${idx}`}
              className="relative h-32 sm:h-36 rounded-3xl bg-gradient-to-b from-sky-50 to-emerald-50 border-3 border-lime-200 overflow-hidden flex items-center justify-center shadow-xs"
            >
              {/* Peeking Animal Behind Bush */}
              <div
                className={`transition-all duration-300 ${
                  isOpened
                    ? isTarget
                      ? 'scale-115 translate-y-0'
                      : 'scale-95 opacity-70 translate-y-0'
                    : ageLevel === 1
                    ? '-translate-y-3'
                    : '-translate-y-4 scale-90'
                }`}
              >
                <OriginalArt id={pet} size={76} />
              </div>

              {/* Draggable Bush Cover */}
              <div
                onPointerDown={(e) => {
                  if (isOpened) return;
                  e.currentTarget.setPointerCapture(e.pointerId);
                  setStartX(e.clientX);
                  setDragOffset({ idx, dx: 0 });
                }}
                onPointerMove={(e) => {
                  if (dragOffset?.idx !== idx) return;
                  const delta = e.clientX - startX;
                  setDragOffset({ idx, dx: delta });
                  if (Math.abs(delta) > 36) {
                    setDragOffset(null);
                    playPopSound();
                    openBush(idx, pet);
                  }
                }}
                onPointerUp={() => {
                  if (dragOffset?.idx === idx) {
                    // Also allow gentle tap for 3-year-olds if they just tap instead of sliding
                    if (Math.abs(dragOffset.dx) < 8) {
                      playPopSound();
                      openBush(idx, pet);
                    }
                    setDragOffset(null);
                  }
                }}
                style={{
                  transform: isOpened
                    ? 'translateX(120%) rotate(12deg)'
                    : `translateX(${dx}px)`,
                }}
                className={`absolute inset-x-2 bottom-1 h-22 rounded-t-[44px] rounded-b-2xl bg-gradient-to-b from-lime-400 to-emerald-600 border-3 border-emerald-700 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing shadow-md transition-transform ${
                  isOpened ? 'opacity-0 pointer-events-none duration-300' : 'duration-75'
                }`}
              >
                <span className="text-2xl pointer-events-none">🌿</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
