'use client';
import { useRef } from 'react';
import Box from '@mui/material/Box';
import { gsap, useGSAP } from '@/lib/gsap';
import { fonts } from '@/theme/tokens';

/** Lattice lines of the mark, split so each one can be "drawn" on its own. */
const SLASH = ['M6 18L18 6', 'M6 30L30 6', 'M6 42L42 6', 'M6 54L54 6', 'M18 54L54 18', 'M30 54L54 30', 'M42 54L54 42'];
const BACKSLASH = ['M42 6L54 18', 'M30 6L54 30', 'M18 6L54 42', 'M6 6L54 54', 'M6 18L42 54', 'M6 30L30 54', 'M6 42L18 54'];
const WORDS = ['First', 'Impression', 'Glass'];

type Props = {
  /** 'dark' = white wordmark for dark backgrounds (splash) */
  variant?: 'light' | 'dark';
  /** start the animation (set false to wait, e.g. until fonts load) */
  play?: boolean;
  /** seconds — quick replay for returning visitors */
  speed?: number;
  onComplete?: () => void;
};

/**
 * Animated First Impression Glass mark.
 * Sequence: frame draws → inner pane draws → lattice draws in a diamond sweep →
 * glass fill fades in → light shimmer passes across → wordmark rises letter by letter.
 */
export default function AnimatedLogo({ variant = 'dark', play = true, speed = 1, onComplete }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const ink = variant === 'dark' ? '#FFFFFF' : '#000000';

  useGSAP(
    () => {
      if (!play) return;
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (reduce) {
        gsap.set(q('.lg-draw'), { strokeDashoffset: 0 });
        gsap.set(q('.lg-fill'), { autoAlpha: 1 });
        gsap.set(q('.lg-char'), { autoAlpha: 1, yPercent: 0, y: 0 });
        onComplete?.();
        return;
      }

      const tl = gsap.timeline({ defaults: { ease: 'power3.inOut' }, onComplete });
      tl.timeScale(speed);
      tl.to(q('.lg-frame'), { strokeDashoffset: 0, duration: 0.9 })
        .to(q('.lg-pane'), { strokeDashoffset: 0, duration: 0.7 }, '-=0.45')
        .to(q('.lg-line'), { strokeDashoffset: 0, duration: 0.55, stagger: { each: 0.035, from: 'center' } }, '-=0.35')
        .to(q('.lg-fill'), { autoAlpha: 1, duration: 0.6, ease: 'power2.out' }, '-=0.3')
        .fromTo(q('.lg-shine'), { attr: { x: -40 } }, { attr: { x: 70 }, duration: 0.9, ease: 'power2.inOut' }, '-=0.4')
        .fromTo(q('.lg-char'), { y: 0, yPercent: 110, autoAlpha: 0 }, { y: 0, yPercent: 0, autoAlpha: 1, duration: 0.7, ease: 'expo.out', stagger: 0.025 }, '-=0.8')
        .fromTo(q('.lg-mark'), { scale: 0.96 }, { scale: 1, duration: 0.8, ease: 'back.out(2)' }, '-=0.9');
    },
    { scope: root, dependencies: [play] },
  );

  return (
    <Box ref={root} sx={{ display: 'inline-flex', alignItems: 'center', gap: { xs: 1.5, md: 2.25 }, color: ink }}>
      <Box
        component="svg"
        className="lg-mark"
        viewBox="0 0 60 60"
        aria-hidden
        sx={{ width: { xs: 76, md: 104 }, height: { xs: 76, md: 104 }, flexShrink: 0, overflow: 'visible', filter: 'drop-shadow(0 0 18px rgba(62,193,243,.35))' }}
      >
        <defs>
          <clipPath id="lg-clip">
            <rect x="6" y="6" width="48" height="48" />
          </clipPath>
          <linearGradient id="lg-shine-grad" x1="0" x2="1">
            <stop offset="0" stopColor="#fff" stopOpacity="0" />
            <stop offset="0.5" stopColor="#fff" stopOpacity="0.85" />
            <stop offset="1" stopColor="#fff" stopOpacity="0" />
          </linearGradient>
        </defs>
        {/* glass fill */}
        <rect className="lg-fill" x="6" y="6" width="48" height="48" fill="#EAF8FE" fillOpacity={variant === 'dark' ? 0.16 : 1} style={{ opacity: 0, visibility: 'hidden' }} />
        {/* outer frame + inner pane (pathLength=1 → dash animation is size independent) */}
        <rect className="lg-draw lg-frame" x="1.5" y="1.5" width="57" height="57" fill="none" stroke="#3EC1F3" strokeWidth="2" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
        <rect className="lg-draw lg-pane" x="6" y="6" width="48" height="48" fill="none" stroke="#3EC1F3" strokeWidth="1.4" pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
        <g stroke="#3EC1F3" strokeWidth="1.4" fill="none" strokeLinecap="round">
          {[...SLASH, ...BACKSLASH].map((d) => (
            <path key={d} className="lg-draw lg-line" d={d} pathLength={1} strokeDasharray="1" strokeDashoffset="1" />
          ))}
        </g>
        {/* light sweep */}
        <g clipPath="url(#lg-clip)">
          <rect className="lg-shine" x="-40" y="-10" width="22" height="80" fill="url(#lg-shine-grad)" transform="skewX(-20)" />
        </g>
      </Box>

      <Box
        component="span"
        aria-label="First Impression Glass"
        sx={{ fontFamily: fonts.heading, fontWeight: 500, fontSize: { xs: 26, md: 38 }, lineHeight: 1.02, textTransform: 'uppercase', letterSpacing: '.02em' }}
      >
        {WORDS.map((w) => (
          <Box key={w} component="span" aria-hidden sx={{ display: 'block', overflow: 'hidden', pb: '0.04em' }}>
            {w.split('').map((ch, i) => (
              <Box key={i} component="span" className="lg-char" sx={{ display: 'inline-block', transform: 'translateY(110%)', opacity: 0, visibility: 'hidden' }}>
                {ch}
              </Box>
            ))}
          </Box>
        ))}
      </Box>
    </Box>
  );
}
