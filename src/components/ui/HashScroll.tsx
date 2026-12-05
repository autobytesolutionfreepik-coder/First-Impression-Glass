'use client';
import { useEffect } from 'react';
import { scrollToHash } from '@/lib/gsap';
import { onSplashDone } from '@/lib/splash';

/**
 * Home page: links like `/#accessories` from other pages land on the right section.
 * The splash screen resets scroll to the top, so we scroll once it is gone, then
 * correct once more after images/3D have settled the layout.
 */
export default function HashScroll() {
  useEffect(() => {
    const hash = window.location.hash;
    if (!hash || hash === '#' || hash === '#home') return;
    const timers: number[] = [];
    const off = onSplashDone(() => {
      timers.push(window.setTimeout(() => scrollToHash(hash), 150));
      timers.push(
        window.setTimeout(() => {
          const el = document.querySelector(hash);
          if (el && Math.abs(el.getBoundingClientRect().top - 80) > 40) scrollToHash(hash);
        }, 1600),
      );
    });
    return () => {
      off();
      timers.forEach(clearTimeout);
    };
  }, []);
  return null;
}
