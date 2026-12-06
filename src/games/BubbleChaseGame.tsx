import React, { useEffect, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playPopSound, playSuccessChime } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';

interface BubbleNode {
  id: number;
  art: ArtItemId;
  isTarget: boolean;
  x: number; // percentage 12..88
  y: number; // percentage 15..85
  vx: number;
  vy: number;
}

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

const ARTS: ArtItemId[] = ['bear', 'cat', 'bunny', 'frog', 'star', 'fish'];

export const BubbleChaseGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 4;
  const bubbleCount = ageLevel === 1 ? 3 : ageLevel === 2 ? 4 : 5;
  const speedScale = ageLevel === 1 ? 0.18 : ageLevel === 2 ? 0.28 : 0.38;

  const [round, setRound] = useState(0);
  const [phase, setPhase] = useState<'cue' | 'move'>('cue');
  const [bubbles, setBubbles] = useState<BubbleNode[]>([]);
  const rafRef = useRef<number | null>(null);

  useEffect(() => {
    const chosen = [...ARTS].sort(() => Math.random() - 0.5).slice(0, bubbleCount);
    const initial: BubbleNode[] = chosen.map((art, idx) => ({
      id: idx,
      art,
      isTarget: idx === 0,
      x: 20 + ((idx * 23) % 60),
      y: 25 + ((idx * 29) % 50),
      vx: (Math.random() > 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.5) * speedScale,
      vy: (Math.random() > 0.5 ? 1 : -1) * (0.7 + Math.random() * 0.5) * speedScale,
    }));
    setBubbles(initial);
    setPhase('cue');

    const timer = window.setTimeout(() => {
      setPhase('move');
    }, 2000);

    return () => window.clearTimeout(timer);
  }, [round, bubbleCount, speedScale]);

  useEffect(() => {
    if (phase !== 'move') return;

    const tick = () => {
      setBubbles((prev) =>
        prev.map((b) => {
          let nx = b.x + b.vx;
          let ny = b.y + b.vy;
          let nvx = b.vx;
          let nvy = b.vy;
          if (nx < 12 || nx > 88) {
            nvx = -nvx;
            nx = Math.max(12, Math.min(88, nx));
          }
          if (ny < 15 || ny > 85) {
            nvy = -nvy;
            ny = Math.max(15, Math.min(85, ny));
          }
          return { ...b, x: nx, y: ny, vx: nvx, vy: nvy };
        }),
      );
      rafRef.current = requestAnimationFrame(tick);
    };

    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current !== null) cancelAnimationFrame(rafRef.current);
    };
  }, [phase]);

  const handleTap = (node: BubbleNode) => {
    if (phase === 'cue') return;
    if (node.isTarget) {
      playPopSound();
      playSuccessChime();
      const next = round + 1;
      onProgress(next, totalRounds);
      if (next >= totalRounds) {
        onComplete(3);
      } else {
        setRound(next);
      }
    } else {
      playGentleNudge();
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-4">
      <div className="px-5 py-2.5 rounded-2xl bg-sky-100 text-sky-900 font-extrabold text-base sm:text-lg">
        {phase === 'cue'
          ? lang === 'zh-TW'
            ? '👀 先看清楚發光的小動物泡泡喔！'
            : '👀 Watch the glowing target bubble!'
          : lang === 'zh-TW'
          ? '👆 點出剛才發光的那一顆泡泡！'
          : '👆 Tap the bubble that was glowing!'}
      </div>

      <div className="relative w-full h-80 sm:h-96 rounded-3xl bg-gradient-to-b from-sky-50 to-cyan-100 border-4 border-sky-200 overflow-hidden shadow-inner">
        {bubbles.map((b) => (
          <button
            key={b.id}
            type="button"
            onClick={() => handleTap(b)}
            style={{
              left: `${b.x}%`,
              top: `${b.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className={`absolute w-20 h-20 sm:w-24 sm:h-24 rounded-full flex items-center justify-center transition-shadow cursor-pointer ${
              phase === 'cue' && b.isTarget
                ? 'bg-amber-100 border-4 border-amber-400 ring-8 ring-amber-200/70 scale-110'
                : 'bg-white/90 border-3 border-sky-300 shadow-md hover:scale-105'
            }`}
          >
            <OriginalArt id={b.art} size={52} />
          </button>
        ))}
      </div>
    </div>
  );
};
