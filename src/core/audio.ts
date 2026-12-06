/**
 * 100% Web Audio API procedural sound synthesizer.
 * Zero external audio files — eliminates third-party audio copyright/licensing risks
 * and guarantees instant offline playback.
 */

let sharedCtx: AudioContext | null = null;
let soundEnabled = true;

function getCtx(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;
  if (!sharedCtx) {
    sharedCtx = new AudioCtx();
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {});
  }
  return sharedCtx;
}

export function setSoundEnabled(enabled: boolean): void {
  soundEnabled = enabled;
}

export function isSoundEnabled(): boolean {
  return soundEnabled;
}

export function playTone(freq: number, durationMs = 180, type: OscillatorType = 'sine', volume = 0.16): void {
  if (!soundEnabled) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(volume, now + 0.02);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationMs / 1000);

  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start(now);
  osc.stop(now + durationMs / 1000 + 0.02);
}

export function playSuccessChime(): void {
  playTone(523.25, 130, 'triangle', 0.16); // C5
  setTimeout(() => playTone(659.25, 160, 'triangle', 0.16), 90); // E5
  setTimeout(() => playTone(783.99, 220, 'triangle', 0.18), 180); // G5
}

export function playGentleNudge(): void {
  // Soft, non-punitive warm tone (never a harsh buzzer)
  playTone(329.63, 160, 'sine', 0.1); // E4
}

export function playPopSound(): void {
  playTone(587.33, 90, 'sine', 0.14);
}

export function playSnapSound(): void {
  playTone(440, 70, 'triangle', 0.15);
  setTimeout(() => playTone(659.25, 100, 'triangle', 0.15), 55);
}

export function playTrainWhistle(): void {
  playTone(523.25, 180, 'triangle', 0.15);
  setTimeout(() => playTone(659.25, 240, 'triangle', 0.16), 140);
}

export function playCelebrationFanfare(): void {
  const notes = [523.25, 587.33, 659.25, 783.99, 1046.5];
  notes.forEach((n, idx) => {
    setTimeout(() => playTone(n, 200, 'triangle', 0.16), idx * 100);
  });
}

export const LILY_NOTES = [261.63, 293.66, 329.63, 392.0, 440.0, 523.25] as const;

export function speakPrompt(text: string, lang: 'zh-TW' | 'en'): void {
  if (!soundEnabled || typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = lang === 'zh-TW' ? 'zh-TW' : 'en-US';
    utter.rate = 0.92;
    utter.pitch = 1.1;
    window.speechSynthesis.speak(utter);
  } catch {
    // Graceful fallback if speech synthesis is unavailable
  }
}
