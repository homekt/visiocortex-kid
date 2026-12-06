import Dexie, { type Table } from 'dexie';
import type { AgeLevel, GameId, KidProfileState, Language, PlaySessionRecord, ThemeMode } from '../core/types';

class VisioCortexKidDB extends Dexie {
  sessions!: Table<PlaySessionRecord, number>;
  profile!: Table<KidProfileState, string>;

  constructor() {
    super('visiocortex_kid_local_db');
    this.version(1).stores({
      sessions: '++id, gameId, playedAt',
      profile: 'id',
    });
  }
}

export const db = new VisioCortexKidDB();

const DEFAULT_PROFILE: KidProfileState = {
  id: 'default',
  totalStars: 0,
  unlockedStickers: [],
  preferredLanguage: 'zh-TW',
  preferredAgeLevel: 1,
  soundEnabled: true,
  themeMode: 'light',
};

export async function getKidProfile(): Promise<KidProfileState> {
  const existing = await db.profile.get('default');
  if (existing) return existing;
  await db.profile.put(DEFAULT_PROFILE);
  return { ...DEFAULT_PROFILE };
}

export async function updateKidProfile(patch: Partial<Omit<KidProfileState, 'id'>>): Promise<KidProfileState> {
  const current = await getKidProfile();
  const next: KidProfileState = { ...current, ...patch, id: 'default' };
  await db.profile.put(next);
  return next;
}

export async function recordGameWin(
  gameId: GameId,
  ageLevel: AgeLevel,
  starsEarned: number,
  completedRounds: number,
  stickerReward: string,
): Promise<KidProfileState> {
  const session: PlaySessionRecord = {
    gameId,
    ageLevel,
    starsEarned,
    completedRounds,
    playedAt: new Date().toISOString(),
  };
  await db.sessions.add(session);

  const current = await getKidProfile();
  const stickers = current.unlockedStickers.includes(stickerReward)
    ? current.unlockedStickers
    : [...current.unlockedStickers, stickerReward];

  return updateKidProfile({
    totalStars: current.totalStars + starsEarned,
    unlockedStickers: stickers,
  });
}

export async function getRecentSessions(limit = 20): Promise<PlaySessionRecord[]> {
  return db.sessions.orderBy('id').reverse().limit(limit).toArray();
}

export async function updatePreferences(
  lang: Language,
  ageLevel: AgeLevel,
  soundEnabled: boolean,
  themeMode?: ThemeMode,
): Promise<KidProfileState> {
  return updateKidProfile({
    preferredLanguage: lang,
    preferredAgeLevel: ageLevel,
    soundEnabled,
    ...(themeMode ? { themeMode } : {}),
  });
}
