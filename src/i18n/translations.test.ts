import { describe, expect, it } from 'vitest';
import { GAME_LIST, TRANSLATIONS } from './translations';

describe('VisioCortex Kid translations & IP safety', () => {
  it('defines all 9 games with complete zh-TW and en parent tips', () => {
    expect(GAME_LIST).toHaveLength(9);
    for (const game of GAME_LIST) {
      expect(TRANSLATIONS['zh-TW'].games[game.id].title.length).toBeGreaterThan(0);
      expect(TRANSLATIONS['zh-TW'].games[game.id].parentTip.length).toBeGreaterThan(0);
      expect(TRANSLATIONS['zh-TW'].games[game.id].theoryPurpose.length).toBeGreaterThan(0);
      expect(TRANSLATIONS.en.games[game.id].title.length).toBeGreaterThan(0);
      expect(TRANSLATIONS.en.games[game.id].parentTip.length).toBeGreaterThan(0);
      expect(TRANSLATIONS.en.games[game.id].theoryPurpose.length).toBeGreaterThan(0);
    }
  });

  it('includes explicit non-medical disclaimer in both languages', () => {
    expect(TRANSLATIONS['zh-TW'].disclaimer).toContain('非醫療器材');
    expect(TRANSLATIONS.en.disclaimer).toContain('Not a medical device');
  });
});
