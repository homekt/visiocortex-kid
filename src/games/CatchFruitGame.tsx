import React, { useEffect, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSuccessChime } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

interface FallingItem {
  id: number;
  art: ArtItemId;
  isTarget: boolean;
  x: number; // %
  y: number; // %
  speed: number;
}

const TARGET_FRUITS: ArtItemId[] = ['apple', 'strawberry', 'banana'];
const DISTRACTORS: ArtItemId[] = ['pebble', 'leaf'];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const CatchFruitGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const goalCount = ageLevel === 1 ? 5 : ageLevel === 2 ? 6 : 8;
  const fallSpeed = ageLevel === 1 ? 0.35 : ageLevel === 2 ? 0.48 : 0.62;
  const distractorRate = ageLevel === 1 ? 0.25 : ageLevel === 2 ? 0.38 : 0.48;

  const [targetFruit] = useState<ArtItemId>(() => TARGET_FRUITS[Math.floor(Math.random() * TARGET_FRUITS.length)]!);
  const [basketX, setBasketX] = useState(50);
  const [caught, setCaught] = useState(0);
  const [items, setItems] = useState<FallingItem[]>([]);
  const [wiggle, setWiggle] = useState(false);

  const basketXRef = useRef(50);
  const caughtRef = useRef(0);
  const nextIdRef = useRef(1);
  const boardRef = useRef<HTMLDivElement | null>(null);
  const doneRef = useRef(false);

  useEffect(() => {
    const spawnTimer = window.setInterval(() => {
      if (doneRef.current) return;
      const isTarget = Math.random() >= distractorRate;
      const art = isTarget
        ? targetFruit
        : DISTRACTORS[Math.floor(Math.random() * DISTRACTORS.length)]!;
      setItems((prev) => [
        ...prev.slice(-6),
        {
          id: nextIdRef.current++,
          art,
          isTarget,
          x: 14 + Math.random() * 72,
          y: -8,
          speed: fallSpeed + Math.random() * 0.14,
        },
      ]);
    }, ageLevel === 1 ? 1500 : ageLevel === 2 ? 1200 : 950);

    return () => window.clearInterval(spawnTimer);
  }, [ageLevel, distractorRate, fallSpeed, targetFruit]);

  useEffect(() => {
    let rafId = 0;
    const tick = () => {
      setItems((prev) => {
        const remaining: FallingItem[] = [];
        for (const item of prev) {
          const ny = item.y + item.speed;
          const hitBasket = ny >= 78 && ny <= 92 && Math.abs(item.x - basketXRef.current) <= 15;
          if (hitBasket) {
            if (item.isTarget && !doneRef.current) {
              playSuccessChime();
              const nextCaught = caughtRef.current + 1;
              caughtRef.current = nextCaught;
              setCaught(nextCaught);
              onProgress(Math.min(nextCaught, goalCount), goalCount);
              if (nextCaught >= goalCount) {
                doneRef.current = true;
                setTimeout(() => onComplete(3), 350);
              }
            } else if (!item.isTarget) {
              playGentleNudge();
              setWiggle(true);
              setTimeout(() => setWiggle(false), 380);
            }
            continue;
          }
          if (ny < 105) {
            remaining.push({ ...item, y: ny });
          }
        }
        return remaining;
      });
      rafId = requestAnimationFrame(tick);
    };
    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [goalCount, onComplete, onProgress]);

  const updateBasketFromPointer = (clientX: number) => {
    const rect = boardRef.current?.getBoundingClientRect();
    if (!rect) return;
    const pct = Math.max(12, Math.min(88, ((clientX - rect.left) / rect.width) * 100));
    basketXRef.current = pct;
    setBasketX(pct);
  };

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-3">
      <div className="flex items-center gap-3 bg-white px-5 py-2 rounded-2xl border-2 border-amber-200 shadow-xs">
        <span className="font-extrabold text-amber-900 text-sm sm:text-base">
          {lang === 'zh-TW' ? '只接住：' : 'Catch only:'}
        </span>
        <OriginalArt id={targetFruit} size={36} />
        <span className="font-extrabold text-amber-600 text-base">
          {caught}/{goalCount}
        </span>
      </div>

      <GhostHandHint
        mode="slide"
        label={lang === 'zh-TW' ? '左右滑動小籃子接水果！' : 'Slide the basket left & right!'}
      />

      <div
        ref={boardRef}
        onPointerDown={(e) => {
          e.currentTarget.setPointerCapture(e.pointerId);
          updateBasketFromPointer(e.clientX);
        }}
        onPointerMove={(e) => {
          if (e.buttons > 0 || e.pointerType === 'touch') {
            updateBasketFromPointer(e.clientX);
          }
        }}
        className="relative w-full h-80 sm:h-96 md:h-[410px] rounded-3xl bg-gradient-to-b from-sky-50 via-amber-50/40 to-lime-100 border-4 border-amber-200 overflow-hidden touch-none shadow-inner"
      >
        {items.map((item) => (
          <div
            key={item.id}
            style={{
              left: `${item.x}%`,
              top: `${item.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            className="absolute pointer-events-none"
          >
            <OriginalArt id={item.art} size={52} />
          </div>
        ))}

        {/* Draggable Basket */}
        <div
          style={{
            left: `${basketX}%`,
            bottom: '6%',
            transform: 'translateX(-50%)',
          }}
          className={`absolute w-28 h-14 rounded-b-3xl rounded-t-xl bg-amber-400 border-4 border-amber-700 flex items-center justify-center shadow-md pointer-events-none ${
            wiggle ? 'animate-gentle-wiggle bg-amber-300' : ''
          }`}
        >
          <span className="text-2xl">🧺</span>
        </div>
      </div>
    </div>
  );
};
