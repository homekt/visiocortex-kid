import React, { useMemo, useRef, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSnapSound, playSuccessChime } from '../core/audio';
import { shuffle } from '../core/random';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';
import { GhostHandHint } from '../components/GhostHandHint';

interface SortItem {
  uid: string;
  art: ArtItemId;
  kind: 'animal' | 'fruit';
  colorGroup: 'red' | 'yellow';
}

const ITEMS_POOL: Omit<SortItem, 'uid'>[] = [
  { art: 'apple', kind: 'fruit', colorGroup: 'red' },
  { art: 'strawberry', kind: 'fruit', colorGroup: 'red' },
  { art: 'banana', kind: 'fruit', colorGroup: 'yellow' },
  { art: 'star', kind: 'fruit', colorGroup: 'yellow' },
  { art: 'cat', kind: 'animal', colorGroup: 'yellow' },
  { art: 'dog', kind: 'animal', colorGroup: 'yellow' },
  { art: 'bunny', kind: 'animal', colorGroup: 'red' },
];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const SortBasketGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 4;
  const itemsPerRound = ageLevel === 1 ? 3 : 4;

  const [round, setRound] = useState(0);
  const [sortedIds, setSortedIds] = useState<Set<string>>(new Set());
  const [draggingItem, setDraggingItem] = useState<SortItem | null>(null);
  const [dragPos, setDragPos] = useState<{ x: number; y: number } | null>(null);
  const [nudgeUid, setNudgeUid] = useState<string | null>(null);

  const basketRefs = useRef<Record<string, HTMLDivElement | null>>({});

  // Age 1: kind, Age 2: color, Age 3: rule switches at round 2 (kind -> color)!
  const ruleMode: 'kind' | 'color' =
    ageLevel === 1 ? 'kind' : ageLevel === 2 ? 'color' : round < 2 ? 'kind' : 'color';

  const baskets = useMemo(() => {
    if (ruleMode === 'kind') {
      return [
        { key: 'animal', labelZh: '動物好朋友', labelEn: 'Animals', icon: '🐾', bg: 'bg-emerald-50 border-emerald-300' },
        { key: 'fruit', labelZh: '水果與星星', labelEn: 'Fruits & Stars', icon: '🍓', bg: 'bg-orange-50 border-orange-300' },
      ];
    }
    return [
      { key: 'red', labelZh: '紅粉暖暖籃', labelEn: 'Red / Pink', icon: '❤️', bg: 'bg-rose-50 border-rose-300' },
      { key: 'yellow', labelZh: '金黃亮亮籃', labelEn: 'Yellow / Gold', icon: '💛', bg: 'bg-amber-50 border-amber-300' },
    ];
  }, [ruleMode]);

  const roundItems = useMemo<SortItem[]>(() => {
    return shuffle(ITEMS_POOL)
      .slice(0, itemsPerRound)
      .map((item, idx) => ({ ...item, uid: `${round}-${idx}-${item.art}` }));
  }, [round, itemsPerRound]);

  const handlePointerUp = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingItem) return;
    const item = draggingItem;
    setDraggingItem(null);
    setDragPos(null);

    let hitKey: string | null = null;
    for (const b of baskets) {
      const el = basketRefs.current[b.key];
      if (!el) continue;
      const rect = el.getBoundingClientRect();
      if (
        e.clientX >= rect.left - 12 &&
        e.clientX <= rect.right + 12 &&
        e.clientY >= rect.top - 12 &&
        e.clientY <= rect.bottom + 12
      ) {
        hitKey = b.key;
        break;
      }
    }

    if (!hitKey) return;

    const expectedKey = ruleMode === 'kind' ? item.kind : item.colorGroup;
    if (hitKey === expectedKey) {
      playSnapSound();
      const nextSorted = new Set(sortedIds);
      nextSorted.add(item.uid);
      setSortedIds(nextSorted);

      if (nextSorted.size >= roundItems.length) {
        playSuccessChime();
        const nextRound = round + 1;
        onProgress(nextRound, totalRounds);
        if (nextRound >= totalRounds) {
          setTimeout(() => onComplete(3), 450);
        } else {
          setTimeout(() => {
            setSortedIds(new Set());
            setRound(nextRound);
          }, 600);
        }
      }
    } else {
      playGentleNudge();
      setNudgeUid(item.uid);
      setTimeout(() => setNudgeUid(null), 420);
    }
  };

  return (
    <div className="w-full max-w-2xl flex flex-col items-center gap-5">
      {ageLevel === 3 && round >= 2 && (
        <div className="px-4 py-1.5 rounded-full bg-violet-100 border border-violet-300 text-violet-900 font-extrabold text-sm animate-bounce">
          ✨ {lang === 'zh-TW' ? '規則變身！這次改按「顏色」分類喔！' : 'Rule Switch! Now sort by COLOR!'}
        </div>
      )}

      <GhostHandHint
        mode="slide"
        label={lang === 'zh-TW' ? '把寶貝拖進正確的分類籃子裡！' : 'Drag each item into the matching basket!'}
      />

      {/* Baskets */}
      <div className="grid grid-cols-2 gap-5 w-full max-w-lg">
        {baskets.map((b) => {
          const itemsInBasket = roundItems.filter(
            (item) =>
              sortedIds.has(item.uid) &&
              (ruleMode === 'kind' ? item.kind : item.colorGroup) === b.key,
          );
          return (
            <div
              key={b.key}
              ref={(el) => {
                basketRefs.current[b.key] = el;
              }}
              className={`min-h-36 sm:min-h-40 p-3 rounded-3xl border-4 border-dashed flex flex-col items-center justify-between gap-2 shadow-inner ${b.bg}`}
            >
              <div className="flex flex-col items-center gap-1">
                <span className="text-3xl sm:text-4xl">{b.icon}</span>
                <span className="font-extrabold text-slate-700 text-sm sm:text-base">
                  {lang === 'zh-TW' ? b.labelZh : b.labelEn}
                </span>
              </div>

              <div className="flex flex-wrap items-center justify-center gap-1.5 min-h-11 w-full">
                {itemsInBasket.map((item) => (
                  <div
                    key={item.uid}
                    className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-white border-2 border-white shadow-xs flex items-center justify-center animate-float-slow"
                  >
                    <OriginalArt id={item.art} size={32} />
                  </div>
                ))}
              </div>
            </div>
          );
        })}
      </div>

      {/* Items to Sort */}
      <div className="flex flex-wrap justify-center gap-4">
        {roundItems.map((item) => {
          const done = sortedIds.has(item.uid);
          const isDragging = draggingItem?.uid === item.uid;
          return (
            <div
              key={item.uid}
              onPointerDown={(e) => {
                if (done) return;
                e.currentTarget.setPointerCapture(e.pointerId);
                setDraggingItem(item);
                setDragPos({ x: e.clientX, y: e.clientY });
              }}
              onPointerMove={(e) => {
                if (draggingItem) setDragPos({ x: e.clientX, y: e.clientY });
              }}
              onPointerUp={handlePointerUp}
              onPointerCancel={handlePointerUp}
              className={`w-24 h-24 rounded-3xl bg-white border-4 flex items-center justify-center touch-none cursor-grab active:cursor-grabbing shadow-sm transition ${
                done
                  ? 'opacity-15 pointer-events-none border-slate-200'
                  : nudgeUid === item.uid
                  ? 'border-amber-400 animate-gentle-wiggle'
                  : isDragging
                  ? 'opacity-40 border-cyan-400'
                  : 'border-cyan-200 hover:scale-105'
              }`}
            >
              <OriginalArt id={item.art} size={66} />
            </div>
          );
        })}
      </div>

      {draggingItem && dragPos && (
        <div
          style={{ left: dragPos.x, top: dragPos.y, transform: 'translate(-50%, -50%)' }}
          className="fixed z-50 pointer-events-none scale-115 drop-shadow-xl"
        >
          <OriginalArt id={draggingItem.art} size={76} />
        </div>
      )}
    </div>
  );
};
