export type Language = 'zh-TW' | 'en';

export type AgeLevel = 1 | 2 | 3; // 1: 3歲基礎, 2: 4歲進階, 3: 5歲挑戰

export type GameId =
  | 'animal-hunt'
  | 'bubble-chase'
  | 'path-home'
  | 'day-night'
  | 'fish-direction'
  | 'snack-match'
  | 'memory-train'
  | 'singing-lily'
  | 'story-train';

export interface GameMeta {
  id: GameId;
  category: 'spatial' | 'attention' | 'memory';
  accentColor: string;
  bgTint: string;
  stickerEmoji: string;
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
}
