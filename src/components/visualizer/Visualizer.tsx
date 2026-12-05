'use client';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Image from 'next/image';
import Link from 'next/link';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Dialog from '@mui/material/Dialog';
import DialogContent from '@mui/material/DialogContent';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Skeleton from '@mui/material/Skeleton';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import CameraAltOutlined from '@mui/icons-material/CameraAltOutlined';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ThreeSixtyRounded from '@mui/icons-material/ThreeSixtyRounded';
import CropFreeRounded from '@mui/icons-material/CropFreeRounded';
import ViewInArRounded from '@mui/icons-material/ViewInArRounded';
import ZoomInRounded from '@mui/icons-material/ZoomInRounded';
import WbSunnyOutlined from '@mui/icons-material/WbSunnyOutlined';
import NightsStayOutlined from '@mui/icons-material/NightsStayOutlined';
import RemoveRounded from '@mui/icons-material/RemoveRounded';
import AddRounded from '@mui/icons-material/AddRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import LeadForm from '@/components/ui/LeadForm';
import { computeGrid, defaultDimensions, dimensionLimits, type BlockSize, type BlockStyle } from '@/data/visualizer';
import { categories as allCategories, categoryById, productHref, products, type CategoryId, type Product } from '@/data/products';
import { colors, fluid, fonts, shadows } from '@/theme/tokens';
import { gsap, scrollToHash, useGSAP } from '@/lib/gsap';
import { onSplashDone } from '@/lib/splash';
import type { WallHandle, WallView } from './GlassWall3D';

const GlassWall3D = dynamic(() => import('./GlassWall3D'), {
  ssr: false,
  loading: () => <Skeleton variant="rectangular" animation="wave" sx={{ width: '100%', height: '100%', bgcolor: '#e9ecef' }} />,
});

const headingSx = { fontFamily: fonts.body, fontWeight: 500, fontSize: fluid(18, 24), lineHeight: 1.5, color: '#000', textTransform: 'uppercase' } as const;

/** Old visualizer category ids (links already shared) → product categories */
const LEGACY_CATEGORY: Record<string, CategoryId> = {
  seves: 'thinline', 'glass-block': 'basic-line', systems: 'premiere', structural: 'pavers-orbis', energy: 'thinline',
  fire: 'high-performance', hurricane: 'lightwise-systems', panels: 'pre-assembled', accessories: 'pre-assembled',
  'imperial-thinline-3': 'thinline', 'imperial-premiere-4': 'premiere', 'imperial-fire-rated': 'high-performance',
};

/** Product → the procedural style object the 3D wall understands (used for lighting/frost + the advice line). */
function toStyle(p: Product): BlockStyle {
  const s = p.viz.style;
  return { id: p.slug, name: p.name, pattern: s.pattern, tint: s.tint, frost: s.frost, privacy: s.privacy, light: s.light };
}

/** rule-based advice from the current selection */
function smartTip(p: Product, cols: number, rows: number) {
  const s = p.viz.style;
  const use =
    s.privacy === 'Maximum' ? 'bathrooms, showers and street-facing windows'
      : s.privacy === 'High' ? 'bedrooms, partitions and stairwells'
        : s.privacy === 'Medium' ? 'kitchens, basements and accent walls'
          : 'sunrooms, passive-solar walls and spaces where view matters';
  const extra = p.interiorOnly ? ' Recommended for interior use.' : p.fireRating ? ` Fire rating: ${p.fireRating}.` : '';
  return `${p.name} lets roughly ${s.light}% of daylight through with ${s.privacy.toLowerCase()} privacy — great for ${use}.${extra}${cols * rows > 300 ? ' For a wall this size we recommend panel reinforcement every 2 courses.' : ''}`;
}

function clampDim(v: number) {
  if (!Number.isFinite(v)) return dimensionLimits.min;
  return Math.min(dimensionLimits.max, Math.max(dimensionLimits.min, Math.round(v)));
}

function DimInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const num = Number(value);
  const bump = (d: number) => onChange(String(clampDim((Number.isFinite(num) ? num : 0) + d)));
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography component="label" htmlFor={`dim-${label}`} sx={{ fontFamily: fonts.ui, fontSize: 15, lineHeight: '22px', color: colors.label, textTransform: 'uppercase', display: 'block', mb: '6px' }}>
        {label}
      </Typography>
      <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: colors.inputFill, border: '1.5px solid rgba(198,199,199,0.3)', height: { xs: 60, md: 74 }, '&:focus-within': { borderColor: colors.primaryAlt, bgcolor: '#e2e0e0' }, transition: 'all .3s' }}>
        <InputBase
          id={`dim-${label}`}
          value={value}
          inputProps={{ inputMode: 'numeric', 'aria-label': `${label} in inches`, min: dimensionLimits.min, max: dimensionLimits.max }}
          onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
          onBlur={() => onChange(String(clampDim(num)))}
          sx={{ flex: 1, pl: { xs: 2, md: 3 }, fontFamily: fonts.ui, fontSize: { xs: 20, md: 24 }, color: '#6B7280' }}
          endAdornment={<Box component="span" sx={{ fontFamily: fonts.ui, color: '#8c8f96', fontSize: 15, pr: 1 }}>in</Box>}
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', borderLeft: '1px solid rgba(0,0,0,.08)', height: '100%' }}>
          <IconButton size="small" aria-label={`Increase ${label}`} onClick={() => bump(1)} sx={{ borderRadius: 0, flex: 1, width: 36 }}>
            <AddRounded fontSize="small" />
          </IconButton>
          <IconButton size="small" aria-label={`Decrease ${label}`} onClick={() => bump(-1)} sx={{ borderRadius: 0, flex: 1, width: 36, borderTop: '1px solid rgba(0,0,0,.08)' }}>
            <RemoveRounded fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

type Props = {
  /** limit the category buttons (e.g. the Imperial Line page shows only Thinline + Premiere) */
  only?: CategoryId[];
  /** section id / anchor */
  id?: string;
  /** start with this block selected (product pages) */
  initialSlug?: string;
};

/**
 * "Design Your Perfect Glass Block Layout" — every real glass block from the catalog.
 * Category button → its blocks (real photos) → size → width/height → 3D wall built from that block.
 */
