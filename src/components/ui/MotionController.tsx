'use client';
import { useGSAP, gsap, ScrollTrigger } from '@/lib/gsap';

const FROM: Record<string, gsap.TweenVars> = {
  up: { y: 48, autoAlpha: 0 },
  down: { y: -40, autoAlpha: 0 },
  left: { x: -64, autoAlpha: 0 },
  right: { x: 64, autoAlpha: 0 },
  scale: { scale: 0.92, autoAlpha: 0 },
  fade: { autoAlpha: 0 },
};

/**
 * One global controller for every `[data-reveal]` element on the page
 * (see AGENTS.md §6). Also drives `[data-parallax]` images.
 */
export default function MotionController() {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const els = gsap.utils.toArray<HTMLElement>('[data-reveal]');
      els.forEach((el) => gsap.set(el, FROM[el.dataset.reveal || 'up'] ?? FROM.up));

      // IntersectionObserver is immune to late layout shifts (images, 3D canvas, fonts)
      const io = new IntersectionObserver(
        (entries) => {
          const batch = entries.filter((e) => e.isIntersecting).map((e) => e.target as HTMLElement);
          if (!batch.length) return;
          batch.forEach((el) => io.unobserve(el));
          gsap.to(batch, { x: 0, y: 0, scale: 1, autoAlpha: 1, duration: 1, ease: 'expo.out', stagger: 0.1, overwrite: true });
        },
        { rootMargin: '0px 0px -8% 0px', threshold: 0 },
      );
      els.forEach((el) => io.observe(el));

      gsap.utils.toArray<HTMLElement>('[data-parallax]').forEach((el) => {
        const amount = Number(el.dataset.parallax || 12);
        gsap.fromTo(
          el,
          { yPercent: -amount / 2 },
          { yPercent: amount / 2, ease: 'none', scrollTrigger: { trigger: el.parentElement, start: 'top bottom', end: 'bottom top', scrub: true } },
        );
      });

      // refresh once fonts/images settle
      const t = setTimeout(() => ScrollTrigger.refresh(), 800);
      const onLoad = () => ScrollTrigger.refresh();
      window.addEventListener('load', onLoad);
      return () => {
        clearTimeout(t);
        io.disconnect();
        window.removeEventListener('load', onLoad);
      };
    });

    mm.add('(prefers-reduced-motion: reduce)', () => {
      gsap.set('[data-reveal]', { autoAlpha: 1, clearProps: 'transform' });
    });
  });

  return null;
}
