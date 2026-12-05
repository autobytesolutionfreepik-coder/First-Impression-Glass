'use client';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { useGSAP } from '@gsap/react';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, ScrollToPlugin, useGSAP);
  gsap.defaults({ ease: 'power3.out', duration: 0.9 });
}

/** Smooth-scroll to an in-page anchor (#id), offsetting the sticky header. */
export function scrollToHash(hash: string) {
  if (!hash.startsWith('#') || hash === '#') return;
  const el = document.querySelector(hash);
  if (!el) return;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  gsap.to(window, { duration: reduce ? 0 : 1.1, ease: 'power3.inOut', scrollTo: { y: el, offsetY: 80 } });
}

/** Anchor on this page → smooth scroll; anchor that only exists on the home page → open `/#id` (HashScroll lands it). */
export function goToHash(hash: string) {
  if (!hash.startsWith('#') || hash === '#') return;
  if (document.querySelector(hash)) scrollToHash(hash);
  else window.location.href = `/${hash}`;
}

export { gsap, ScrollTrigger, useGSAP };