export default function Visualizer({ only, id = 'visualizer', initialSlug }: Props) {
  const cats = useMemo(() => (only ? allCategories.filter((c) => only.includes(c.id)) : allCategories), [only]);
  const root = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const wall = useRef<WallHandle>(null);

  const initial = initialSlug ? products.find((p) => p.slug === initialSlug) : undefined;
  const [catId, setCatId] = useState<CategoryId>(initial && cats.some((c) => c.id === initial.category) ? initial.category : cats[0].id);
  const catProducts = useMemo(() => products.filter((p) => p.category === catId), [catId]);
  const [slug, setSlug] = useState<string>(initial?.slug ?? catProducts[0].slug);
  const [group, setGroup] = useState<string>('All');
  const [sizeIdx, setSizeIdx] = useState(0);
  const [width, setWidth] = useState(String(defaultDimensions.width));
  const [height, setHeight] = useState(String(defaultDimensions.height));
  const [view, setView] = useState<WallView>('front');
  const [autoRotate, setAutoRotate] = useState(false);
  const [mood, setMood] = useState<'day' | 'evening'>('day');
  const [open, setOpen] = useState(false);
  const [inView, setInView] = useState(false);

  const product = catProducts.find((p) => p.slug === slug) ?? catProducts[0];
  const category = categoryById[catId];
  const groups = useMemo(() => [...new Set(catProducts.map((p) => p.group))], [catProducts]);
  const shown = group === 'All' ? catProducts : catProducts.filter((p) => p.group === group);
  const vizSize = product.viz.sizes[Math.min(sizeIdx, product.viz.sizes.length - 1)];
  const size: BlockSize = useMemo(() => ({ id: `${product.slug}-${vizSize.id}`, label: vizSize.label, w: vizSize.w, h: vizSize.h, depth: vizSize.depth }), [product.slug, vizSize]);
  const style = useMemo(() => toStyle(product), [product]);

  const dW = useDeferredValue(clampDim(Number(width) || 0));
  const dH = useDeferredValue(clampDim(Number(height) || 0));
  const grid = useMemo(() => computeGrid(dW, dH, size), [dW, dH, size]);

  // deep link: /?product=<slug>#visualizer  (legacy: ?category=&style=&size=)
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const pSlug = params.get('product') ?? initialSlug ?? null;
    const fromSlug = pSlug ? products.find((p) => p.slug === pSlug && cats.some((c) => c.id === p.category)) : undefined;
    // the splash screen resets scroll on the home page, so jump to the visualizer once it is gone
    // (home page anchors are handled by <HashScroll />; inner pages scroll here once the list has rendered)
    const off = window.location.hash === `#${id}` && window.location.pathname !== '/' ? onSplashDone(() => setTimeout(() => scrollToHash(`#${id}`), 150)) : undefined;
    if (fromSlug) {
      setCatId(fromSlug.category);
      setSlug(fromSlug.slug);
      setSizeIdx(0);
      requestAnimationFrame(() => {
        const el = listRef.current?.querySelector<HTMLElement>(`[data-slug="${fromSlug.slug}"]`);
        if (el && listRef.current) listRef.current.scrollTop = el.offsetTop - listRef.current.offsetTop - 8;
      });
      return off;
    }
    const c = params.get('category');
    const mapped = (c && (cats.find((x) => x.id === c)?.id ?? LEGACY_CATEGORY[c])) || null;
    if (mapped && cats.some((x) => x.id === mapped)) {
      setCatId(mapped);
      setSlug(products.find((p) => p.category === mapped)!.slug);
    }
    return off;
  }, [cats, id, initialSlug]);

  // mount the WebGL canvas only when the section approaches the viewport
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { contextSafe } = useGSAP({ scope: root });
  const animateList = contextSafe(() => {
    requestAnimationFrame(() => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.viz-style', { y: 18, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.02, ease: 'power3.out' });
        gsap.fromTo('.viz-desc', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 });
      });
    });
  });

  const selectCategory = (cid: CategoryId) => {
    if (cid === catId) return;
    setCatId(cid);
    setSlug(products.find((p) => p.category === cid)!.slug);
    setGroup('All');
    setSizeIdx(0);
    listRef.current?.scrollTo({ top: 0 });
    animateList();
  };

  const selectProduct = (p: Product) => {
    setSlug(p.slug);
    setSizeIdx(0);
  };

  const changeView = (v: WallView) => {
    setView(v);
    setAutoRotate(false);
    wall.current?.setView(v);
  };

  const download = () => {
    const url = wall.current?.snapshot();
    if (!url) return;
    const a = document.createElement('a');
    a.href = url;
    a.download = `glass-block-${product.slug}-${grid.cols}x${grid.rows}.png`;
    a.click();
  };

  const summary = `${category.title} · ${product.name} · ${size.label} · ${grid.cols}×${grid.rows} (${grid.total} blocks) · ${grid.actualW}" × ${grid.actualH}" · ${product.viz.frame === 'vinyl' ? 'Framed panel' : 'Mortar joints'}`;

  return (
    <Section id={id} ref={root} sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 7.5 }, scrollMarginTop: 80 }}>
      {/* heading */}
      <Box sx={{ textAlign: 'center', maxWidth: 1000, mx: 'auto' }}>
        <SectionTitle data-reveal="up" color={colors.primaryAlt}>Design Your Perfect Glass Block Layout</SectionTitle>
        <SubCopy className="viz-desc" data-reveal="up" sx={{ mt: 0.25 }}>
          {category.title} — choose any of the {catProducts.length} blocks below and see it as a real 3D wall.
        </SubCopy>
      </Box>

      {/* categories */}
      {cats.length > 1 && (
        <Box
          role="tablist"
          aria-label="Product categories"
          data-reveal="up"
          sx={{
            mt: { xs: 3, md: 3.5 },
            display: 'flex',
            flexWrap: { xs: 'nowrap', md: 'wrap' },
            justifyContent: { xs: 'flex-start', md: 'center' },
            gap: { xs: 1, md: '17px' },
            rowGap: { md: '19px' },
            overflowX: { xs: 'auto', md: 'visible' },
            scrollSnapType: 'x mandatory',
            mx: { xs: 'calc(-1 * clamp(16px, 5vw, 96px))', md: 0 },
            px: { xs: 'clamp(16px, 5vw, 96px)', md: 0 },
            pb: { xs: 1, md: 0 },
            scrollbarWidth: 'none',
            '&::-webkit-scrollbar': { display: 'none' },
          }}
        >
          {cats.map((c) => {
            const active = c.id === catId;
            return (
              <ButtonBase
                key={c.id}
                role="tab"
                aria-selected={active}
                onClick={() => selectCategory(c.id)}
                sx={{
                  flexShrink: 0,
                  scrollSnapAlign: 'start',
                  minHeight: 44,
                  px: '12px',
                  py: '10px',
                  bgcolor: active ? '#fff' : colors.primary,
                  color: active ? colors.primary : '#fff',
                  outline: `2px solid ${colors.primary}`,
                  outlineOffset: -2,
                  fontFamily: fonts.body,
                  fontWeight: 700,
                  fontSize: { xs: 14, md: 'clamp(13px, 0.84vw, 16px)' },
                  lineHeight: '20px',
                  whiteSpace: 'nowrap',
                  transition: 'background-color .35s, color .35s, transform .35s, box-shadow .35s',
                  boxShadow: active ? '0 10px 24px -10px rgba(0,74,173,.6)' : 'none',
                  transform: active ? 'translateY(-2px)' : 'none',
                  '&:hover': { transform: 'translateY(-2px)', bgcolor: active ? '#fff' : colors.primaryDark },
                  '&.Mui-focusVisible': { outline: '3px solid #8ab4ff' },
                }}
              >
                {c.title}
              </ButtonBase>
            );
          })}
        </Box>
      )}

      {/* main grid */}
      <Box
        sx={{
          mt: { xs: 4, md: '52px' },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 580px) minmax(0, 1fr)' },
          gap: { xs: 4, lg: 6, xl: '132px' },
          alignItems: 'start',
        }}
      >
        {/* controls */}
        <Box data-reveal="left" sx={{ display: 'grid', gap: { xs: 3, md: '40px' }, order: { xs: 1, lg: 0 }, minWidth: 0 }}>
          <Box sx={{ minWidth: 0 }}>
            <Box sx={{ display: 'flex', alignItems: 'baseline', justifyContent: 'space-between', gap: 2 }}>
              <Typography component="h3" sx={headingSx}>Glass Block Style</Typography>
              <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.label }}>{shown.length} blocks</Typography>
            </Box>
            {groups.length > 1 && (
              <Box
                role="tablist"
                aria-label="Collections"
                sx={{ mt: 2, display: 'flex', gap: 0.75, overflowX: 'auto', pb: 0.5, scrollbarWidth: 'thin' }}
              >
                {['All', ...groups].map((g) => (
                  <Chip
                    key={g}
                    role="tab"
                    aria-selected={g === group}
                    label={g}
                    onClick={() => {
                      setGroup(g);
                      listRef.current?.scrollTo({ top: 0 });
                    }}
                    sx={{
                      borderRadius: 0,
                      flexShrink: 0,
                      height: 36,
                      fontFamily: fonts.ui,
                      fontWeight: 600,
                      bgcolor: g === group ? colors.primaryAlt : '#fff',
                      color: g === group ? '#fff' : colors.heading,
                      border: `1px solid ${g === group ? colors.primaryAlt : 'rgba(0,0,0,.12)'}`,
                      '&:hover': { bgcolor: g === group ? colors.primary : '#f7f9fc' },
                    }}
                  />
                ))}
              </Box>
            )}
            <Box
              ref={listRef}
              role="radiogroup"
              aria-label="Glass block style"
              sx={{
                mt: 2,
                display: 'grid',
                gridTemplateColumns: 'repeat(3, minmax(0, 1fr))',
                gap: { xs: 1.25, md: '16px' },
                maxHeight: { xs: 400, md: 520 },
                overflowY: 'auto',
                pr: 0.75,
                pb: 0.5,
                scrollbarWidth: 'thin',
                scrollbarColor: `${colors.primaryAlt} transparent`,
              }}
            >
              {shown.map((p) => {
                const selected = p.slug === product.slug;
                return (
                  <ButtonBase
                    key={p.slug}
                    data-slug={p.slug}
                    className="viz-style"
                    role="radio"
                    aria-checked={selected}
                    aria-label={p.name}
                    onClick={() => selectProduct(p)}
                    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 1, textAlign: 'center', '&:hover .sw': { transform: 'translateY(-3px)' } }}
                  >
                    <Box
                      className="sw"
                      sx={{
                        position: 'relative',
                        aspectRatio: '1 / 1',
                        bgcolor: '#fff',
                        border: selected ? `2.5px solid ${colors.primaryAlt}` : '1.5px solid rgba(229,231,235,0.9)',
                        boxShadow: selected ? '0 14px 28px -12px rgba(33,90,189,.55)' : '0 2px 6px rgba(0,0,0,.05)',
                        overflow: 'hidden',
                        transition: 'all .4s cubic-bezier(.2,.8,.2,1)',
                      }}
                    >
                      <Image src={p.image} alt="" fill quality={90} sizes="(min-width:1200px) 180px, 30vw" style={{ objectFit: 'contain' }} />
                      {selected && (
                        <Box sx={{ position: 'absolute', top: 6, right: 6, bgcolor: colors.primaryAlt, color: '#fff', fontFamily: fonts.ui, fontSize: 10.5, fontWeight: 700, px: 0.8, py: 0.2 }}>
                          SELECTED
                        </Box>
                      )}
                    </Box>
                    <Typography sx={{ fontFamily: fonts.ui, fontWeight: 500, fontSize: { xs: 12.5, md: 14 }, lineHeight: 1.3, color: selected ? colors.primaryAlt : '#1A1C1C' }}>
                      {p.name}
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>

          <Box>
            <Typography component="h3" sx={headingSx}>Block Size</Typography>
            <Box role="radiogroup" aria-label="Block size" sx={{ mt: 2.5, display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {product.viz.sizes.map((b, i) => {
                const selected = i === Math.min(sizeIdx, product.viz.sizes.length - 1);
                return (
                  <ButtonBase
                    key={b.id}
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSizeIdx(i)}
                    sx={{
                      minWidth: 86,
                      minHeight: 51,
                      px: 2.5,
                      fontFamily: fonts.ui,
                      fontWeight: 500,
                      fontSize: { xs: 15, md: 17 },
                      bgcolor: selected ? colors.primaryAlt : colors.surfaceAlt,
                      color: selected ? '#fff' : '#1A1C1C',
                      border: `1.5px solid ${selected ? colors.primaryAlt : 'rgba(103,103,105,0.3)'}`,
                      transition: 'all .3s',
                      '&:hover': { borderColor: colors.primaryAlt },
                    }}
                  >
                    {b.label}
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>

          <Box>
            <Typography component="h3" sx={headingSx}>Dimensions (inches)</Typography>
            <Box sx={{ mt: 2.5, display: 'flex', gap: { xs: 2, md: 3 } }}>
              <DimInput label="Width" value={width} onChange={setWidth} />
              <DimInput label="Height" value={height} onChange={setHeight} />
            </Box>
            <Typography sx={{ mt: 1.25, fontFamily: fonts.ui, fontSize: 13.5, color: colors.label }}>
              Actual panel: {grid.actualW}" × {grid.actualH}" · {grid.total} blocks ({dimensionLimits.min}–{dimensionLimits.max} in)
            </Typography>
          </Box>

          <Button
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{ bgcolor: colors.primaryAlt, minHeight: { xs: 72, md: 96 }, fontFamily: fonts.ui, fontWeight: 700, fontSize: fluid(18, 24), border: 'none', boxShadow: 'none', '&:hover': { bgcolor: colors.primary, boxShadow: '0 18px 36px -14px rgba(33,90,189,.7)', transform: 'translateY(-2px)' } }}
          >
            Start Your Custom Design
          </Button>
        </Box>

        {/* preview panel */}
        <Box data-reveal="right" sx={{ position: 'relative', bgcolor: colors.panel, p: { xs: 1.5, sm: 3, md: '78px 6% 70px' }, order: { xs: 0, lg: 1 }, minWidth: 0 }}>
          <Box
            aria-hidden
            sx={{ position: 'absolute', top: { xs: 10, md: 18 }, left: { xs: 10, md: 24 }, zIndex: 2, bgcolor: '#fff', px: 0.8, py: 0.4, fontFamily: fonts.heading, fontWeight: 700, lineHeight: 0.95, fontSize: { xs: 11, md: 15 }, letterSpacing: '0.02em', borderBottom: '4px solid #000' }}
          >
            SEVES
            <br />
            GLASS
            <br />
            BLOCK
          </Box>

          <Box sx={{ bgcolor: '#fff', p: { xs: 1.25, sm: 2, md: 3 }, boxShadow: shadows.preview, border: '1.5px solid rgba(229,231,235,0.2)' }}>
            <Box sx={{ position: 'relative', aspectRatio: { xs: '4 / 4.2', sm: '673 / 559' }, bgcolor: '#eef1f4', overflow: 'hidden' }}>
              {inView ? (
                <GlassWall3D
                  ref={wall}
                  style={style}
                  size={size}
                  photo={product.viz.face ?? product.face}
                  cols={grid.cols}
                  rows={grid.rows}
                  frame={product.viz.frame}
                  mood={mood}
                  autoRotate={autoRotate}
                />
              ) : (
                <Skeleton variant="rectangular" sx={{ width: '100%', height: '100%' }} />
              )}

              <Chip
                icon={<AutoAwesomeRounded sx={{ fontSize: 16 }} />}
                label="AI Visualiser · 3D"
                size="small"
                sx={{ position: 'absolute', top: 10, right: 10, borderRadius: 0, bgcolor: 'rgba(0,0,0,.6)', color: '#fff', backdropFilter: 'blur(6px)', fontFamily: fonts.ui, fontWeight: 600, '& .MuiChip-icon': { color: '#9cc3ff' } }}
              />

              {/* the real block being used */}
              <Box sx={{ position: 'absolute', top: 10, left: 10, width: { xs: 54, md: 72 }, height: { xs: 54, md: 72 }, bgcolor: '#fff', border: '1px solid rgba(0,0,0,.08)', boxShadow: '0 6px 16px -6px rgba(0,0,0,.3)', display: { xs: 'none', sm: 'block' } }}>
                <Image src={product.image} alt={product.name} fill quality={90} sizes="72px" style={{ objectFit: 'contain' }} />
              </Box>

              {/* toolbar */}
              <Box
                sx={{
                  position: 'absolute', left: '50%', bottom: 10, transform: 'translateX(-50%)', display: 'flex', gap: 0.5, p: 0.5,
                  bgcolor: 'rgba(255,255,255,.82)', backdropFilter: 'blur(10px)', boxShadow: '0 8px 24px -8px rgba(0,0,0,.3)',
                }}
              >
                {([
                  ['front', 'Front view', CropFreeRounded],
                  ['angle', 'Angled view', ViewInArRounded],
                  ['close', 'Close-up', ZoomInRounded],
                ] as const).map(([v, label, Icon]) => (
                  <Tooltip key={v} title={label}>
                    <IconButton aria-label={label} onClick={() => changeView(v)} sx={{ borderRadius: 0, color: view === v && !autoRotate ? colors.primaryAlt : '#333' }}>
                      <Icon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                ))}
                <Tooltip title={autoRotate ? 'Stop rotation' : '360° rotate'}>
                  <IconButton aria-label="Toggle auto-rotate" aria-pressed={autoRotate} onClick={() => setAutoRotate((a) => !a)} sx={{ borderRadius: 0, color: autoRotate ? colors.primaryAlt : '#333' }}>
                    <ThreeSixtyRounded fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title={mood === 'day' ? 'Evening light' : 'Daylight'}>
                  <IconButton aria-label="Toggle lighting" onClick={() => setMood((m) => (m === 'day' ? 'evening' : 'day'))} sx={{ borderRadius: 0, color: '#333' }}>
                    {mood === 'day' ? <NightsStayOutlined fontSize="small" /> : <WbSunnyOutlined fontSize="small" />}
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download image">
                  <IconButton aria-label="Download preview image" onClick={download} sx={{ borderRadius: 0, color: '#333' }}>
                    <CameraAltOutlined fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            <Box sx={{ mt: { xs: 1.5, md: 3 }, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ fontFamily: fonts.ui, fontWeight: 500, fontSize: fluid(14, 18), color: colors.footerText }}>
                Realistic Wall Preview · <Box component="span" sx={{ color: colors.primaryAlt, fontWeight: 700 }}>{product.name}</Box>
              </Typography>
              <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: fluid(14, 18), color: '#000' }}>
                {grid.cols}×{grid.rows} Grid Configuration
              </Typography>
            </Box>
            <Box sx={{ mt: 1.25, display: 'flex', gap: 1.25, alignItems: 'flex-start', bgcolor: 'rgba(33,90,189,.06)', borderLeft: `3px solid ${colors.primaryAlt}`, p: 1.25 }}>
              <AutoAwesomeRounded sx={{ color: colors.primaryAlt, fontSize: 18, mt: '2px' }} />
              <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, lineHeight: 1.5, color: colors.body, flex: 1 }}>{smartTip(product, grid.cols, grid.rows)}</Typography>
            </Box>
            <Button component={Link} href={productHref(product)} endIcon={<ArrowForwardRounded />} sx={{ mt: 1, px: 0, fontFamily: fonts.ui, fontWeight: 700, minHeight: 44 }}>
              View {product.name} details
            </Button>
          </Box>
        </Box>
      </Box>

      {/* quote dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm" slotProps={{ paper: { sx: { borderRadius: 0 } } }}>
        <Box sx={{ bgcolor: colors.primaryAlt, color: '#fff', p: 3, pr: 7, position: 'relative' }}>
          <Typography variant="h4" sx={{ fontSize: 26 }}>Your Custom Design</Typography>
          <Typography sx={{ fontFamily: fonts.ui, fontSize: 14, opacity: 0.9, mt: 0.5 }}>{summary}</Typography>
          <IconButton aria-label="Close" onClick={() => setOpen(false)} sx={{ position: 'absolute', top: 12, right: 12, color: '#fff' }}>
            <CloseRounded />
          </IconButton>
        </Box>
        <DialogContent sx={{ pt: 3 }}>
          <LeadForm
            look="outlined"
            source="visualizer"
            submitLabel="Request My Quote"
            fullWidthSubmit
            extra={{ design: summary }}
            initial={{ message: `I'd like a quote for: ${summary}` }}
            onSuccess={() => setTimeout(() => setOpen(false), 1200)}
            fields={[
              { name: 'name', label: 'Full Name' },
              { name: 'email', label: 'Email', half: true },
              { name: 'phone', label: 'Phone', half: true },
              { name: 'message', label: 'Message', rows: 3 },
            ]}
          />
        </DialogContent>
      </Dialog>
    </Section>
  );
}
