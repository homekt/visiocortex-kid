import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSuccessChime } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';

const TRAIN_POOL: ArtItemId[] = ['cat', 'dog', 'apple', 'star', 'bunny'];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const MemoryTrainGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalCars = ageLevel === 1 ? 6 : 8;
  const [step, setStep] = useState(0);
  const [nudge, setNudge] = useState(false);

  // Pre-generate a sequence of train cars with ~45% 1-back matches
  const sequence = useMemo<ArtItemId[]>(() => {
    const arr: ArtItemId[] = [TRAIN_POOL[0]!];
    for (let i = 1; i < totalCars; i += 1) {
      const shouldMatch = Math.random() < 0.45;
      if (shouldMatch) {
        arr.push(arr[i - 1]!);
      } else {
        const others = TRAIN_POOL.filter((item) => item !== arr[i - 1]);
        arr.push(others[Math.floor(Math.random() * others.length)]!);
      }
    }
    return arr;
  }, [totalCars]);

  const currentCar = sequence[step]!;
  const isFirst = step === 0;
  const isMatch = step > 0 && sequence[step] === sequence[step - 1];

  const advance = () => {
    const next = step + 1;
    onProgress(next, totalCars);
    if (next >= totalCars) {
      onComplete(3);
    } else {
      setNudge(false);
      setStep(next);
    }
  };

  const handleChoice = (saySame: boolean) => {
    if (saySame === isMatch) {
      playSuccessChime();
      advance();
    } else {
      playGentleNudge();
      setNudge(true);
      setTimeout(() => setNudge(false), 600);
    }
  };

  return (
    <div className="w-full max-w-lg flex flex-col items-center gap-6">
      <div className="px-5 py-2.5 rounded-2xl bg-pink-100 text-pink-900 font-extrabold text-center">
        {isFirst
          ? lang === 'zh-TW'
            ? '🚂 第一節車廂來囉！先記住它是誰～'
            : '🚂 First train car! Remember who is inside!'
          : lang === 'zh-TW'
          ? '🔔 跟「剛才上一節」車廂一樣嗎？'
          : '🔔 Is it the SAME as the car right before?'}
      </div>

      <div className="relative bg-white rounded-3xl border-4 border-pink-300 px-10 py-8 flex flex-col items-center shadow-md">
        <span className="text-xs font-bold text-pink-500 mb-2">
          {lang === 'zh-TW' ? `第 ${step + 1} 節車廂` : `Car #${step + 1}`}
        </span>
        <OriginalArt id={currentCar} size={104} />
        <div className="flex gap-12 mt-3">
          <div className="w-7 h-7 rounded-full bg-slate-700 border-4 border-slate-400" />
          <div className="w-7 h-7 rounded-full bg-slate-700 border-4 border-slate-400" />
        </div>
      </div>

      {nudge && (
        <p className="text-sm font-bold text-amber-700 bg-amber-100 px-4 py-1.5 rounded-full">
          {lang === 'zh-TW' ? '再回想一下剛才上一節是什麼喔！' : 'Think back to the car right before!'}
        </p>
      )}

      {isFirst ? (
        <button
          type="button"
          onClick={() => {
            playSuccessChime();
            advance();
          }}
          className="px-8 py-4 rounded-3xl bg-pink-500 hover:bg-pink-600 active:scale-95 text-white font-extrabold text-xl cursor-pointer shadow-sm"
        >
          {lang === 'zh-TW' ? '記住了！下一節 👉' : 'Got it! Next Car 👉'}
        </button>
      ) : (
        <div className="grid grid-cols-2 gap-5 w-full max-w-sm">
          <button
            type="button"
            onClick={() => handleChoice(true)}
            className="py-5 rounded-3xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-xl cursor-pointer shadow-sm"
          >
            🔔 {lang === 'zh-TW' ? '一樣！' : 'Same!'}
          </button>
          <button
            type="button"
            onClick={() => handleChoice(false)}
            className="py-5 rounded-3xl bg-sky-500 hover:bg-sky-600 active:scale-95 text-white font-extrabold text-xl cursor-pointer shadow-sm"
          >
            🚂 {lang === 'zh-TW' ? '不一樣' : 'Different'}
          </button>
        </div>
      )}
    </div>
  );
};
