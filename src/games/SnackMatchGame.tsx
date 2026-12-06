import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSuccessChime } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';

interface PairDef {
  animal: ArtItemId;
  snack: ArtItemId;
}

const ALL_PAIRS: PairDef[] = [
  { animal: 'bunny', snack: 'carrot' },
  { animal: 'dog', snack: 'bone' },
  { animal: 'cat', snack: 'fish' },
  { animal: 'bear', snack: 'strawberry' },
  { animal: 'frog', snack: 'apple' },
];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const SnackMatchGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 6;
  const pairCount = ageLevel === 1 ? 3 : ageLevel === 2 ? 4 : 5;
  const [round, setRound] = useState(0);
  const [nudgeSnack, setNudgeSnack] = useState<ArtItemId | null>(null);

  const activePairs = useMemo(() => ALL_PAIRS.slice(0, pairCount), [pairCount]);

  const currentCustomer = useMemo(() => {
    return activePairs[Math.floor(Math.random() * activePairs.length)]!;
  }, [round, activePairs]);

  const handleServe = (snack: ArtItemId) => {
    if (snack === currentCustomer.snack) {
      playSuccessChime();
      const next = round + 1;
      onProgress(next, totalRounds);
      if (next >= totalRounds) {
        onComplete(3);
      } else {
        setNudgeSnack(null);
        setRound(next);
      }
    } else {
      playGentleNudge();
      setNudgeSnack(snack);
      setTimeout(() => setNudgeSnack(null), 500);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-6">
      {/* Menu Legend */}
      <div className="w-full bg-white rounded-3xl border-3 border-amber-200 p-3 shadow-xs">
        <p className="text-xs font-extrabold text-amber-800 text-center mb-2">
          {lang === 'zh-TW' ? '📋 點心菜單對照表' : '📋 Snack Menu'}
        </p>
        <div className="flex flex-wrap justify-center gap-3">
          {activePairs.map((p) => (
            <div
              key={p.animal}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-2xl bg-amber-50 border border-amber-200"
            >
              <OriginalArt id={p.animal} size={36} />
              <span className="font-bold text-amber-700">→</span>
              <OriginalArt id={p.snack} size={36} />
            </div>
          ))}
        </div>
      </div>

      {/* Customer */}
      <div className="flex flex-col items-center gap-2 bg-white px-8 py-5 rounded-3xl border-4 border-orange-200 shadow-sm">
        <span className="text-sm font-bold text-slate-500">
          {lang === 'zh-TW' ? '這位客人想吃什麼點心？' : 'What snack does this friend want?'}
        </span>
        <div className="animate-float-slow">
          <OriginalArt id={currentCustomer.animal} size={88} />
        </div>
      </div>

      {/* Snack Buttons */}
      <div className="flex flex-wrap justify-center gap-4">
        {activePairs.map((p) => (
          <button
            key={p.snack}
            type="button"
            onClick={() => handleServe(p.snack)}
            className={`w-24 h-24 rounded-3xl bg-white border-4 flex items-center justify-center transition active:scale-95 cursor-pointer shadow-sm ${
              nudgeSnack === p.snack
                ? 'border-amber-300 bg-amber-50'
                : 'border-slate-200 hover:border-amber-400'
            }`}
          >
            <OriginalArt id={p.snack} size={58} />
          </button>
        ))}
      </div>
    </div>
  );
};
