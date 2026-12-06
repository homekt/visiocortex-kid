import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playPopSound, playSuccessChime } from '../core/audio';
import { shuffle } from '../core/random';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

const HIDDEN_PETS: ArtItemId[] = ['cat', 'dog', 'bunny', 'bear', 'frog', 'butterfly', 'fish'];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const CloudWipeGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 4;
  const gridDim = ageLevel === 1 ? 3 : ageLevel === 2 ? 4 : 5;
  const totalCells = gridDim * gridDim;

  const [round, setRound] = useState(0);
  const [wiped, setWiped] = useState<Set<number>>(new Set());
  const [isSwiping, setIsSwiping] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const secretPet = useMemo(() => shuffle(HIDDEN_PETS)[0]!, [round]);

  const wipeCell = (idx: number) => {
    if (revealed || wiped.has(idx)) return;
    const next = new Set(wiped);
    next.add(idx);
    setWiped(next);
    playPopSound();

    if (next.size >= Math.ceil(totalCells * 0.72)) {
      setRevealed(true);
      playSuccessChime();
    }
  };

  const handleTouchMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isSwiping || revealed) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const cellAttr = el?.getAttribute('data-cloud-idx');
    if (cellAttr !== null && cellAttr !== undefined) {
      wipeCell(Number(cellAttr));
    }
  };

  const handlePetTap = () => {
    if (!revealed) return;
    playSuccessChime();
    const nextRound = round + 1;
    onProgress(nextRound, totalRounds);
    if (nextRound >= totalRounds) {
      onComplete(3);
    } else {
      setWiped(new Set());
      setRevealed(false);
      setRound(nextRound);
    }
  };

  return (
    <div className="w-full max-w-md flex flex-col items-center gap-4">
      <GhostHandHint
        mode="wipe"
        label={
          revealed
            ? lang === 'zh-TW'
              ? '找到了！點一下小動物打招呼 👋'
              : 'Found them! Tap the friend to say hi 👋'
            : lang === 'zh-TW'
            ? '用手指來回擦掉雲朵！'
            : 'Swipe back & forth to wipe the clouds!'
        }
      />

      <div
        onPointerDown={(e) => {
          setIsSwiping(true);
          const el = document.elementFromPoint(e.clientX, e.clientY);
          const attr = el?.getAttribute('data-cloud-idx');
          if (attr) wipeCell(Number(attr));
        }}
        onPointerMove={handleTouchMove}
        onPointerUp={() => setIsSwiping(false)}
        onPointerCancel={() => setIsSwiping(false)}
        className="relative w-72 h-72 sm:w-80 sm:h-80 md:w-96 md:h-96 rounded-3xl bg-gradient-to-b from-sky-100 to-cyan-50 border-4 border-sky-200 overflow-hidden flex items-center justify-center touch-none shadow-inner"
      >
        {/* Hidden Animal */}
        <button
          type="button"
          onClick={handlePetTap}
          className={`transition-transform duration-300 cursor-pointer ${
            revealed ? 'scale-125 animate-float-slow z-20' : 'scale-100'
          }`}
        >
          <OriginalArt id={secretPet} size={136} />
        </button>

        {/* Cloud Cover Grid */}
        {!revealed && (
          <div
            className="absolute inset-0 grid z-10"
            style={{ gridTemplateColumns: `repeat(${gridDim}, minmax(0, 1fr))` }}
          >
            {Array.from({ length: totalCells }).map((_, idx) => {
              const gone = wiped.has(idx);
              return (
                <div
                  key={idx}
                  data-cloud-idx={idx}
                  className={`flex items-center justify-center transition-all duration-200 ${
                    gone ? 'opacity-0 scale-50 pointer-events-none' : 'bg-white/95 border border-sky-100 rounded-full scale-110 shadow-xs'
                  }`}
                >
                  <span className="text-2xl sm:text-3xl pointer-events-none">☁️</span>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
};
