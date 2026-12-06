import React, { useMemo, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSnapSound, playSuccessChime } from '../core/audio';
import { shuffle } from '../core/random';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

const POOL: ArtItemId[] = ['cat', 'dog', 'bunny', 'bear', 'frog', 'butterfly', 'fish', 'star', 'apple', 'house'];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const ShadowMatchGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 4;
  const pairCount = ageLevel === 1 ? 2 : ageLevel === 2 ? 3 : 4;

  const [round, setRound] = useState(0);
  const [matched, setMatched] = useState<Set<ArtItemId>>(new Set());
  const [draggingId, setDraggingId] = useState<ArtItemId | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [nudgeId, setNudgeId] = useState<ArtItemId | null>(null);

  const slotRefs = useRef<Record<string, HTMLDivElement | null>>({});

  const { targets, tray } = useMemo(() => {
    const chosen = shuffle(POOL).slice(0, pairCount);
    return {
      targets: chosen,
      tray: shuffle(chosen),
    };
  }, [round, pairCount]);

  const handlePointerDown = (id: ArtItemId, e: React.PointerEvent<HTMLDivElement>) => {
    if (matched.has(id)) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setDraggingId(id);
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId) return;
    setDragPos({ x: e.clientX, y: e.clientY });
  };

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingId) return;
    const droppedId = draggingId;
    setDraggingId(null);
    setDragPos(null);

    let hitSlot: ArtItemId | null = null;
    for (const targetId of targets) {
      const el = slotRefs.current[targetId];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 16 &&
        e.clientX <= rect.right + 16 &&
        e.clientY >= rect.top - 16 &&
        e.clientY <= rect.bottom + 16
      ) {
        hitSlot = targetId;
        break;
      }
    }

    if (hitSlot === droppedId) {
      playSnapSound();
      const nextMatched = new Set(matched);
      nextMatched.add(droppedId);
      setMatched(nextMatched);

      if (nextMatched.size >= targets.length) {
        playSuccessChime();
        const nextRound = round + 1;
        onProgress(nextRound, totalRounds);
        if (nextRound >= totalRounds) {
          setTimeout(() => onComplete(3), 450);
        } else {
          setTimeout(() => {
            setMatched(new Set());
            setRound(nextRound);
          }, 600);
        }
      }
    } else if (hitSlot !== null) {
      playGentleNudge();
      setNudgeId(droppedId);
      setTimeout(() => setNudgeId(null), 450);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-6">
      <GhostHandHint
        mode="slide"
        label={lang === 'zh-TW' ? '把彩色圖案拖進對應的黑色影子！' : 'Drag each friend into its matching shadow!'}
      />

      {/* Shadow Slots */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6 w-full bg-violet-50/70 border-4 border-violet-200 rounded-3xl p-5">
        {targets.map((id, idx) => {
          const isDone = matched.has(id);
          const rotation = ageLevel === 3 && !isDone ? (idx % 2 === 0 ? '-rotate-12' : 'rotate-12') : '';
          return (
            <div
              key={id}
              ref={(el) => {
                slotRefs.current[id] = el;
              }}
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl border-4 flex items-center justify-center transition-all ${
                isDone
                  ? 'bg-white border-emerald-400 scale-105 shadow-md'
                  : 'bg-white/70 border-dashed border-violet-300'
              }`}
            >
              <div className={`transition-transform ${rotation}`}>
                <OriginalArt id={id} size={74} silhouette={!isDone} />
              </div>
            </div>
          );
        })}
      </div>

      {/* Draggable Tray */}
      <div className="flex flex-wrap justify-center gap-4 sm:gap-6">
        {tray.map((id) => {
          const isDone = matched.has(id);
          const isDragging = draggingId === id;
          return (
            <div
              key={id}
              onPointerDown={(e) => handlePointerDown(id, e)}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`w-24 h-24 sm:w-28 sm:h-28 rounded-3xl bg-white border-4 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing shadow-sm transition ${
                isDone
                  ? 'opacity-20 pointer-events-none border-slate-200'
                  : nudgeId === id
                  ? 'border-amber-400 animate-gentle-wiggle'
                  : isDragging
                  ? 'opacity-40 border-violet-400'
                  : 'border-violet-300 hover:scale-105'
              }`}
            >
              <OriginalArt id={id} size={74} />
            </div>
          );
        })}
      </div>

      {/* Floating Drag Ghost */}
      {draggingId && dragPos && (
        <div
          style={{ left: dragPos.x, top: dragPos.y, transform: 'translate(-50%, -50%)' }}
          className="fixed z-50 pointer-events-none scale-115 drop-shadow-xl"
        >
          <OriginalArt id={draggingId} size={82} />
        </div>
      )}
    </div>
  );
};
