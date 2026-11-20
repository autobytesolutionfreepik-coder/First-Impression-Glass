'use client';
/**
 * Event bridge between the splash screen and the page intro animations.
 * Intro timelines call `onSplashDone(play)` so they start exactly when the
 * splash has finished on the home page — and run immediately on inner pages.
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

/** Runs `cb` once the splash is gone (immediately if already done or on an inner page). */
export function onSplashDone(cb: Cb): () => void {
  const isInnerPage = typeof window !== 'undefined' && window.location.pathname !== '/';
  if (done || isInnerPage) {
    cb();
    return () => {};
  }
  listeners.add(cb);
  return () => listeners.delete(cb);
}

export const SPLASH_SEEN_KEY = 'fig-splash-seen';
