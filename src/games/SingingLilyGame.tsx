import React, { useCallback, useEffect, useState } from 'react';
import type { AgeLevel, Language } from '../core/types';
import { LILY_NOTES, playGentleNudge, playSuccessChime, playTone } from '../core/audio';
import { OriginalArt } from '../components/OriginalArt';

interface Props {
  ageLevel: AgeLevel;
  lang: Language;
  onProgress: (done: number, total: number) => void;
  onComplete: (stars: number) => void;
}

const PAD_COLORS = [
  { bg: 'bg-emerald-400', ring: 'ring-emerald-200', nameZh: '綠', nameEn: 'Green' },
  { bg: 'bg-amber-400', ring: 'ring-amber-200', nameZh: '黃', nameEn: 'Yellow' },
  { bg: 'bg-sky-400', ring: 'ring-sky-200', nameZh: '藍', nameEn: 'Blue' },
  { bg: 'bg-rose-400', ring: 'ring-rose-200', nameZh: '紅', nameEn: 'Red' },
  { bg: 'bg-violet-400', ring: 'ring-violet-200', nameZh: '紫', nameEn: 'Purple' },
  { bg: 'bg-orange-400', ring: 'ring-orange-200', nameZh: '橘', nameEn: 'Orange' },
];

export const SingingLilyGame: React.FC<Props> = ({ ageLevel, lang, onProgress, onComplete }) => {
  const totalRounds = 3;
  const padCount = ageLevel === 1 ? 4 : ageLevel === 2 ? 5 : 6;
  const seqLength = ageLevel === 1 ? 2 : ageLevel === 2 ? 3 : 4;

  const [round, setRound] = useState(0);
  const [sequence, setSequence] = useState<number[]>([]);
  const [userStep, setUserStep] = useState(0);
  const [activePad, setActivePad] = useState<number | null>(null);
  const [isPlayingDemo, setIsPlayingDemo] = useState(true);

  const playSequence = useCallback((seq: number[]) => {
    setIsPlayingDemo(true);
    setUserStep(0);
    seq.forEach((padIdx, i) => {
      setTimeout(() => {
        setActivePad(padIdx);
        playTone(LILY_NOTES[padIdx % LILY_NOTES.length]!, 320, 'triangle', 0.2);
        setTimeout(() => setActivePad(null), 420);
        if (i === seq.length - 1) {
          setTimeout(() => setIsPlayingDemo(false), 500);
        }
      }, i * 700 + 350);
    });
  }, []);

  useEffect(() => {
    const seq = Array.from({ length: seqLength }, () => Math.floor(Math.random() * padCount));
    setSequence(seq);
    playSequence(seq);
  }, [round, padCount, seqLength, playSequence]);

  const handlePadTap = (idx: number) => {
    if (isPlayingDemo) return;
    setActivePad(idx);
    playTone(LILY_NOTES[idx % LILY_NOTES.length]!, 220, 'triangle', 0.18);
    setTimeout(() => setActivePad(null), 260);

    if (idx === sequence[userStep]) {
      const nextStep = userStep + 1;
      setUserStep(nextStep);
      if (nextStep >= sequence.length) {
        playSuccessChime();
        const nextRound = round + 1;
        onProgress(nextRound, totalRounds);
        if (nextRound >= totalRounds) {
          setTimeout(() => onComplete(3), 400);
        } else {
          setTimeout(() => setRound(nextRound), 650);
        }
      }
    } else {
      playGentleNudge();
      // Stress-free: replay the demo so child can try again!
      setTimeout(() => playSequence(sequence), 450);
    }
  };

  return (
    <div className="w-full max-w-xl flex flex-col items-center gap-5">
      <div className="flex items-center gap-3 px-5 py-2.5 rounded-2xl bg-teal-100 text-teal-900 font-extrabold">
        <OriginalArt id="frog" size={38} />
        <span>
          {isPlayingDemo
            ? lang === 'zh-TW'
              ? '👀 先聽聽看小青蛙跳哪幾片荷葉...'
              : '👀 Watch and listen to the frog...'
            : lang === 'zh-TW'
            ? '👆 換你照順序點荷葉囉！'
            : '👆 Your turn! Tap the lily pads in order!'}
        </span>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 gap-5 w-full max-w-md p-5 rounded-3xl bg-cyan-50 border-4 border-teal-200">
        {PAD_COLORS.slice(0, padCount).map((pad, idx) => {
          const lit = activePad === idx;
          return (
            <button
              key={idx}
              type="button"
              disabled={isPlayingDemo}
              onClick={() => handlePadTap(idx)}
              className={`aspect-square rounded-full border-4 border-white shadow-md flex items-center justify-center transition cursor-pointer ${
                pad.bg
              } ${lit ? `scale-110 ring-8 ${pad.ring} brightness-110` : 'opacity-90 hover:opacity-100 active:scale-95'}`}
            >
              <span className="text-white font-extrabold text-lg drop-shadow">
                {lang === 'zh-TW' ? pad.nameZh : pad.nameEn}
              </span>
            </button>
          );
        })}
      </div>

      <button
        type="button"
        disabled={isPlayingDemo}
        onClick={() => playSequence(sequence)}
        className="px-5 py-2.5 rounded-2xl bg-white border-2 border-teal-300 hover:bg-teal-50 font-bold text-teal-800 disabled:opacity-50 cursor-pointer"
      >
        🔁 {lang === 'zh-TW' ? '再看一次示範' : 'Replay Demo'}
      </button>
    </div>
  );
};
