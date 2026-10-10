'use client';
import { useEffect, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import AnimatedLogo from '@/components/ui/AnimatedLogo';
import { gsap, ScrollTrigger, useGSAP } from '@/lib/gsap';
import { markSplashDone, SPLASH_SEEN_KEY } from '@/lib/splash';
import { colors, fonts } from '@/theme/tokens';

const MIN_FIRST_VISIT = 2.6; // s — long enough for the full logo animation
const MIN_RETURN_VISIT = 0.9; // s — same session, short replay
const MAX_WAIT = 7; // s — never trap the user behind the splash

/** Resolves when the things the first screen needs are ready. Reports 0–1. */
function trackLoading(onProgress: (p: number) => void) {
  const steps: Promise<unknown>[] = [
    new Promise<void>((r) => (document.readyState !== 'loading' ? r() : document.addEventListener('DOMContentLoaded', () => r(), { once: true }))),
    document.fonts?.ready ?? Promise.resolve(),
    new Promise<void>((r) => {
      const img = document.querySelector<HTMLImageElement>('#home img');
      if (!img || img.complete) return r();
      img.addEventListener('load', () => r(), { once: true });
      img.addEventListener('error', () => r(), { once: true });
    }),
    new Promise<void>((r) => (document.readyState === 'complete' ? r() : window.addEventListener('load', () => r(), { once: true }))),
  ];
  let doneCount = 0;
  steps.forEach((s) => s.then(() => onProgress(++doneCount / steps.length)));
  return Promise.all(steps);
}

export default function SplashScreen() {
  const root = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(true);
  const [logoDone, setLogoDone] = useState(false);
  const [returning, setReturning] = useState(false);
  const [ready, setReady] = useState(false);
  const [pct, setPct] = useState(0);

  // lock scrolling while the splash is up
  useEffect(() => {
    let seen = false;
    try {
      seen = sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
    } catch {
      /* storage blocked — treat as first visit */
    }
    setReturning(seen);
    setReady(true);
    document.documentElement.style.overflow = 'hidden';
    window.scrollTo(0, 0);
    return () => {
      document.documentElement.style.overflow = '';
    };
  }, []);

  useGSAP(
    () => {
      const q = gsap.utils.selector(root);
      const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      let seen = false;
      try {
        seen = sessionStorage.getItem(SPLASH_SEEN_KEY) === '1';
      } catch {}
      const minTime = reduce ? 0.4 : seen ? MIN_RETURN_VISIT : MIN_FIRST_VISIT;

      // progress: real milestones, smoothed and never faster than minTime
      const shown = { v: 0 };
      let target = 0;
      const render = () => setPct(Math.round(shown.v));
      const chase = () => gsap.to(shown, { v: target, duration: 0.6, ease: 'power2.out', overwrite: true, onUpdate: render });
      const floor = gsap.to(shown, { v: 85, duration: minTime, ease: 'power1.inOut', onUpdate: render });

      const loaded = trackLoading((p) => {
        target = Math.max(target, p * 85);
        if (target > shown.v) chase();
      });
      const minDelay = new Promise((r) => gsap.delayedCall(minTime, r));
      const timeout = new Promise((r) => gsap.delayedCall(MAX_WAIT, r));

      // ambient: slow glass-grid drift + glow pulse
      gsap.to(q('.sp-grid'), { backgroundPosition: '80px 80px', duration: 12, ease: 'none', repeat: -1 });
      gsap.to(q('.sp-glow'), { scale: 1.15, opacity: 0.9, duration: 2.4, ease: 'sine.inOut', yoyo: true, repeat: -1 });
      gsap.from(q('.sp-meta'), { autoAlpha: 0, y: 14, duration: 0.8, delay: seen ? 0.1 : 1.6, stagger: 0.1, ease: 'power3.out' });

      Promise.race([Promise.all([loaded, minDelay]), timeout]).then(() => {
        floor.kill();
        const exit = gsap.timeline({
          onComplete: () => {
            try {
              sessionStorage.setItem(SPLASH_SEEN_KEY, '1');
            } catch {}
            document.documentElement.style.overflow = '';
            markSplashDone();
            ScrollTrigger.refresh();
            setMounted(false);
          },
        });
        exit
          .to(shown, { v: 100, duration: 0.5, ease: 'power2.out', onUpdate: render })
          .to(q('.sp-bar-fill'), { scaleX: 1, duration: 0.5, ease: 'power2.out' }, '<')
          .to(q('.sp-meta, .sp-logo'), { y: -30, autoAlpha: 0, duration: reduce ? 0.2 : 0.6, ease: 'power3.in', stagger: 0.05 }, '+=0.15')
          .to(q('.sp-panel'), { yPercent: -100, duration: reduce ? 0.3 : 1.05, ease: 'expo.inOut', stagger: { each: 0.12, from: 'end' } }, '-=0.2');
      });
    },
    { scope: root },
  );

  if (!mounted) return null;

  return (
    <Box
      ref={root}
      role="status"
      aria-live="polite"
      aria-label={`Loading First Impression Glass, ${pct} percent`}
      sx={{ position: 'fixed', inset: 0, zIndex: 3000, pointerEvents: 'all' }}
    >
      {/* two curtain panels: the blue one trails behind the navy one on exit */}
      <Box className="sp-panel" sx={{ position: 'absolute', inset: 0, bgcolor: colors.primary }} />
      <Box
        className="sp-panel"
        sx={{
          position: 'absolute',
          inset: 0,
          overflow: 'hidden',
          background: 'radial-gradient(ellipse at 50% 40%, #0B3A86 0%, #04193F 55%, #020C1F 100%)',
          display: 'grid',
          placeItems: 'center',
        }}
      >
        {/* glass-block grid texture */}
        <Box
          className="sp-grid"
          aria-hidden
          sx={{
            position: 'absolute',
            inset: 0,
            opacity: 0.35,
            backgroundImage:
              'linear-gradient(rgba(62,193,243,.10) 1px, transparent 1px), linear-gradient(90deg, rgba(62,193,243,.10) 1px, transparent 1px)',
            backgroundSize: '80px 80px',
            maskImage: 'radial-gradient(ellipse at center, #000 20%, transparent 75%)',
            WebkitMaskImage: 'radial-gradient(ellipse at center, #000 20%, transparent 75%)',
          }}
        />
        <Box
          className="sp-glow"
          aria-hidden
          sx={{ position: 'absolute', width: { xs: 320, md: 560 }, height: { xs: 320, md: 560 }, borderRadius: '50%', background: 'radial-gradient(circle, rgba(62,193,243,.28), transparent 65%)', opacity: 0.6 }}
        />

        <Box sx={{ position: 'relative', display: 'grid', justifyItems: 'center', gap: { xs: 4, md: 5 }, px: 3 }}>
          <Box className="sp-logo">
            <AnimatedLogo variant="dark" play={ready} speed={returning ? 2.6 : 1} onComplete={() => setLogoDone(true)} />
          </Box>

          <Box sx={{ width: { xs: 220, md: 300 }, display: 'grid', gap: 1.25 }}>
            <Box className="sp-meta" sx={{ display: 'flex', justifyContent: 'space-between', fontFamily: fonts.ui, fontSize: 12, letterSpacing: '0.24em', textTransform: 'uppercase', color: 'rgba(255,255,255,.7)' }}>
              <span>{logoDone ? 'Ready' : 'Loading'}</span>
              <Box component="span" sx={{ fontVariantNumeric: 'tabular-nums', color: '#fff' }}>{String(pct).padStart(3, '0')}%</Box>
            </Box>
            <Box className="sp-meta" sx={{ position: 'relative', height: 2, bgcolor: 'rgba(255,255,255,.15)', overflow: 'hidden' }}>
              <Box
                className="sp-bar-fill"
                sx={{ position: 'absolute', inset: 0, transformOrigin: 'left', transform: `scaleX(${pct / 100})`, background: 'linear-gradient(90deg, #3EC1F3, #FFFFFF)', boxShadow: '0 0 12px rgba(62,193,243,.8)' }}
              />
            </Box>
            <Typography className="sp-meta" sx={{ textAlign: 'center', mt: 1.5, fontFamily: fonts.body, fontWeight: 300, fontSize: { xs: 10, md: 12.5 }, letterSpacing: { xs: '0.2em', md: '0.32em' }, whiteSpace: 'nowrap', justifySelf: 'center', textTransform: 'uppercase', color: 'rgba(255,255,255,.55)' }}>
              Glass Block Specialists · Since 1987
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
