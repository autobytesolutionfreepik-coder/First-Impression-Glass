'use client';
/**
 * Tiny event bridge between the splash screen and the page intro animations.
 * Intro timelines call `onSplashDone(play)` so they start exactly when the
 * splash has finished — never hidden behind it.
 */
type Cb = () => void;

let done = false;
const listeners = new Set<Cb>();

export function markSplashDone() {
  if (done) return;
  done = true;
  listeners.forEach((cb) => cb());
  listeners.clear();
}

/** Runs `cb` once the splash is gone (immediately if it already is). Returns an unsubscribe fn. */
export function onSplashDone(cb: Cb): () => void {
  if (done) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export const SPLASH_SEEN_KEY = 'fig-splash-seen';
