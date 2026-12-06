import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSuccessChime } from '../core/audio';
import { OriginalArt } from '../components/OriginalArt';

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

type Dir = 'left' | 'right';

export const FishDirectionGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = ageLevel === 1 ? 6 : 8;
  const [round, setRound] = useState(0);
  const [hint, setHint] = useState(false);

  const { centerDir, flankDir } = useMemo<{ centerDir: Dir; flankDir: Dir }>(() => {
    const center: Dir = Math.random() > 0.5 ? 'left' : 'right';
    // Age 1 mostly congruent, Age 2-3 mix congruent & incongruent
    const incongruent = ageLevel === 1 ? Math.random() > 0.7 : Math.random() > 0.45;
    const flank: Dir = incongruent ? (center === 'left' ? 'right' : 'left') : center;
    return { centerDir: center, flankDir: flank };
  }, [round, ageLevel]);

  const handleAnswer = (dir: Dir) => {
    if (dir === centerDir) {
      playSuccessChime();
      const next = round + 1;
      onProgress(next, totalRounds);
      if (next >= totalRounds) {
        onComplete(3);
      } else {
        setHint(false);
        setRound(next);
      }
    } else {
      playGentleNudge();
      setHint(true);
      setTimeout(() => setHint(false), 600);
    }
  };

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-6">
      <div className="px-5 py-2.5 rounded-2xl bg-cyan-100 text-cyan-900 font-extrabold text-center">
        {lang === 'zh-TW'
          ? '👑 只看中間戴皇冠的小魚往哪邊游！'
          : '👑 Which way is the crowned middle fish swimming?'}
      </div>

      <div className="flex items-center justify-center gap-2 sm:gap-4 bg-gradient-to-b from-cyan-50 to-sky-100 border-4 border-cyan-200 rounded-3xl px-4 py-8 w-full">
        {[0, 1, 2, 3, 4].map((idx) => {
          const isCenter = idx === 2;
          const dir = isCenter ? centerDir : flankDir;
          return (
            <div
              key={idx}
              className={`relative flex flex-col items-center ${
                isCenter ? 'scale-125 mx-2' : 'opacity-80'
              }`}
            >
              {isCenter && <span className="text-2xl -mb-2">👑</span>}
              <div style={{ transform: dir === 'left' ? 'scaleX(-1)' : 'scaleX(1)' }}>
                <OriginalArt id="fish" size={isCenter ? 72 : 52} />
              </div>
            </div>
          );
        })}
      </div>

      {hint && (
        <p className="text-sm font-bold text-amber-700 bg-amber-100 px-4 py-1.5 rounded-full">
          {lang === 'zh-TW' ? '記得只看中間戴皇冠的小魚喔！' : 'Look only at the middle crowned fish!'}
        </p>
      )}

      <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
        <button
          type="button"
          onClick={() => handleAnswer('left')}
          className="py-5 rounded-3xl bg-white hover:bg-cyan-50 active:scale-95 border-4 border-cyan-300 font-extrabold text-2xl text-cyan-800 cursor-pointer shadow-sm"
        >
          ⬅️ {lang === 'zh-TW' ? '左邊' : 'Left'}
        </button>
        <button
          type="button"
          onClick={() => handleAnswer('right')}
          className="py-5 rounded-3xl bg-white hover:bg-cyan-50 active:scale-95 border-4 border-cyan-300 font-extrabold text-2xl text-cyan-800 cursor-pointer shadow-sm"
        >
          {lang === 'zh-TW' ? '右邊' : 'Right'} ➡️
        </button>
      </div>
    </div>
  );
};
