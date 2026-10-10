'use client';
import { useRef } from 'react';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import KeyboardArrowDownRounded from '@mui/icons-material/KeyboardArrowDownRounded';
import { hero } from '@/data/content';
import { colors, fluid, fonts, gutter } from '@/theme/tokens';
import { gsap, scrollToHash, useGSAP } from '@/lib/gsap';
import { onSplashDone } from '@/lib/splash';

const Line = ({ children, color }: { children: React.ReactNode; color: string }) => (
  <Box component="span" sx={{ display: 'block', overflow: 'hidden', pb: '0.06em' }}>
    <Box component="span" className="hero-line" sx={{ display: 'block', color }}>
      {children}
    </Box>
  </Box>
);

export default function Hero() {
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const tl = gsap.timeline({ defaults: { ease: 'expo.out' }, paused: true });
        tl.fromTo('.hero-bg', { scale: 1.18 }, { scale: 1.04, duration: 2.6, ease: 'power2.out' }, 0)
          .from('.hero-badge', { y: 24, autoAlpha: 0, duration: 0.9 }, 0.3)
          .from('.hero-line', { yPercent: 110, duration: 1.2, stagger: 0.12 }, 0.4)
          .from('.hero-copy > *', { y: 30, autoAlpha: 0, duration: 1, stagger: 0.1 }, 0.9)
          .from('.hero-scroll', { autoAlpha: 0, y: -10, duration: 0.8 }, 1.6);
        const off = onSplashDone(() => tl.play());
        gsap.to('.hero-bg-wrap', { yPercent: 18, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        gsap.to('.hero-content', { yPercent: -12, autoAlpha: 0.2, ease: 'none', scrollTrigger: { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true } });
        return off;
      });
    },
    { scope: root },
  );

  return (
    <Box
      component="section"
      id="home"
      ref={root}
      sx={{
        position: 'relative',
        minHeight: { xs: '100svh', md: 'max(100svh, 760px)' },
        maxHeight: { lg: 1112 },
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        overflow: 'hidden',
        bgcolor: '#111',
        color: '#fff',
        pt: { xs: '68px', md: '100px' },
      }}
    >
      <Box className="hero-bg-wrap" sx={{ position: 'absolute', inset: 0 }}>
        {/* Figma: mirrored photo (transform: matrix(-1,0,0,1,0,0)) */}
        <Box className="hero-bg" sx={{ position: 'absolute', inset: 0 }}>
          <Image src="/images/hero-img.png" alt="" fill priority sizes="100vw" style={{ objectFit: 'cover', transform: 'scaleX(-1)' }} />
        </Box>
      </Box>
      {/* Figma gradient: rgba(0,0,0,.94) 2.82% → transparent 95% from bottom */}
      <Box
        aria-hidden
        sx={{
          position: 'absolute',
          inset: 0,
          background:
            'linear-gradient(0deg, rgba(91, 91, 91, 0.94) 2.82%, rgba(30,30,30,0.55) 55%, rgba(182, 181, 181, 0.15) 95.16%), radial-gradient(ellipse at center, rgba(141, 140, 140, 0.25), transparent 10%)',
        }}
      />

      <Box className="hero-content" sx={{ position: 'relative', zIndex: 1, px: gutter, py: { xs: 6, md: 8 }, textAlign: 'center', maxWidth: 1320, mx: 'auto' }}>
        <Box
          className="hero-badge"
          sx={{
            display: 'inline-flex',
            bgcolor: 'rgba(0,0,0,0.3)',
            backdropFilter: 'blur(6px)',
            border: '1px solid rgba(255,255,255,.12)',
            px: { xs: 1.5, md: 1 },
            py: 0.9,
            fontFamily: fonts.ui,
            fontWeight: 700,
            fontSize: fluid(11, 18.5),
            letterSpacing: '0.1em',
            textTransform: 'uppercase',
          }}
        >
          {hero.badge}
        </Box>

        <Typography
          variant="h1"
          sx={{
            mt: { xs: 2, md: 2.5 },
            fontSize: { xs: 'clamp(38px, 11vw, 56px)', md: fluid(56, 83) },
            lineHeight: 1.01,
            textShadow: '0px 4px 4px #000',
          }}
        >
          <Line color="#fff">{hero.titleTop}</Line>
          <Line color={colors.primary}>
            <Box component="span" sx={{ WebkitTextStroke: '1px rgba(255,255,255,.06)', textShadow: '0 4px 6px rgba(0,0,0,.85), 0 0 30px rgba(0,74,173,.35)' }}>
              {hero.titleAccent}
            </Box>
          </Line>
          <Line color="#fff">{hero.titleBottom}</Line>
        </Typography>

        <Box className="hero-copy" sx={{ mt: { xs: 3, md: 3.5 }, display: 'grid', gap: { xs: 2.5, md: 3 }, justifyItems: 'center' }}>
          <Typography sx={{ fontFamily: fonts.body, fontWeight: 500, fontSize: fluid(15, 24), lineHeight: 1.15, maxWidth: 1174 }}>{hero.intro}</Typography>
          {hero.blocks.map((b) => (
            <Box key={b.title} sx={{ maxWidth: 1220 }}>
              <Typography component="h2" sx={{ fontFamily: fonts.heading, fontWeight: 500, fontSize: fluid(18, 30), textTransform: 'uppercase', lineHeight: 1.4 }}>
                {b.title}
              </Typography>
              <Typography sx={{ mt: 0.5, fontFamily: fonts.body, fontWeight: 500, fontSize: fluid(14.5, 24), lineHeight: 1.15, opacity: 0.95 }}>{b.text}</Typography>
            </Box>
          ))}
        </Box>
      </Box>

      <Box
        component="button"
        className="hero-scroll"
        aria-label="Scroll to next section"
        onClick={() => scrollToHash('#solutions')}
        sx={{
          position: 'absolute',
          bottom: { xs: 14, md: 26 },
          left: '50%',
          transform: 'translateX(-50%)',
          zIndex: 2,
          bgcolor: 'transparent',
          border: '1px solid rgba(255,255,255,.4)',
          color: '#fff',
          width: 44,
          height: 44,
          borderRadius: '50%',
          cursor: 'pointer',
          display: 'grid',
          placeItems: 'center',
          '@keyframes bob': { '0%,100%': { transform: 'translateY(0)' }, '50%': { transform: 'translateY(6px)' } },
          '& svg': { animation: 'bob 1.8s ease-in-out infinite' },
          '&:hover': { bgcolor: 'rgba(255,255,255,.12)' },
        }}
      >
        <KeyboardArrowDownRounded />
      </Box>
    </Box>
  );
}
