import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { shuffle } from '../core/random';
import { playGentleNudge, playSuccessChime } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';

const POOL: ArtItemId[] = [
  'cat',
  'dog',
  'bunny',
  'bear',
  'frog',
  'apple',
  'banana',
  'strawberry',
  'star',
  'fish',
  'carrot',
  'flower',
  'butterfly',
  'sun',
  'moon',
  'bone',
];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const AnimalHuntGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 5;
  const gridCount = ageLevel === 1 ? 4 : ageLevel === 2 ? 6 : 9;
  const colsClass = ageLevel === 1 ? 'grid-cols-2' : 'grid-cols-3';

  const [round, setRound] = useState(0);
  const [nudgeId, setNudgeId] = useState<ArtItemId | null>(null);

  const { board, target } = useMemo(() => {
    const chosen = shuffle(POOL).slice(0, gridCount);
    const targetItem = chosen[Math.floor(Math.random() * chosen.length)]!;
    return { board: chosen, target: targetItem };
  }, [round, gridCount]);

  const handleTap = (item: ArtItemId) => {
    if (item === target) {
      playSuccessChime();
      const next = round + 1;
      onProgress(next, totalRounds);
      if (next >= totalRounds) {
        onComplete(3);
      } else {
        setNudgeId(null);
        setRound(next);
      }
    } else {
      playGentleNudge();
      setNudgeId(item);
      setTimeout(() => setNudgeId(null), 500);
    }
  };

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-6">
      <div className="flex items-center gap-4 bg-white px-6 py-4 rounded-3xl border-3 border-orange-200 shadow-xs">
        <span className="text-lg sm:text-xl font-extrabold text-slate-700">
          {lang === 'zh-TW' ? '請找出：' : 'Find:'}
        </span>
        <div className="p-2 rounded-2xl bg-orange-50 border border-orange-200 animate-float-slow">
          <OriginalArt id={target} size={64} />
        </div>
      </div>

      <div className={`grid ${colsClass} gap-4 w-full max-w-md`}>
        {board.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => handleTap(item)}
            className={`aspect-square rounded-3xl bg-white border-4 flex items-center justify-center transition active:scale-95 cursor-pointer shadow-xs ${
              nudgeId === item
                ? 'border-amber-300 bg-amber-50 scale-95'
                : 'border-slate-200 hover:border-orange-300'
            }`}
          >
            <OriginalArt id={item} size={ageLevel === 1 ? 84 : 68} />
          </button>
        ))}
      </div>
    </div>
  );
};
