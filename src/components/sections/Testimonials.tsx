'use client';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import Avatar from '@mui/material/Avatar';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import IconButton from '@mui/material/IconButton';
import Rating from '@mui/material/Rating';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import ChevronLeftRounded from '@mui/icons-material/ChevronLeftRounded';
import ChevronRightRounded from '@mui/icons-material/ChevronRightRounded';
import FacebookRounded from '@mui/icons-material/FacebookRounded';
import StarRounded from '@mui/icons-material/StarRounded';
import VerifiedRounded from '@mui/icons-material/VerifiedRounded';
import { reviews, reviewsMeta, type Review } from '@/data/content';
import { colors, fonts, gutter } from '@/theme/tokens';
import { GoogleG } from '@/components/ui/BrandIcons';
import { SectionTitle } from '@/components/ui/Typo';
import { gsap } from '@/lib/gsap';

type Tab = 'all' | 'google' | 'facebook';
const GAP = 28;

function ReviewCard({ r }: { r: Review }) {
  return (
    <Box component="article" sx={{ bgcolor: '#fff', p: { xs: 2.5, md: '30px 32px' }, height: '100%', minHeight: { md: 218 } }}>
      <Box sx={{ display: 'flex', gap: 2, alignItems: 'center' }}>
        <Box sx={{ position: 'relative', flexShrink: 0 }}>
          <Avatar sx={{ width: 57, height: 57, bgcolor: r.color, fontFamily: fonts.body, fontWeight: 600 }}>{r.initials}</Avatar>
          <Box sx={{ position: 'absolute', right: -8, bottom: -8, bgcolor: '#fff', borderRadius: '50%', p: '3px', display: 'flex' }}>
            {r.source === 'google' ? <GoogleG sx={{ fontSize: 22 }} /> : <FacebookRounded sx={{ fontSize: 22, color: '#0076FB' }} />}
          </Box>
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Box sx={{ display: 'flex', alignItems: 'center', gap: 0.75 }}>
            <Typography sx={{ fontFamily: fonts.body, fontWeight: 600, fontSize: { xs: 17, md: 21.4 }, color: '#111', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              {r.name}
            </Typography>
            <VerifiedRounded sx={{ color: colors.primary, fontSize: 20 }} titleAccess="Verified customer" />
          </Box>
          <Typography sx={{ fontFamily: fonts.body, fontWeight: 300, fontSize: { xs: 14, md: 17 }, color: 'rgba(17,17,17,.5)' }}>{r.when}</Typography>
        </Box>
      </Box>
      <Rating value={r.rating} readOnly icon={<StarRounded fontSize="inherit" />} emptyIcon={<StarRounded fontSize="inherit" />} sx={{ mt: 2.5, fontSize: 26, color: colors.star }} />
      <Typography sx={{ mt: 1.5, fontFamily: fonts.body, fontWeight: 300, fontSize: { xs: 17, md: 22.8 }, lineHeight: 1.45, color: '#111' }}>{r.text}</Typography>
    </Box>
  );
}

export default function Testimonials() {
  const [tab, setTab] = useState<Tab>('all');
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const track = useRef<HTMLDivElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const lg = useMediaQuery('(min-width:1200px)');
  const sm = useMediaQuery('(min-width:700px)');
  const perView = lg ? 3 : sm ? 2 : 1;

  const list = useMemo(() => (tab === 'all' ? reviews : reviews.filter((r) => r.source === tab)), [tab]);
  const maxIndex = Math.max(0, list.length - perView);

  const go = useCallback((i: number) => setIndex(i < 0 ? maxIndex : i > maxIndex ? 0 : i), [maxIndex]);

  useEffect(() => setIndex(0), [tab, perView]);

  // slide with GSAP
  useEffect(() => {
    const el = track.current, vp = viewport.current;
    if (!el || !vp) return;
    const cardW = (vp.clientWidth - GAP * (perView - 1)) / perView;
    gsap.to(el, { x: -index * (cardW + GAP), duration: 0.8, ease: 'power3.out' });
  }, [index, perView, list.length]);

  // autoplay
  useEffect(() => {
    if (paused || maxIndex === 0) return;
    const t = setInterval(() => go(index + 1), 5000);
    return () => clearInterval(t);
  }, [index, paused, maxIndex, go]);

  // swipe
  const startX = useRef<number | null>(null);
  const onDown = (e: React.PointerEvent) => (startX.current = e.clientX);
  const onUp = (e: React.PointerEvent) => {
    if (startX.current === null) return;
    const dx = e.clientX - startX.current;
    if (Math.abs(dx) > 40) go(index + (dx < 0 ? 1 : -1));
    startX.current = null;
  };

  const tabBtn = (id: Tab, label: string, icon?: React.ReactNode) => (
    <Button
      key={id}
      role="tab"
      aria-selected={tab === id}
      onClick={() => setTab(id)}
      startIcon={icon}
      sx={{
        color: '#111',
        fontFamily: fonts.body,
        fontWeight: 400,
        fontSize: { xs: 15, md: 20 },
        px: { xs: 1.5, md: 2.5 },
        minHeight: 64,
        position: 'relative',
        border: 'none',
        boxShadow: 'none',
        '&::after': { content: '""', position: 'absolute', left: 16, right: 16, bottom: 0, height: 4, bgcolor: '#111', transform: tab === id ? 'scaleX(1)' : 'scaleX(0)', transition: 'transform .4s' },
      }}
    >
      {label}
    </Button>
  );

  const arrow = (dir: -1 | 1) => (
    <IconButton
      aria-label={dir < 0 ? 'Previous reviews' : 'Next reviews'}
      onClick={() => go(index + dir)}
      sx={{
        position: 'absolute', top: '50%', transform: 'translateY(-50%)', [dir < 0 ? 'left' : 'right']: { xs: -6, md: -23 }, zIndex: 2,
        bgcolor: 'rgba(17,17,17,.5)', color: '#fff', width: 46, height: 46, '&:hover': { bgcolor: colors.primary },
        display: maxIndex === 0 ? 'none' : 'inline-flex',
      }}
    >
      {dir < 0 ? <ChevronLeftRounded /> : <ChevronRightRounded />}
    </IconButton>
  );

  return (
    <Box
      component="section"
      id="reviews"
      sx={{
        position: 'relative',
        px: gutter,
        py: { xs: 7, md: 10 },
        overflow: 'hidden',
        bgcolor: '#0d0f12',
        // glass-block wall motif
        backgroundImage:
          'radial-gradient(circle at 50% 50%, transparent 38%, rgba(255,255,255,.07) 39%, transparent 41%), linear-gradient(rgba(255,255,255,.06) 2px, transparent 2px), linear-gradient(90deg, rgba(255,255,255,.06) 2px, transparent 2px), radial-gradient(ellipse at 50% 0%, #3a3f46, #0d0f12 70%)',
        backgroundSize: '160px 160px, 160px 160px, 160px 160px, 100% 100%',
      }}
    >
      <Box sx={{ maxWidth: 1310, mx: 'auto', position: 'relative' }}>
        <Box data-reveal="up" sx={{ display: 'flex', justifyContent: 'center', gap: 0.25, color: '#fff' }} aria-label="5 star rated">
          {Array.from({ length: 5 }).map((_, i) => (
            <StarRounded key={i} sx={{ fontSize: { xs: 30, md: 40 } }} />
          ))}
        </Box>
        <SectionTitle data-reveal="up" color="#fff" sx={{ textAlign: 'center', mt: 2 }}>{reviewsMeta.title}</SectionTitle>

        <Box data-reveal="up" sx={{ mt: { xs: 3, md: 4 } }}>
          <Box role="tablist" aria-label="Review source" sx={{ bgcolor: '#fff', display: 'flex', overflowX: 'auto', borderBottom: '1px solid rgba(17,17,17,.08)', px: { md: 1 } }}>
            {tabBtn('all', 'All Reviews')}
            {tabBtn('google', 'Google', <GoogleG />)}
            {tabBtn('facebook', 'Facebook', <FacebookRounded sx={{ color: '#0076FB' }} />)}
          </Box>
          <Box sx={{ bgcolor: '#fff', display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 2, px: { xs: 2, md: 4.25 }, py: { xs: 2.5, md: 4.25 } }}>
            <Typography sx={{ fontFamily: fonts.body, fontWeight: 300, fontSize: { xs: 14, md: 17 }, color: 'rgba(17,17,17,.5)' }}>
              {tab === 'all' ? reviewsMeta.total : list.length} reviews
            </Typography>
            <Button variant="contained" href={reviewsMeta.ctaHref} target="_blank" rel="noopener" sx={{ minWidth: { md: 220 }, minHeight: { md: 54 }, fontSize: { md: 20 }, border: 'none' }}>
              {reviewsMeta.cta}
            </Button>
          </Box>
        </Box>

        <Box
          data-reveal="up"
          sx={{ position: 'relative', mt: { xs: 3, md: 3.5 } }}
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
        >
          {arrow(-1)}
          <Box ref={viewport} sx={{ overflow: 'hidden', touchAction: 'pan-y' }} onPointerDown={onDown} onPointerUp={onUp} onPointerCancel={() => (startX.current = null)}>
            <Box ref={track} sx={{ display: 'flex', gap: `${GAP}px`, alignItems: 'stretch', willChange: 'transform' }}>
              {list.length === 0 && (
                <Box sx={{ bgcolor: '#fff', p: 4, width: '100%', textAlign: 'center', fontFamily: fonts.body }}>No reviews from this source yet.</Box>
              )}
              {list.map((r) => (
                <Box key={r.name} sx={{ flex: `0 0 calc((100% - ${GAP * (perView - 1)}px) / ${perView})`, minWidth: 0 }}>
                  <ReviewCard r={r} />
                </Box>
              ))}
            </Box>
          </Box>
          {arrow(1)}
          <Box sx={{ display: 'flex', justifyContent: 'center', gap: 1, mt: 3 }}>
            {Array.from({ length: maxIndex + 1 }).map((_, i) => (
              <Box
                key={i}
                component="button"
                aria-label={`Go to slide ${i + 1}`}
                onClick={() => setIndex(i)}
                sx={{ width: i === index ? 26 : 8, height: 8, p: 0, border: 0, cursor: 'pointer', borderRadius: 4, bgcolor: i === index ? '#fff' : 'rgba(255,255,255,.4)', transition: 'all .4s' }}
              />
            ))}
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
