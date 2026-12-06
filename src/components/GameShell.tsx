import React, { useState } from 'react';
import type { AgeLevel, GameId, Language, ThemeMode } from '../core/types';
import { GAME_LIST, TRANSLATIONS } from '../i18n/translations';

interface GameShellProps {
  gameId: GameId;
  lang: Language;
  ageLevel: AgeLevel;
  themeMode: ThemeMode;
  onChangeTheme: (theme: ThemeMode) => void;
  progress: number; // 0..total
  total: number;
  completed: boolean;
  starsEarned: number;
  onBack: () => void;
  onReplay: () => void;
  children: React.ReactNode;
}

const THEME_CYCLE: ThemeMode[] = ['light', 'eyecare', 'dark'];

export const GameShell: React.FC<GameShellProps> = ({
  gameId,
  lang,
  ageLevel,
  themeMode,
  onChangeTheme,
  progress,
  total,
  completed,
  starsEarned,
  onBack,
  onReplay,
  children,
}) => {
  const t = TRANSLATIONS[lang];
  const gameText = t.games[gameId];
  const meta = GAME_LIST.find((g) => g.id === gameId)!;
  const [showTheory, setShowTheory] = useState(false);

  const cycleTheme = () => {
    const nextIdx = (THEME_CYCLE.indexOf(themeMode) + 1) % THEME_CYCLE.length;
    onChangeTheme(THEME_CYCLE[nextIdx]!);
  };

  return (
    <div className="min-h-dvh flex flex-col bg-[#FFFDF7] text-slate-800">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-4 py-2.5 md:py-3 bg-white border-b-2 border-amber-100 shadow-xs">
        <button
          type="button"
          onClick={onBack}
          className="px-4 py-2.5 min-h-[44px] rounded-2xl bg-amber-100 hover:bg-amber-200 active:scale-95 font-bold text-amber-900 text-base transition cursor-pointer"
        >
          ← {t.backHome}
        </button>

        <div className="text-center">
          <h1 className="text-lg sm:text-xl font-extrabold text-slate-800">{gameText.title}</h1>
          <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-slate-100 text-slate-600">
            {t.ageLabels[ageLevel]}
          </span>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={cycleTheme}
            className="px-3 py-2 min-h-[44px] rounded-2xl bg-slate-100 hover:bg-slate-200 font-bold text-xs sm:text-sm text-slate-700 cursor-pointer"
          >
            {t.themeLabels[themeMode]}
          </button>
          <div className="flex items-center gap-1.5 px-3 py-1.5 min-h-[44px] rounded-2xl bg-yellow-50 border border-yellow-200">
            <span className="text-lg">⭐</span>
            <span className="font-extrabold text-amber-700 text-base">
              {progress}/{total}
            </span>
          </div>
        </div>
      </header>

      {/* Progress Dots */}
      <div className="flex justify-center gap-2 py-2 px-4 bg-amber-50/50">
        {Array.from({ length: total }).map((_, idx) => (
          <div
            key={idx}
            className={`h-3 rounded-full transition-all duration-300 ${
              idx < progress ? 'w-7 bg-amber-400' : 'w-3 bg-slate-200'
            }`}
          />
        ))}
      </div>

      {/* Parent Co-play Tip & Principle */}
      <div className="mx-auto w-full max-w-3xl px-4 pt-3">
        <div className="rounded-2xl bg-sky-50 border-2 border-sky-100 px-4 py-2.5 flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2.5">
            <div className="flex items-start gap-2.5">
              <span className="text-xl leading-none mt-0.5">👨‍👩‍👧</span>
              <p className="text-sm text-sky-900 leading-relaxed">
                <strong className="font-bold">{t.parentTipLabel}：</strong>
                {gameText.parentTip}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowTheory((v) => !v)}
              className="shrink-0 px-3 py-1 rounded-xl bg-white border border-sky-200 hover:bg-sky-100 text-sky-800 font-bold text-xs cursor-pointer transition"
            >
              📖 {t.theoryPurposeLabel} {showTheory ? '▲' : '▼'}
            </button>
          </div>
          {showTheory && (
            <div className="rounded-xl bg-white/90 border border-sky-200 px-3.5 py-2.5 text-xs sm:text-sm text-slate-700 leading-relaxed">
              <strong className="text-sky-800">🧠 {lang === 'zh-TW' ? meta.theoryTagZh : meta.theoryTagEn}：</strong>
              {gameText.theoryPurpose}
            </div>
          )}
        </div>
      </div>

      {/* Main Play Area */}
      <main className="flex-1 flex flex-col items-center justify-center p-3 sm:p-4 md:p-6 max-w-5xl w-full mx-auto">
        {completed ? (
          <div className="w-full max-w-md bg-white rounded-3xl border-4 border-amber-200 p-8 text-center shadow-lg">
            <div className="text-6xl mb-3 animate-float-slow">{meta.stickerEmoji}</div>
            <h2 className="text-2xl font-extrabold text-amber-600 mb-2">{t.greatJob}</h2>
            <p className="text-slate-600 mb-4">{t.earnedStars}</p>
            <div className="flex justify-center gap-2 text-4xl mb-6">
              {Array.from({ length: starsEarned }).map((_, i) => (
                <span key={i}>⭐</span>
              ))}
            </div>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <button
                type="button"
                onClick={onReplay}
                className="px-6 py-3.5 rounded-2xl bg-emerald-500 hover:bg-emerald-600 active:scale-95 text-white font-extrabold text-lg shadow-sm cursor-pointer"
              >
                {t.playAgain}
              </button>
              <button
                type="button"
                onClick={onBack}
                className="px-6 py-3.5 rounded-2xl bg-amber-100 hover:bg-amber-200 active:scale-95 text-amber-900 font-extrabold text-lg cursor-pointer"
              >
                {t.backHome}
              </button>
            </div>
          </div>
        ) : (
          children
        )}
      </main>
    </div>
  );
};
