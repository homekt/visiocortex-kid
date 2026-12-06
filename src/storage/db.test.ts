import 'fake-indexeddb/auto';
import { beforeEach, describe, expect, it } from 'vitest';
import { db, getKidProfile, getRecentSessions, recordGameWin, updatePreferences } from './db';

describe('VisioCortex Kid local IndexedDB storage', () => {
  beforeEach(async () => {
    await db.sessions.clear();
    await db.profile.clear();
  });

  it('initializes default profile and accumulates stars & unique stickers', async () => {
    const initial = await getKidProfile();
    expect(initial.totalStars).toBe(0);
    expect(initial.unlockedStickers).toEqual([]);

    const afterFirst = await recordGameWin('animal-hunt', 1, 3, 5, '🦁');
    expect(afterFirst.totalStars).toBe(3);
    expect(afterFirst.unlockedStickers).toEqual(['🦁']);

    const afterRepeat = await recordGameWin('animal-hunt', 2, 3, 5, '🦁');
    expect(afterRepeat.totalStars).toBe(6);
    expect(afterRepeat.unlockedStickers).toEqual(['🦁']);

    const sessions = await getRecentSessions();
    expect(sessions).toHaveLength(2);
  });

  it('persists language, age level, and sound preferences', async () => {
    const updated = await updatePreferences('en', 3, false);
    expect(updated.preferredLanguage).toBe('en');
    expect(updated.preferredAgeLevel).toBe(3);
    expect(updated.soundEnabled).toBe(false);
  });
});
