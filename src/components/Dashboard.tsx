import React from 'react';
import type { AgeLevel, GameId, KidProfileState, Language } from '../core/types';
import { GAME_LIST, TRANSLATIONS } from '../i18n/translations';

interface DashboardProps {
  profile: KidProfileState;
  onSelectGame: (gameId: GameId) => void;
  onChangeLang: (lang: Language) => void;
  onChangeAge: (age: AgeLevel) => void;
  onToggleSound: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  profile,
  onSelectGame,
  onChangeLang,
  onChangeAge,
  onToggleSound,
}) => {
  const lang = profile.preferredLanguage;
  const t = TRANSLATIONS[lang];
  const categories: Array<'spatial' | 'attention' | 'memory'> = ['spatial', 'attention', 'memory'];

  return (
    <div className="min-h-screen bg-[#FFFDF7] text-slate-800 pb-12">
      {/* Header */}
      <header className="bg-gradient-to-r from-amber-100 via-orange-50 to-sky-100 border-b-2 border-amber-200 px-4 py-5">
        <div className="max-w-5xl mx-auto flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          <div>
            <div className="flex items-center gap-2.5">
              <span className="text-3xl">🌟</span>
              <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight">
                {t.appName}
              </h1>
            </div>
            <p className="text-slate-600 font-medium mt-1">{t.appTagline}</p>
            <span className="inline-block mt-2 text-xs font-bold px-3 py-1 rounded-full bg-white/80 text-orange-700 border border-orange-200">
              👨‍👩‍👧 {t.parentModeBadge}
            </span>
          </div>

          {/* Controls */}
          <div className="flex flex-wrap items-center gap-2">
            <div className="flex items-center gap-1.5 px-3.5 py-2 rounded-2xl bg-white border-2 border-amber-200 shadow-xs">
              <span className="text-xl">⭐</span>
              <span className="font-extrabold text-amber-600 text-lg">{profile.totalStars}</span>
            </div>

            <button
              type="button"
              onClick={onToggleSound}
              className="px-3.5 py-2 rounded-2xl bg-white border-2 border-slate-200 hover:border-amber-300 font-bold text-sm cursor-pointer"
            >
              {profile.soundEnabled ? `🔊 ${t.soundOn}` : `🔇 ${t.soundOff}`}
            </button>

            <button
              type="button"
              onClick={() => onChangeLang(lang === 'zh-TW' ? 'en' : 'zh-TW')}
              className="px-3.5 py-2 rounded-2xl bg-white border-2 border-slate-200 hover:border-sky-300 font-bold text-sm cursor-pointer"
            >
              {lang === 'zh-TW' ? 'EN' : '繁中'}
            </button>
          </div>
        </div>
      </header>

      <main className="max-w-5xl mx-auto px-4 mt-6 space-y-8">
        {/* Age Level Selector */}
        <section className="bg-white rounded-3xl border-2 border-amber-100 p-4 shadow-xs">
          <div className="flex flex-wrap gap-2 justify-center sm:justify-start">
            {([1, 2, 3] as AgeLevel[]).map((lvl) => {
              const active = profile.preferredAgeLevel === lvl;
              return (
                <button
                  key={lvl}
                  type="button"
                  onClick={() => onChangeAge(lvl)}
                  className={`px-4 py-2.5 rounded-2xl font-bold text-sm sm:text-base transition cursor-pointer ${
                    active
                      ? 'bg-orange-500 text-white shadow-sm'
                      : 'bg-orange-50 text-orange-900 hover:bg-orange-100'
                  }`}
                >
                  {t.ageLabels[lvl]}
                </button>
              );
            })}
          </div>
        </section>

        {/* Sticker Album */}
        <section className="bg-white rounded-3xl border-2 border-yellow-200 p-4 shadow-xs">
          <h2 className="text-base font-extrabold text-amber-800 mb-2 flex items-center gap-2">
            <span>🎨</span> {t.stickersTitle} ({profile.unlockedStickers.length}/{GAME_LIST.length})
          </h2>
          {profile.unlockedStickers.length === 0 ? (
            <p className="text-sm text-slate-500">{t.noStickersYet}</p>
          ) : (
            <div className="flex flex-wrap gap-3">
              {profile.unlockedStickers.map((emoji) => (
                <span
                  key={emoji}
                  className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-2xl shadow-2xs"
                >
                  {emoji}
                </span>
              ))}
            </div>
          )}
        </section>

        {/* 9 Games by Category */}
        {categories.map((cat) => (
          <section key={cat} className="space-y-3">
            <h2 className="text-xl font-extrabold text-slate-800 px-1">{t.categories[cat]}</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {GAME_LIST.filter((g) => g.category === cat).map((game) => {
                const text = t.games[game.id];
                return (
                  <button
                    key={game.id}
                    type="button"
                    onClick={() => onSelectGame(game.id)}
                    className={`text-left rounded-3xl border-2 p-5 transition hover:-translate-y-0.5 hover:shadow-md active:scale-[0.98] cursor-pointer ${game.bgTint}`}
                  >
                    <div className="flex items-start justify-between mb-3">
                      <span className="text-4xl">{game.stickerEmoji}</span>
                      <span className="text-xs font-bold px-2.5 py-1 rounded-full bg-white/80 text-slate-600">
                        {text.cognitiveFocus.split('·')[0]?.trim()}
                      </span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-800 mb-1">{text.title}</h3>
                    <p className="text-sm text-slate-600 leading-snug mb-3">{text.subtitle}</p>
                    <div className="text-xs font-semibold text-slate-500">{text.cognitiveFocus}</div>
                  </button>
                );
              })}
            </div>
          </section>
        ))}

        {/* Non-Medical & IP Safety Footer */}
        <footer className="rounded-2xl bg-slate-100 border border-slate-200 p-4 text-xs text-slate-600 leading-relaxed">
          <p className="font-bold text-slate-700 mb-1">🛡️ VisioCortex Kid · Apache-2.0 Open Source</p>
          <p>{t.disclaimer}</p>
        </footer>
      </main>
    </div>
  );
};
