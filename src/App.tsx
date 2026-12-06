import React, { useEffect, useState } from 'react';
import type { AgeLevel, GameId, KidProfileState, Language, ThemeMode } from './core/types';
import { playCelebrationFanfare, setSoundEnabled } from './core/audio';
import { getKidProfile, recordGameWin, updatePreferences } from './storage/db';
import { GAME_LIST } from './i18n/translations';
import { Dashboard } from './components/Dashboard';
import { GameShell } from './components/GameShell';
import { TracePathGame } from './games/TracePathGame';
import { CloudWipeGame } from './games/CloudWipeGame';
import { CatchFruitGame } from './games/CatchFruitGame';
import { ShadowMatchGame } from './games/ShadowMatchGame';
import { PeekabooBushGame } from './games/PeekabooBushGame';
import { BlockBuilderGame } from './games/BlockBuilderGame';
import { SortBasketGame } from './games/SortBasketGame';
import { FlipMemoryGame } from './games/FlipMemoryGame';
import { PatternTrainGame } from './games/PatternTrainGame';

function getInitialTotal(gameId: GameId, ageLevel: AgeLevel): number {
  switch (gameId) {
    case 'trace-path':
    case 'block-builder':
    case 'pattern-train':
      return 3;
    case 'cloud-wipe':
    case 'shadow-match':
    case 'peekaboo-bush':
    case 'sort-basket':
      return 4;
    case 'catch-fruit':
      return ageLevel === 1 ? 5 : ageLevel === 2 ? 6 : 8;
    case 'flip-memory':
      return ageLevel === 1 ? 2 : ageLevel === 2 ? 3 : 4;
  }
}

export const App: React.FC = () => {
  const [profile, setProfile] = useState<KidProfileState | null>(null);
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(4);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    getKidProfile().then((p) => {
      setProfile(p);
      setSoundEnabled(p.soundEnabled);
      document.documentElement.dataset.theme = p.themeMode ?? 'light';
    });
  }, []);

  useEffect(() => {
    if (profile) {
      document.documentElement.dataset.theme = profile.themeMode ?? 'light';
    }
  }, [profile]);

  if (!profile) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#FFFDF7] text-amber-600 font-bold text-xl">
        🌟 Loading VisioCortex Kid...
      </div>
    );
  }

  const handleSelectGame = (gameId: GameId) => {
    setActiveGame(gameId);
    setProgress(0);
    setTotal(getInitialTotal(gameId, profile.preferredAgeLevel));
    setCompleted(false);
    setRunKey((k) => k + 1);
  };

  const handleComplete = async (stars: number) => {
    if (!activeGame) return;
    playCelebrationFanfare();
    setEarnedStars(stars);
    setCompleted(true);
    const meta = GAME_LIST.find((g) => g.id === activeGame)!;
    const updated = await recordGameWin(
      activeGame,
      profile.preferredAgeLevel,
      stars,
      total,
      meta.stickerEmoji,
    );
    setProfile(updated);
  };

  const handleChangeLang = async (lang: Language) => {
    const updated = await updatePreferences(lang, profile.preferredAgeLevel, profile.soundEnabled);
    setProfile(updated);
  };

  const handleChangeAge = async (age: AgeLevel) => {
    const updated = await updatePreferences(profile.preferredLanguage, age, profile.soundEnabled);
    setProfile(updated);
  };

  const handleToggleSound = async () => {
    const nextSound = !profile.soundEnabled;
    setSoundEnabled(nextSound);
    const updated = await updatePreferences(profile.preferredLanguage, profile.preferredAgeLevel, nextSound, profile.themeMode);
    setProfile(updated);
  };

  const handleChangeTheme = async (theme: ThemeMode) => {
    document.documentElement.dataset.theme = theme;
    const updated = await updatePreferences(profile.preferredLanguage, profile.preferredAgeLevel, profile.soundEnabled, theme);
    setProfile(updated);
  };

  if (!activeGame) {
    return (
      <Dashboard
        profile={profile}
        onSelectGame={handleSelectGame}
        onChangeLang={handleChangeLang}
        onChangeAge={handleChangeAge}
        onToggleSound={handleToggleSound}
        onChangeTheme={handleChangeTheme}
      />
    );
  }

  const gameProps = {
    ageLevel: profile.preferredAgeLevel,
    lang: profile.preferredLanguage,
    onProgress: (done: number, tot: number) => {
      setProgress(done);
      setTotal(tot);
    },
    onComplete: handleComplete,
  };

  return (
    <GameShell
      gameId={activeGame}
      lang={profile.preferredLanguage}
      ageLevel={profile.preferredAgeLevel}
      themeMode={profile.themeMode ?? 'light'}
      onChangeTheme={handleChangeTheme}
      progress={progress}
      total={total}
      completed={completed}
      starsEarned={earnedStars}
      onBack={() => setActiveGame(null)}
      onReplay={() => handleSelectGame(activeGame)}
    >
      <div key={`${activeGame}-${runKey}`} className="w-full flex justify-center">
        {activeGame === 'trace-path' && <TracePathGame {...gameProps} />}
        {activeGame === 'cloud-wipe' && <CloudWipeGame {...gameProps} />}
        {activeGame === 'catch-fruit' && <CatchFruitGame {...gameProps} />}
        {activeGame === 'shadow-match' && <ShadowMatchGame {...gameProps} />}
        {activeGame === 'peekaboo-bush' && <PeekabooBushGame {...gameProps} />}
        {activeGame === 'block-builder' && <BlockBuilderGame {...gameProps} />}
        {activeGame === 'sort-basket' && <SortBasketGame {...gameProps} />}
        {activeGame === 'flip-memory' && <FlipMemoryGame {...gameProps} />}
        {activeGame === 'pattern-train' && <PatternTrainGame {...gameProps} />}
      </div>
    </GameShell>
  );
};

export default App;
