import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playPopSound, playSuccessChime } from '../core/audio';
import { OriginalArt } from '../components/OriginalArt';

interface StoneNode {
  index: number;
  label: string;
  x: number; // %
  y: number; // %
}

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

const POSITIONS = [
  { x: 18, y: 74 },
  { x: 38, y: 32 },
  { x: 56, y: 70 },
  { x: 76, y: 28 },
  { x: 84, y: 74 },
  { x: 24, y: 24 },
];

export const PathHomeGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 3;
  const nodeCount = ageLevel === 1 ? 3 : ageLevel === 2 ? 4 : 6;
  const [round, setRound] = useState(0);
  const [nextIndex, setNextIndex] = useState(0);

  const nodes: StoneNode[] = useMemo(() => {
    const shuffledPos = [...POSITIONS].slice(0, nodeCount).sort(() => Math.random() - 0.5);
    return shuffledPos.map((pos, idx) => {
      // Age 3 alternates Flower -> Butterfly -> Flower -> Butterfly (gentle TMT-B intro)
      const label =
        ageLevel === 3
          ? idx % 2 === 0
            ? `🌸${Math.floor(idx / 2) + 1}`
            : `🦋${Math.floor(idx / 2) + 1}`
          : String(idx + 1);
      return { index: idx, label, x: pos.x, y: pos.y };
    });
  }, [round, nodeCount, ageLevel]);

  const handleTap = (node: StoneNode) => {
    if (node.index === nextIndex) {
      playPopSound();
      const updated = nextIndex + 1;
      setNextIndex(updated);

      if (updated >= nodeCount) {
        playSuccessChime();
        const nextRound = round + 1;
        onProgress(nextRound, totalRounds);
        if (nextRound >= totalRounds) {
          onComplete(3);
        } else {
          setTimeout(() => {
            setNextIndex(0);
            setRound(nextRound);
          }, 500);
        }
      }
    } else if (node.index > nextIndex) {
      playGentleNudge();
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-4">
      <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-emerald-100 text-emerald-900 font-extrabold">
        <OriginalArt id="dog" size={36} />
        <span>
          {ageLevel === 3
            ? lang === 'zh-TW'
              ? '照順序交替點：🌸1 → 🦋1 → 🌸2 → 🦋2'
              : 'Alternate in order: 🌸1 → 🦋1 → 🌸2 → 🦋2'
            : lang === 'zh-TW'
            ? `照順序點 1 到 ${nodeCount} 送小狗回家！`
            : `Tap 1 to ${nodeCount} in order to get home!`}
        </span>
      </div>

      <div className="relative w-full h-80 sm:h-96 rounded-3xl bg-gradient-to-br from-emerald-50 to-lime-100 border-4 border-emerald-200 overflow-hidden">
        {/* SVG Path Lines */}
        <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 100 100" preserveAspectRatio="none">
          {nodes.slice(0, Math.max(0, nextIndex - 1)).map((node, i) => {
            const target = nodes[i + 1]!;
            return (
              <line
                key={i}
                x1={node.x}
                y1={node.y}
                x2={target.x}
                y2={target.y}
                stroke="#10B981"
                strokeWidth="2.2"
                strokeLinecap="round"
                strokeDasharray="3 2"
              />
            );
          })}
        </svg>

        {nodes.map((node) => {
          const done = node.index < nextIndex;
          const isCurrent = node.index === nextIndex;
          return (
            <button
              key={node.index}
              type="button"
              onClick={() => handleTap(node)}
              style={{ left: `${node.x}%`, top: `${node.y}%`, transform: 'translate(-50%, -50%)' }}
              className={`absolute w-18 h-18 sm:w-20 sm:h-20 rounded-full font-extrabold text-xl sm:text-2xl flex items-center justify-center transition cursor-pointer shadow-md ${
                done
                  ? 'bg-emerald-500 text-white border-4 border-emerald-200 scale-95'
                  : isCurrent
                  ? 'bg-amber-100 text-amber-900 border-4 border-amber-400 animate-pulse'
                  : 'bg-white text-slate-700 border-4 border-emerald-300 hover:scale-105'
              }`}
            >
              {node.label}
            </button>
          );
        })}
      </div>
    </div>
  );
};
