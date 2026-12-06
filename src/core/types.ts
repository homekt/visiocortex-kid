export type Language = 'zh-TW' | 'en';

export type AgeLevel = 1 | 2 | 3; // 1: 3歲萌芽, 2: 4歲進階, 3: 5歲挑戰

export type ThemeMode = 'light' | 'eyecare' | 'dark';

export type GameCategory = 'visuomotor' | 'perception' | 'executive';

export type GameId =
  | 'trace-path'
  | 'cloud-wipe'
  | 'catch-fruit'
  | 'shadow-match'
  | 'peekaboo-bush'
  | 'block-builder'
  | 'sort-basket'
  | 'flip-memory'
  | 'pattern-train';

export interface GameMeta {
  id: GameId;
  category: GameCategory;
  accentColor: string;
  bgTint: string;
  stickerEmoji: string;
  theoryTagZh: string;
  theoryTagEn: string;
}

export interface PlaySessionRecord {
  id?: number;
  gameId: GameId;
  ageLevel: AgeLevel;
  starsEarned: number;
  completedRounds: number;
  playedAt: string;
}

export interface KidProfileState {
  id: string;
  totalStars: number;
  unlockedStickers: string[];
  preferredLanguage: Language;
  preferredAgeLevel: AgeLevel;
  soundEnabled: boolean;
  themeMode?: ThemeMode;
}
