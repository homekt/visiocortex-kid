import React from 'react';

export type ArtItemId =
  | 'cat'
  | 'dog'
  | 'bunny'
  | 'bear'
  | 'frog'
  | 'apple'
  | 'banana'
  | 'strawberry'
  | 'star'
  | 'sun'
  | 'moon'
  | 'fish'
  | 'carrot'
  | 'bone'
  | 'butterfly'
  | 'flower'
  | 'house'
  | 'pebble'
  | 'leaf';

interface ArtProps {
  id: ArtItemId;
  size?: number;
  className?: string;
  silhouette?: boolean;
}

/**
 * 100% original programmatic SVG illustrations.
 * Eliminates third-party illustration copyright/royalty risks.
 */
export const OriginalArt: React.FC<ArtProps> = ({ id, size = 64, className = '', silhouette = false }) => {
  const combinedClass = `${className} ${silhouette ? 'brightness-0 opacity-75' : ''}`.trim();
  switch (id) {
    case 'cat':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="cat">
          <polygon points="16,32 22,12 36,24" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <polygon points="64,32 58,12 44,24" fill="#FDBA74" stroke="#EA580C" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="40" cy="46" r="24" fill="#FED7AA" stroke="#EA580C" strokeWidth="3" />
          <circle cx="31" cy="43" r="3.5" fill="#1E293B" />
          <circle cx="49" cy="43" r="3.5" fill="#1E293B" />
          <polygon points="40,51 36,47 44,47" fill="#FB7185" />
          <path d="M33 55 Q40 60 47 55" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'dog':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="dog">
          <ellipse cx="18" cy="44" rx="8" ry="16" fill="#B45309" />
          <ellipse cx="62" cy="44" rx="8" ry="16" fill="#B45309" />
          <circle cx="40" cy="44" r="23" fill="#FDE68A" stroke="#B45309" strokeWidth="3" />
          <circle cx="32" cy="40" r="3.5" fill="#1E293B" />
          <circle cx="48" cy="40" r="3.5" fill="#1E293B" />
          <ellipse cx="40" cy="49" rx="5" ry="3.5" fill="#1E293B" />
          <path d="M34 55 Q40 61 46 55" fill="none" stroke="#1E293B" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'bunny':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="bunny">
          <ellipse cx="30" cy="20" rx="6" ry="15" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
          <ellipse cx="50" cy="20" rx="6" ry="15" fill="#FCE7F3" stroke="#EC4899" strokeWidth="3" />
          <circle cx="40" cy="49" r="21" fill="#FFF1F2" stroke="#EC4899" strokeWidth="3" />
          <circle cx="32" cy="46" r="3.5" fill="#1E293B" />
          <circle cx="48" cy="46" r="3.5" fill="#1E293B" />
          <circle cx="40" cy="52" r="3" fill="#F43F5E" />
        </svg>
      );
    case 'bear':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="bear">
          <circle cx="22" cy="24" r="9" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <circle cx="58" cy="24" r="9" fill="#D97706" stroke="#92400E" strokeWidth="3" />
          <circle cx="40" cy="45" r="23" fill="#F59E0B" stroke="#92400E" strokeWidth="3" />
          <ellipse cx="40" cy="51" rx="10" ry="8" fill="#FEF3C7" />
          <circle cx="31" cy="40" r="3.5" fill="#1E293B" />
          <circle cx="49" cy="40" r="3.5" fill="#1E293B" />
          <circle cx="40" cy="48" r="3.5" fill="#1E293B" />
        </svg>
      );
    case 'frog':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="frog">
          <circle cx="26" cy="28" r="9" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <circle cx="54" cy="28" r="9" fill="#4ADE80" stroke="#15803D" strokeWidth="3" />
          <circle cx="26" cy="28" r="4" fill="#1E293B" />
          <circle cx="54" cy="28" r="4" fill="#1E293B" />
          <ellipse cx="40" cy="49" rx="25" ry="19" fill="#86EFAC" stroke="#15803D" strokeWidth="3" />
          <path d="M28 52 Q40 62 52 52" fill="none" stroke="#15803D" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
    case 'apple':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="apple">
          <path d="M40 20 L40 12" stroke="#78350F" strokeWidth="4" strokeLinecap="round" />
          <ellipse cx="48" cy="16" rx="8" ry="4" transform="rotate(-25 48 16)" fill="#4ADE80" />
          <path d="M40 24 C22 18 14 36 18 52 C22 66 34 70 40 66 C46 70 58 66 62 52 C66 36 58 18 40 24 Z" fill="#EF4444" stroke="#B91C1C" strokeWidth="3" />
          <ellipse cx="29" cy="36" rx="3" ry="6" transform="rotate(-20 29 36)" fill="#FCA5A5" />
        </svg>
      );
    case 'banana':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="banana">
          <path d="M22 58 C34 66 58 58 62 24 C63 18 56 16 54 22 C49 44 36 50 22 48 C16 47 16 55 22 58 Z" fill="#FACC15" stroke="#CA8A04" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'strawberry':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="strawberry">
          <path d="M22 30 C22 20 58 20 58 30 C58 50 46 68 40 68 C34 68 22 50 22 30 Z" fill="#F43F5E" stroke="#BE123C" strokeWidth="3" />
          <path d="M26 26 L34 18 L40 25 L46 18 L54 26 Z" fill="#22C55E" stroke="#15803D" strokeWidth="2" strokeLinejoin="round" />
          <circle cx="34" cy="38" r="2" fill="#FEF08A" />
          <circle cx="46" cy="38" r="2" fill="#FEF08A" />
          <circle cx="40" cy="48" r="2" fill="#FEF08A" />
        </svg>
      );
    case 'star':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="star">
          <polygon points="40,12 48,30 68,32 53,45 57,65 40,55 23,65 27,45 12,32 32,30" fill="#FBBF24" stroke="#D97706" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'sun':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="sun">
          <circle cx="40" cy="40" r="18" fill="#FBBF24" stroke="#EA580C" strokeWidth="3" />
          <path d="M40 10V17 M40 63V70 M10 40H17 M63 40H70 M19 19L24 24 M56 56L61 61 M61 19L56 24 M24 56L19 61" stroke="#F59E0B" strokeWidth="4" strokeLinecap="round" />
          <circle cx="34" cy="38" r="2.5" fill="#1E293B" />
          <circle cx="46" cy="38" r="2.5" fill="#1E293B" />
          <path d="M35 45 Q40 49 45 45" fill="none" stroke="#1E293B" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );
    case 'moon':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="moon">
          <path d="M50 16 C32 18 20 33 22 50 C24 62 36 70 52 66 C40 62 34 50 36 38 C38 27 44 20 50 16 Z" fill="#A78BFA" stroke="#6D28D9" strokeWidth="3" strokeLinejoin="round" />
          <circle cx="56" cy="28" r="3" fill="#FDE047" />
          <circle cx="62" cy="42" r="2" fill="#FDE047" />
        </svg>
      );
    case 'fish':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="fish">
          <polygon points="18,40 8,28 8,52" fill="#38BDF8" stroke="#0284C7" strokeWidth="3" strokeLinejoin="round" />
          <ellipse cx="44" cy="40" rx="22" ry="15" fill="#7DD3FC" stroke="#0284C7" strokeWidth="3" />
          <circle cx="54" cy="36" r="3.5" fill="#1E293B" />
          <path d="M40 34 Q44 40 40 46" fill="none" stroke="#0284C7" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      );
    case 'carrot':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="carrot">
          <path d="M36 22 L30 12 M40 22 L40 10 M44 22 L50 12" stroke="#22C55E" strokeWidth="4" strokeLinecap="round" />
          <polygon points="26,24 54,24 40,68" fill="#FB923C" stroke="#C2410C" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'bone':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="bone">
          <path d="M22 32 A7 7 0 1 1 26 42 L54 42 A7 7 0 1 1 58 32 A7 7 0 1 1 54 48 L26 48 A7 7 0 1 1 22 32 Z" fill="#F8FAFC" stroke="#64748B" strokeWidth="3" strokeLinejoin="round" />
        </svg>
      );
    case 'butterfly':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="butterfly">
          <ellipse cx="26" cy="32" rx="14" ry="12" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
          <ellipse cx="54" cy="32" rx="14" ry="12" fill="#F472B6" stroke="#BE185D" strokeWidth="2.5" />
          <ellipse cx="28" cy="50" rx="10" ry="9" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.5" />
          <ellipse cx="52" cy="50" rx="10" ry="9" fill="#FBCFE8" stroke="#BE185D" strokeWidth="2.5" />
          <rect x="37" y="24" width="6" height="34" rx="3" fill="#475569" />
        </svg>
      );
    case 'flower':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="flower">
          <circle cx="40" cy="22" r="10" fill="#FB7185" />
          <circle cx="56" cy="34" r="10" fill="#FB7185" />
          <circle cx="50" cy="54" r="10" fill="#FB7185" />
          <circle cx="30" cy="54" r="10" fill="#FB7185" />
          <circle cx="24" cy="34" r="10" fill="#FB7185" />
          <circle cx="40" cy="40" r="10" fill="#FACC15" stroke="#CA8A04" strokeWidth="2" />
        </svg>
      );
    case 'house':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="house">
          <polygon points="12,38 40,14 68,38" fill="#FB7185" stroke="#BE123C" strokeWidth="3" strokeLinejoin="round" />
          <rect x="20" y="38" width="40" height="28" rx="4" fill="#FEF3C7" stroke="#D97706" strokeWidth="3" />
          <rect x="34" y="48" width="12" height="18" rx="2" fill="#92400E" />
        </svg>
      );
    case 'pebble':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="pebble">
          <path d="M16 48 C14 30 30 22 46 24 C62 26 68 40 62 54 C56 64 20 64 16 48 Z" fill="#94A3B8" stroke="#475569" strokeWidth="3" />
          <ellipse cx="34" cy="36" rx="6" ry="3" fill="#CBD5E1" />
        </svg>
      );
    case 'leaf':
      return (
        <svg width={size} height={size} viewBox="0 0 80 80" className={combinedClass} aria-label="leaf">
          <path d="M18 58 C18 30 42 18 64 20 C62 46 44 64 18 58 Z" fill="#84CC16" stroke="#4D7C0F" strokeWidth="3" strokeLinejoin="round" />
          <path d="M16 60 L50 32" stroke="#4D7C0F" strokeWidth="3" strokeLinecap="round" />
        </svg>
      );
  }
};
