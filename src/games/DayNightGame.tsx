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

export const DayNightGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = ageLevel === 1 ? 6 : 8;
  const [round, setRound] = useState(0);
  const [nudge, setNudge] = useState(false);

  const promptCard = useMemo<'sun' | 'moon'>(() => {
    return Math.random() > 0.5 ? 'sun' : 'moon';
  }, [round]);

  // Opposite rule: See Sun -> tap Moon; See Moon -> tap Sun
  const expectedAnswer: 'sun' | 'moon' = promptCard === 'sun' ? 'moon' : 'sun';

  const handleChoice = (choice: 'sun' | 'moon') => {
    if (choice === expectedAnswer) {
      playSuccessChime();
      const next = round + 1;
      onProgress(next, totalRounds);
      if (next >= totalRounds) {
        onComplete(3);
      } else {
        setNudge(false);
        setRound(next);
      }
    } else {
      playGentleNudge();
      setNudge(true);
      setTimeout(() => setNudge(false), 600);
    }
  };

  return (
    <div className="w-full max-w-lg flex flex-col items-center gap-6">
      <div className="px-5 py-2.5 rounded-2xl bg-violet-100 text-violet-900 font-extrabold text-center">
        {lang === 'zh-TW'
          ? '相反魔法！看到 ☀️ 要點 🌙，看到 🌙 要點 ☀️'
          : 'Opposite Magic! See ☀️ tap 🌙, see 🌙 tap ☀️'}
      </div>

      <div
        className={`w-48 h-48 rounded-3xl border-4 flex flex-col items-center justify-center shadow-md transition ${
          promptCard === 'sun'
            ? 'bg-amber-50 border-amber-300'
            : 'bg-indigo-950 border-indigo-400'
        }`}
      >
        <OriginalArt id={promptCard} size={110} />
      </div>

      {nudge && (
        <p className="text-sm font-bold text-amber-700 bg-amber-100 px-4 py-1.5 rounded-full">
          {lang === 'zh-TW' ? '再想一下～要選相反的那一個喔！' : 'Try the opposite one!'}
        </p>
      )}

      <div className="grid grid-cols-2 gap-6 w-full max-w-sm">
        <button
          type="button"
          onClick={() => handleChoice('sun')}
          className="py-6 rounded-3xl bg-amber-100 hover:bg-amber-200 active:scale-95 border-4 border-amber-300 flex flex-col items-center gap-2 cursor-pointer shadow-sm"
        >
          <OriginalArt id="sun" size={64} />
          <span className="font-extrabold text-amber-900 text-lg">
            {lang === 'zh-TW' ? '太陽' : 'Sun'}
          </span>
        </button>

        <button
          type="button"
          onClick={() => handleChoice('moon')}
          className="py-6 rounded-3xl bg-indigo-900 hover:bg-indigo-800 active:scale-95 border-4 border-indigo-400 flex flex-col items-center gap-2 cursor-pointer shadow-sm"
        >
          <OriginalArt id="moon" size={64} />
          <span className="font-extrabold text-indigo-100 text-lg">
            {lang === 'zh-TW' ? '月亮' : 'Moon'}
          </span>
        </button>
      </div>
    </div>
  );
};
