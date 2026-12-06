import React, { useEffect, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { playGentleNudge, playSuccessChime, speakPrompt } from '../core/audio';
import { OriginalArt, type ArtItemId } from '../components/OriginalArt';

interface StoryCard {
  art: ArtItemId;
  captionZh: string;
  captionEn: string;
}

interface StoryEpisode {
  cards: StoryCard[];
  questionZh: string;
  questionEn: string;
  options: ArtItemId[];
  answer: ArtItemId;
}

const EPISODES: StoryEpisode[] = [
  {
    cards: [
      { art: 'bear', captionZh: '小熊出門散步', captionEn: 'Little Bear went for a walk' },
      { art: 'sun', captionZh: '今天太陽好溫暖', captionEn: 'The sun was warm and bright' },
      { art: 'strawberry', captionZh: '找到了甜甜的草莓！', captionEn: 'Found a sweet strawberry!' },
    ],
    questionZh: '剛才小熊在路上找到了什麼水果？',
    questionEn: 'What fruit did Little Bear find?',
    options: ['strawberry', 'apple', 'banana'],
    answer: 'strawberry',
  },
  {
    cards: [
      { art: 'bunny', captionZh: '小兔子跳跳跳', captionEn: 'Little Bunny hopped along' },
      { art: 'flower', captionZh: '來到漂亮的花園', captionEn: 'Arrived at a pretty garden' },
      { art: 'butterfly', captionZh: '遇到一隻小蝴蝶！', captionEn: 'Met a cute butterfly!' },
    ],
    questionZh: '小兔子在花園裡遇到了誰？',
    questionEn: 'Who did Little Bunny meet in the garden?',
    options: ['fish', 'butterfly', 'dog'],
    answer: 'butterfly',
  },
  {
    cards: [
      { art: 'cat', captionZh: '小貓咪肚子餓了', captionEn: 'Little Kitty felt hungry' },
      { art: 'moon', captionZh: '晚上月亮出來了', captionEn: 'The moon came out at night' },
      { art: 'fish', captionZh: '開心地吃著小魚！', captionEn: 'Happily ate a little fish!' },
    ],
    questionZh: '小貓咪晚上吃了什麼點心？',
    questionEn: 'What did Little Kitty eat at night?',
    options: ['carrot', 'bone', 'fish'],
    answer: 'fish',
  },
];

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

export const StoryTrainGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = EPISODES.length;
  const cardDurationMs = ageLevel === 1 ? 2300 : ageLevel === 2 ? 1800 : 1400;

  const [round, setRound] = useState(0);
  const [cardIdx, setCardIdx] = useState(0);
  const [phase, setPhase] = useState<'story' | 'quiz'>('story');

  const episode = EPISODES[round]!;

  useEffect(() => {
    setCardIdx(0);
    setPhase('story');
  }, [round]);

  useEffect(() => {
    if (phase !== 'story') return;
    const card = episode.cards[cardIdx];
    if (!card) {
      setPhase('quiz');
      return;
    }
    speakPrompt(lang === 'zh-TW' ? card.captionZh : card.captionEn, lang);
    const timer = window.setTimeout(() => {
      if (cardIdx + 1 >= episode.cards.length) {
        setPhase('quiz');
      } else {
        setCardIdx(cardIdx + 1);
      }
    }, cardDurationMs);

    return () => window.clearTimeout(timer);
  }, [phase, cardIdx, episode, cardDurationMs, lang]);

  const handleAnswer = (opt: ArtItemId) => {
    if (opt === episode.answer) {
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

  if (phase === 'story') {
    const card = episode.cards[cardIdx]!;
    return (
      <div className="w-full max-w-lg flex flex-col items-center gap-6">
        <div className="px-5 py-2 rounded-full bg-indigo-100 text-indigo-900 font-bold text-sm">
          {lang === 'zh-TW'
            ? `📖 故事小火車 (${cardIdx + 1}/${episode.cards.length})`
            : `📖 Story Card (${cardIdx + 1}/${episode.cards.length})`}
        </div>

        <div className="w-full max-w-sm bg-white rounded-3xl border-4 border-indigo-200 p-8 flex flex-col items-center gap-4 shadow-md">
          <div className="animate-float-slow">
            <OriginalArt id={card.art} size={120} />
          </div>
          <p className="text-xl font-extrabold text-slate-800 text-center">
            {lang === 'zh-TW' ? card.captionZh : card.captionEn}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full max-w-lg flex flex-col items-center gap-6">
      <div className="bg-white rounded-3xl border-3 border-indigo-200 px-6 py-4 text-center shadow-xs">
        <h3 className="text-xl font-extrabold text-indigo-900">
          {lang === 'zh-TW' ? episode.questionZh : episode.questionEn}
        </h3>
      </div>

      <div className="grid grid-cols-3 gap-4 w-full max-w-md">
        {episode.options.map((opt) => (
          <button
            key={opt}
            type="button"
            onClick={() => handleAnswer(opt)}
            className="aspect-square rounded-3xl bg-white border-4 border-slate-200 hover:border-indigo-400 active:scale-95 flex items-center justify-center cursor-pointer shadow-sm"
          >
            <OriginalArt id={opt} size={68} />
          </button>
        ))}
      </div>

      <button
        type="button"
        onClick={() => {
          setCardIdx(0);
          setPhase('story');
        }}
        className="px-5 py-2 rounded-2xl bg-indigo-50 text-indigo-700 font-bold text-sm hover:bg-indigo-100 cursor-pointer"
      >
        🔁 {lang === 'zh-TW' ? '再看一次故事' : 'Watch Story Again'}
      </button>
    </div>
  );
};
