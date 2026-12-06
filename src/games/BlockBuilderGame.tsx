import React, { useMemo, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSnapSound, playSuccessChime } from '../core/audio';
import { GhostHandHint } from '../components/GhostHandHint';

type BlockColor = 'red' | 'blue' | 'yellow' | 'green';

const BLOCK_STYLES: Record<BlockColor, { bg: string; border: string; label: string }> = {
  red: { bg: 'bg-rose-400', border: 'border-rose-600', label: '🔴' },
  blue: { bg: 'bg-sky-400', border: 'border-sky-600', label: '🔵' },
  yellow: { bg: 'bg-amber-300', border: 'border-amber-500', label: '🟡' },
  green: { bg: 'bg-emerald-400', border: 'border-emerald-600', label: '🟢' },
};

const PATTERNS_BY_AGE: Record<AgeLevel, Array<(BlockColor | null)[]>> = {
  1: [
    ['red', null, 'blue', 'blue'],
    [null, 'yellow', 'green', 'yellow'],
    ['blue', 'red', 'blue', null],
  ],
  2: [
    ['red', 'yellow', 'blue', 'green'],
    ['green', null, 'yellow', 'red'],
    ['blue', 'blue', 'red', 'yellow'],
  ],
  3: [
    [null, 'red', null, 'blue', 'yellow', 'blue', 'green', 'green', 'green'],
    ['yellow', null, 'yellow', 'red', 'blue', 'red', null, 'green', null],
    ['blue', 'red', 'blue', null, 'yellow', null, 'green', 'yellow', 'green'],
  ],
};

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const BlockBuilderGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const patterns = PATTERNS_BY_AGE[ageLevel];
  const totalRounds = patterns.length;
  const gridDim = ageLevel === 3 ? 3 : 2;

  const [round, setRound] = useState(0);
  const [placed, setPlaced] = useState<(BlockColor | null)[]>(() => Array(gridDim * gridDim).fill(null));
  const [draggingColor, setDraggingColor] = useState<BlockColor | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [nudgeCell, setNudgeCell] = useState<number | null>(null);

  const cellRefs = useRef<Record<number, HTMLDivElement | null>>({});

  const targetPattern = patterns[round]!;

  const neededColors = useMemo(() => {
    const set = new Set<BlockColor>();
    for (const c of targetPattern) {
      if (c) set.add(c);
    }
    return Array.from(set);
  }, [targetPattern]);

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingColor) return;
    const color = draggingColor;
    setDraggingColor(null);
    setDragPos(null);

    let hitIdx: number | null = null;
    for (let i = 0; i < gridDim * gridDim; i++) {
      const el = cellRefs.current[i];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 10 &&
        e.clientX <= rect.right + 10 &&
        e.clientY >= rect.top - 10 &&
        e.clientY <= rect.bottom + 10
      ) {
        hitIdx = i;
        break;
      }
    }

    if (hitIdx === null) return;

    if (targetPattern[hitIdx] === color && placed[hitIdx] !== color) {
      playSnapSound();
      const nextPlaced = [...placed];
      nextPlaced[hitIdx] = color;
      setPlaced(nextPlaced);

      const allMatch = targetPattern.every((expected, idx) => expected === nextPlaced[idx]);
      if (allMatch) {
        playSuccessChime();
        const nextRound = round + 1;
        onProgress(nextRound, totalRounds);
        if (nextRound >= totalRounds) {
          setTimeout(() => onComplete(3), 450);
        } else {
          setTimeout(() => {
            setPlaced(Array(gridDim * gridDim).fill(null));
            setRound(nextRound);
          }, 650);
        }
      }
    } else {
      playGentleNudge();
      setNudgeCell(hitIdx);
      setTimeout(() => setNudgeCell(null), 400);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-5">
      <GhostHandHint
        mode="slide"
        label={lang === 'zh-TW' ? '看左邊的樣子，把積木拖進右邊格子！' : 'Copy the left model by dragging blocks right!'}
      />

      <div className="flex flex-col sm:flex-row items-center justify-center gap-6 w-full">
        {/* Left: Model Blueprint */}
        <div className="flex flex-col items-center gap-2 bg-white p-4 rounded-3xl border-3 border-orange-200 shadow-xs">
          <span className="text-xs font-extrabold text-orange-700">
            {lang === 'zh-TW' ? '👀 示範積木' : '👀 Model'}
          </span>
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${gridDim}, minmax(0, 1fr))` }}
          >
            {targetPattern.map((c, idx) => (
              <div
                key={idx}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-3 flex items-center justify-center ${
                  c ? `${BLOCK_STYLES[c].bg} ${BLOCK_STYLES[c].border}` : 'bg-slate-100 border-slate-200'
                }`}
              />
            ))}
          </div>
        </div>

        <span className="text-2xl font-extrabold text-orange-400 hidden sm:inline">➡️</span>

        {/* Right: Child's Building Grid */}
        <div className="flex flex-col items-center gap-2 bg-orange-50/70 p-4 rounded-3xl border-3 border-orange-300 shadow-inner">
          <span className="text-xs font-extrabold text-orange-800">
            {lang === 'zh-TW' ? '🧱 換你蓋囉' : '🧱 Build Here'}
          </span>
          <div
            className="grid gap-2"
            style={{ gridTemplateColumns: `repeat(${gridDim}, minmax(0, 1fr))` }}
          >
            {placed.map((c, idx) => (
              <div
                key={idx}
                ref={(el) => {
                  cellRefs.current[idx] = el;
                }}
                className={`w-14 h-14 sm:w-16 sm:h-16 rounded-2xl border-3 transition-all ${
                  c
                    ? `${BLOCK_STYLES[c].bg} ${BLOCK_STYLES[c].border} shadow-sm`
                    : nudgeCell === idx
                    ? 'bg-amber-100 border-amber-400 animate-gentle-wiggle'
                    : 'bg-white border-dashed border-orange-300'
                }`}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Block Tray */}
      <div className="flex flex-wrap justify-center gap-4 bg-white px-6 py-3 rounded-3xl border-2 border-slate-200 shadow-xs">
        {neededColors.map((color) => (
          <div
            key={color}
            onPointerDown={(e) => {
              e.currentTarget.setPointerCapture(e.pointerId);
              setDraggingColor(color);
              setDragPos({ x: e.clientX, y: e.clientY });
            }}
            onPointerMove={(e) => {
              if (draggingColor) setDragPos({ x: e.clientX, y: e.clientY });
            }}
            onPointerUp={handlePointerUp}
            onPointerCancel={handlePointerUp}
            className={`w-16 h-16 rounded-2xl border-4 touch-none cursor-grab active:cursor-grabbing shadow-sm hover:scale-105 transition ${BLOCK_STYLES[color].bg} ${BLOCK_STYLES[color].border}`}
          />
        ))}
      </div>

      {draggingColor && dragPos && (
        <div
          style={{ left: dragPos.x, top: dragPos.y, transform: 'translate(-50%, -50%)' }}
          className={`fixed z-50 pointer-events-none w-16 h-16 rounded-2xl border-4 shadow-xl scale-110 ${BLOCK_STYLES[draggingColor].bg} ${BLOCK_STYLES[draggingColor].border}`}
        />
      )}
    </div>
  );
};
