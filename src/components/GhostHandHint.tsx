import React from 'react';

interface GhostHandHintProps {
  mode: 'slide' | 'wipe';
  label?: string;
}

/**
 * Zero-reading visual affordance cue for 3-5yo children.
 */
export const GhostHandHint: React.FC<GhostHandHintProps> = ({ mode, label }) => {
  return (
    <div className="pointer-events-none flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-100/90 border border-amber-300 text-amber-900 text-xs sm:text-sm font-bold shadow-xs">
      <span className={mode === 'slide' ? 'inline-block animate-hand-slide' : 'inline-block animate-hand-wipe'}>
        👆
      </span>
      {label && <span>{label}</span>}
    </div>
  );
};
