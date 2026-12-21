const BUDDY_EVENT_NAME = 'pythonlab:buddy-event';

/**
 * Emit a live event that CartoonBuddy listens to across the app.
 * @param {{ mood?: 'idle'|'cheer'|'dance'|'detective'|'trophy', animation?: 'jump'|'dance'|'spin'|'cheer', message?: string, xp?: number, sound?: 'pop'|'win'|'hint' }} detail
 */
export function emitBuddyEvent(detail) {
  if (typeof window === 'undefined') return;
  window.dispatchEvent(new CustomEvent(BUDDY_EVENT_NAME, { detail }));
}

export function subscribeBuddyEvents(handler) {
  if (typeof window === 'undefined') return () => {};
  const listener = (event) => handler(event.detail || {});
  window.addEventListener(BUDDY_EVENT_NAME, listener);
  return () => window.removeEventListener(BUDDY_EVENT_NAME, listener);
}

let audioCtx = null;

function getAudioContext() {
  if (typeof window === 'undefined') return null;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) audioCtx = new Ctx();
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Plays a gentle, joyful Web Audio API chime (no external audio assets required).
 * @param {'pop'|'win'|'hint'} kind
 */
export function playBuddyChime(kind = 'pop') {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    const notes =
      kind === 'win'
        ? [523.25, 659.25, 783.99, 1046.5]
        : kind === 'hint'
          ? [440, 554.37]
          : [587.33, 880];

    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = kind === 'win' ? 'triangle' : 'sine';
      osc.frequency.setValueAtTime(freq, now + idx * 0.08);
      gain.gain.setValueAtTime(0.001, now + idx * 0.08);
      gain.gain.exponentialRampToValueAtTime(0.08, now + idx * 0.08 + 0.02);
      gain.gain.exponentialRampToValueAtTime(0.001, now + idx * 0.08 + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + idx * 0.08);
      osc.stop(now + idx * 0.08 + 0.24);
    });
  } catch {
    // Ignore audio errors if autoplay policy blocks sound
  }
}
