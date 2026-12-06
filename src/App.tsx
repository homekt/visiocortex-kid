import React, { useEffect, useState } from 'react';
import type { AgeLevel, GameId, KidProfileState, Language } from './core/types';
import { playCelebrationFanfare, setSoundEnabled } from './core/audio';
import { getKidProfile, recordGameWin, updatePreferences } from './storage/db';
import { GAME_LIST } from './i18n/translations';
import { Dashboard } from './components/Dashboard';
import { GameShell } from './components/GameShell';
import { AnimalHuntGame } from './games/AnimalHuntGame';
import { BubbleChaseGame } from './games/BubbleChaseGame';
import { PathHomeGame } from './games/PathHomeGame';
import { DayNightGame } from './games/DayNightGame';
import { FishDirectionGame } from './games/FishDirectionGame';
import { SnackMatchGame } from './games/SnackMatchGame';
import { MemoryTrainGame } from './games/MemoryTrainGame';
import { SingingLilyGame } from './games/SingingLilyGame';
import { StoryTrainGame } from './games/StoryTrainGame';

export const App: React.FC = () => {
  const [profile, setProfile] = useState<KidProfileState | null>(null);
  const [activeGame, setActiveGame] = useState<GameId | null>(null);
  const [progress, setProgress] = useState(0);
  const [total, setTotal] = useState(5);
  const [completed, setCompleted] = useState(false);
  const [earnedStars, setEarnedStars] = useState(3);
  const [runKey, setRunKey] = useState(0);

  useEffect(() => {
    getKidProfile().then((p) => {
      setProfile(p);
      setSoundEnabled(p.soundEnabled);
    });
  }, []);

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
    setTotal(gameId === 'story-train' || gameId === 'path-home' || gameId === 'singing-lily' ? 3 : gameId === 'bubble-chase' ? 4 : 5);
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
    const updated = await updatePreferences(profile.preferredLanguage, profile.preferredAgeLevel, nextSound);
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
      progress={progress}
      total={total}
      completed={completed}
      starsEarned={earnedStars}
      onBack={() => setActiveGame(null)}
      onReplay={() => handleSelectGame(activeGame)}
    >
      <React.Fragment key={runKey}>
        {activeGame === 'animal-hunt' && <AnimalHuntGame {...gameProps} />}
        {activeGame === 'bubble-chase' && <BubbleChaseGame {...gameProps} />}
        {activeGame === 'path-home' && <PathHomeGame {...gameProps} />}
        {activeGame === 'day-night' && <DayNightGame {...gameProps} />}
        {activeGame === 'fish-direction' && <FishDirectionGame {...gameProps} />}
        {activeGame === 'snack-match' && <SnackMatchGame {...gameProps} />}
        {activeGame === 'memory-train' && <MemoryTrainGame {...gameProps} />}
        {activeGame === 'singing-lily' && <SingingLilyGame {...gameProps} />}
        {activeGame === 'story-train' && <StoryTrainGame {...gameProps} />}
      </React.Fragment>
    </GameShell>
  );
};

export default App;
