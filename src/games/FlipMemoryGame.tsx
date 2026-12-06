import React, { useMemo, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playPopSound, playSuccessChime } from '../core/audio';
import { shuffle } from '../core/random';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';

const CARD_POOL: ArtItemId[] = ['cat', 'dog', 'bunny', 'bear', 'frog', 'butterfly'];

interface CardItem {
  uid: number;
  art: ArtItemId;
}

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const FlipMemoryGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const pairCount = ageLevel === 1 ? 2 : ageLevel === 2 ? 3 : 4;
  const colsClass = ageLevel === 1 ? 'grid-cols-2' : ageLevel === 2 ? 'grid-cols-3' : 'grid-cols-4';

  const cards = useMemo<CardItem[]>(() => {
    const chosen = shuffle(CARD_POOL).slice(0, pairCount);
    const doubled = [...chosen, ...chosen];
    return shuffle(doubled).map((art, idx) => ({ uid: idx, art }));
  }, [pairCount]);

  const [flipped, setFlipped] = useState<number[]>([]);
  const [matched, setMatched] = useState<Set<ArtItemId>>(new Set());
  const [locked, setLocked] = useState(false);

  const handleTap = (card: CardItem) => {
    if (locked || matched.has(card.art) || flipped.includes(card.uid)) return;
    playPopSound();
    const nextFlipped = [...flipped, card.uid];
    setFlipped(nextFlipped);

    if (nextFlipped.length === 2) {
      const first = cards.find((c) => c.uid === nextFlipped[0])!;
      const second = cards.find((c) => c.uid === nextFlipped[1])!;

      if (first.art === second.art) {
        playSuccessChime();
        const nextMatched = new Set(matched);
        nextMatched.add(first.art);
        setMatched(nextMatched);
        setFlipped([]);
        onProgress(nextMatched.size, pairCount);

        if (nextMatched.size >= pairCount) {
          setTimeout(() => onComplete(3), 500);
        }
      } else {
        setLocked(true);
        setTimeout(() => {
          playGentleNudge();
          setFlipped([]);
          setLocked(false);
        }, 900);
      }
    }
  };

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-5">
      <div className="px-5 py-2 rounded-full bg-pink-100 text-pink-900 font-extrabold text-sm sm:text-base">
        {lang === 'zh-TW' ? '🍀 翻開幸運草，幫一樣的小動物找朋友！' : '🍀 Flip the clovers to match animal pairs!'}
      </div>

      <div className={`grid ${colsClass} gap-4 w-full max-w-lg`}>
        {cards.map((card) => {
          const isRevealed = matched.has(card.art) || flipped.includes(card.uid);
          const isSolved = matched.has(card.art);
          return (
            <button
              key={card.uid}
              type="button"
              onClick={() => handleTap(card)}
              className={`aspect-square rounded-3xl border-4 flex items-center justify-center transition-all duration-200 cursor-pointer shadow-sm ${
                isSolved
                  ? 'bg-emerald-50 border-emerald-300 scale-95'
                  : isRevealed
                  ? 'bg-white border-pink-400 scale-105'
                  : 'bg-gradient-to-br from-emerald-400 to-teal-500 border-white hover:scale-105 active:scale-95'
              }`}
            >
              {isRevealed ? (
                <OriginalArt id={card.art} size={64} />
              ) : (
                <span className="text-4xl drop-shadow-xs">🍀</span>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
};
