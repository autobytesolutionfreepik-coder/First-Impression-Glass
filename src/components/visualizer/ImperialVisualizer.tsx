'use client';
import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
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
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import LocalFireDepartmentRounded from '@mui/icons-material/LocalFireDepartmentRounded';
import BoltRounded from '@mui/icons-material/BoltRounded';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import LeadForm from '@/components/ui/LeadForm';
import {
  blockSizes,
  blockStyles,
  computeGrid,
  defaultDimensions,
  dimensionLimits,
  imperialVisualizerCategories,
  type BlockStyle,
} from '@/data/visualizer';
import { colors, fluid, fonts, shadows } from '@/theme/tokens';
import { gsap, useGSAP } from '@/lib/gsap';
import { renderSwatch } from './textures';
import type { WallHandle, WallView } from './GlassWall3D';

const GlassWall3D = dynamic(() => import('./GlassWall3D'), {
  ssr: false,
  loading: () => <Skeleton variant="rectangular" animation="wave" sx={{ width: '100%', height: '100%', bgcolor: '#e9ecef' }} />,
});

const headingSx = {
  fontFamily: fonts.body,
  fontWeight: 600,
  fontSize: fluid(16, 21),
  lineHeight: 1.4,
  color: colors.heading,
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
} as const;

function clampDim(v: number) {
  if (!Number.isFinite(v)) return dimensionLimits.min;
  return Math.min(dimensionLimits.max, Math.max(dimensionLimits.min, Math.round(v)));
}

function DimInput({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  const num = Number(value);
  const bump = (d: number) => onChange(String(clampDim((Number.isFinite(num) ? num : 0) + d)));
  return (
    <Box sx={{ flex: 1, minWidth: 0 }}>
      <Typography
        component="label"
        htmlFor={`dim-${label}`}
        sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 600, color: colors.label, textTransform: 'uppercase', display: 'block', mb: '6px' }}
      >
        {label}
      </Typography>
      <Box
        sx={{
          display: 'flex',
          alignItems: 'center',
          bgcolor: colors.inputFill,
          border: '1.5px solid rgba(198,199,199,0.4)',
          height: { xs: 54, md: 66 },
          '&:focus-within': { borderColor: colors.primaryAlt, bgcolor: '#e4e2e2' },
          transition: 'all .25s',
        }}
      >
        <InputBase
          id={`dim-${label}`}
          value={value}
          inputProps={{ inputMode: 'numeric', 'aria-label': `${label} in inches`, min: dimensionLimits.min, max: dimensionLimits.max }}
          onChange={(e) => onChange(e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
          onBlur={() => onChange(String(clampDim(num)))}
          sx={{ flex: 1, pl: { xs: 2, md: 2.5 }, fontFamily: fonts.ui, fontSize: { xs: 18, md: 22 }, fontWeight: 700, color: '#444' }}
          endAdornment={<Box component="span" sx={{ fontFamily: fonts.ui, color: '#777', fontSize: 14, pr: 1.25, fontWeight: 600 }}>in</Box>}
        />
        <Box sx={{ display: 'flex', flexDirection: 'column', borderLeft: '1px solid rgba(0,0,0,.08)', height: '100%' }}>
          <IconButton size="small" aria-label={`Increase ${label}`} onClick={() => bump(1)} sx={{ borderRadius: 0, flex: 1, width: 34 }}>
            <AddRounded fontSize="small" />
          </IconButton>
          <IconButton size="small" aria-label={`Decrease ${label}`} onClick={() => bump(-1)} sx={{ borderRadius: 0, flex: 1, width: 34, borderTop: '1px solid rgba(0,0,0,.08)' }}>
            <RemoveRounded fontSize="small" />
          </IconButton>
        </Box>
      </Box>
    </Box>
  );
}

function getAiAdvice(categoryTitle: string, thickness: number, style: BlockStyle, cols: number, rows: number) {
  const is3Inch = thickness === 3;
  const areaSqFt = +((cols * rows * (is3Inch ? 64 : 64)) / 144).toFixed(1);
  const privacyNote =
    style.privacy === 'Maximum'
      ? 'yields 100% silhouette privacy, perfect for zero-curtain residential showers, street level powder rooms, and private commercial partitions'
      : style.privacy === 'High'
        ? 'offers high obscuration while bathing spaces in bright daylight, ideal for exterior bath windows and hallway dividers'
        : style.privacy === 'Medium'
          ? 'balances subtle light distortion with superior interior illumination, ideal for kitchens and office feature walls'
          : 'provides high light transmission (~90%+) with distortion-free optical clarity, ideal for passive-solar daylighting';

  const structuralNote =
    is3Inch
      ? 'The 3" THINLINE® Series provides ~20% weight reduction over commercial 4" block, making it ideal for vinyl-framed replacement windows and residential framed partition walls.'
      : 'The 4" PREMIERE® Series offers superior STC sound transmission loss and supports curved wall construction using Allbend 22.5° or Tridron 45° units with ladder wire joint reinforcing.';

  return {
    headline: `${style.name} · ${thickness}" Imperial Block (${style.light}% Light Transmission)`,
    text: `${style.name} ${privacyNote}. ${structuralNote} For this ~${areaSqFt} sq. ft. panel (${cols}×${rows} blocks), we recommend ${is3Inch ? 'ProVantage Silicone system or mortar with perimeter anchors' : 'galvanized ladder reinforcing every 2 courses'}.`,
  };
}

export default function ImperialVisualizer() {
  const root = useRef<HTMLDivElement>(null);
  const wall = useRef<WallHandle>(null);
  const [catId, setCatId] = useState(imperialVisualizerCategories[0].id);
  const category = imperialVisualizerCategories.find((c) => c.id === catId)!;
  const [styleId, setStyleId] = useState(category.defaultStyle);
  const [sizeId, setSizeId] = useState(category.defaultSize);
  const [frameType, setFrameType] = useState<'vinyl' | 'mortar'>('vinyl');
  const [width, setWidth] = useState(String(defaultDimensions.width));
  const [height, setHeight] = useState(String(defaultDimensions.height));
  const [view, setView] = useState<WallView>('front');
  const [autoRotate, setAutoRotate] = useState(false);
  const [mood, setMood] = useState<'day' | 'evening'>('day');
  const [swatches, setSwatches] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const [inView, setInView] = useState(false);

  const style = blockStyles[styleId] || blockStyles['nubio'];
  const size = blockSizes[sizeId] || blockSizes['8x8-3'];
  const dW = useDeferredValue(clampDim(Number(width) || 0));
  const dH = useDeferredValue(clampDim(Number(height) || 0));
  const grid = useMemo(() => computeGrid(dW, dH, size), [dW, dH, size]);
  const thickness = category.thickness || 4;
  const advice = useMemo(() => getAiAdvice(category.label, thickness, style, grid.cols, grid.rows), [category, thickness, style, grid]);

  // generate swatches client side
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const out: Record<string, string> = {};
      Object.values(blockStyles).forEach((s) => (out[s.id] = renderSwatch(s, 220)));
      setSwatches(out);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // load WebGL when approaching viewport
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && (setInView(true), io.disconnect()), { rootMargin: '400px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const { contextSafe } = useGSAP({ scope: root });

  const selectCategory = contextSafe((id: string) => {
    if (id === catId) return;
    const next = imperialVisualizerCategories.find((c) => c.id === id)!;
    setCatId(id);
    setStyleId(next.defaultStyle);
    setSizeId(next.defaultSize);
    setFrameType(next.frame);
    requestAnimationFrame(() => {
      gsap.fromTo('.iviz-style', { y: 20, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out' });
      gsap.fromTo('.iviz-size', { y: 10, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.03, ease: 'power3.out' });
      gsap.fromTo('.iviz-advice', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.45 });
    });
  });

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
    a.download = `seves-imperial-${style.id}-${thickness}inch-${grid.cols}x${grid.rows}.png`;
    a.click();
  };

  const summary = `Seves Imperial Line · ${category.label} · ${style.name} Pattern · ${size.label} (${size.actualLabel || ''}) · ${thickness}" Thickness · ${grid.cols}×${grid.rows} (${grid.total} blocks) · Size: ${grid.actualW}" W × ${grid.actualH}" H · ${frameType === 'vinyl' ? 'Silicone ProVantage System' : 'Mortar Assembly'}`;

  return (
    <Section id="imperial-visualizer" ref={root} sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 9.5 } }}>
      {/* Header */}
      <Box sx={{ textAlign: 'center', maxWidth: 1080, mx: 'auto' }}>
        <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(0,74,173,.08)', px: 2, py: 0.75, mb: 1.5 }}>
          <AutoAwesomeRounded sx={{ color: colors.primary, fontSize: 18 }} />
          <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 13, letterSpacing: '0.14em', textTransform: 'uppercase', color: colors.primary }}>
            Interactive AI 3D Visualizer · Imperial Line
          </Typography>
        </Box>
        <SectionTitle data-reveal="up" color={colors.primaryAlt}>
          Design & Preview Your Imperial Glass Block Wall
        </SectionTitle>
        <SubCopy data-reveal="up" sx={{ mt: 0.5, maxWidth: 840, mx: 'auto' }}>
          Compare real 3" THINLINE® vs 4" PREMIERE® thickness in 3D, experiment with authentic Seves patterns and nominal sizes, and calculate instant block quantities with engineered advice.
        </SubCopy>
      </Box>

      {/* Thickness & Series Switcher Tabs */}
      <Box
        role="tablist"
        aria-label="Imperial Series thickness"
        data-reveal="up"
        sx={{
          mt: { xs: 3.5, md: 4.5 },
          display: 'flex',
          justifyContent: 'center',
          flexWrap: 'wrap',
          gap: { xs: 1, md: 2 },
        }}
      >
        {imperialVisualizerCategories.map((c) => {
          const active = c.id === catId;
          const isFire = c.id === 'imperial-fire-rated';
          return (
            <ButtonBase
              key={c.id}
              role="tab"
              aria-selected={active}
              onClick={() => selectCategory(c.id)}
              sx={{
                px: { xs: 2, md: 3 },
                py: { xs: 1.25, md: 1.5 },
                bgcolor: active ? colors.primary : '#fff',
                color: active ? '#fff' : colors.heading,
                border: `2px solid ${active ? colors.primary : 'rgba(0,0,0,0.12)'}`,
                fontFamily: fonts.ui,
                fontWeight: 700,
                fontSize: { xs: 14, md: 16 },
                letterSpacing: '0.02em',
                transition: 'all .25s ease',
                boxShadow: active ? '0 10px 24px -8px rgba(0,74,173,.5)' : 'none',
                display: 'flex',
                alignItems: 'center',
                gap: 1,
                '&:hover': { bgcolor: active ? colors.primaryDark : '#f8f9fa', transform: 'translateY(-2px)' },
              }}
            >
              {isFire && <LocalFireDepartmentRounded sx={{ fontSize: 18, color: active ? '#ffb300' : '#e65100' }} />}
              {!isFire && <ShieldOutlined sx={{ fontSize: 18, color: active ? '#a5d6a7' : colors.primary }} />}
              {c.label}
            </ButtonBase>
          );
        })}
      </Box>

      {/* Main Grid: Controls + 3D Viewport */}
      <Box
        sx={{
          mt: { xs: 4, md: 6 },
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', lg: 'minmax(0, 560px) minmax(0, 1fr)' },
          gap: { xs: 4, lg: 6, xl: 8 },
          alignItems: 'start',
        }}
      >
        {/* Controls Column */}
        <Box data-reveal="left" sx={{ display: 'grid', gap: { xs: 3.5, md: 4.5 }, order: { xs: 1, lg: 0 } }}>
          {/* Pattern Selection */}
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography component="h3" sx={headingSx}>
                1. Select Imperial Pattern
              </Typography>
              <Chip
                label={`${style.privacy} Privacy · ${style.light}% Light`}
                size="small"
                sx={{ borderRadius: 0, bgcolor: 'rgba(0,74,173,.08)', color: colors.primary, fontFamily: fonts.ui, fontWeight: 700 }}
              />
            </Box>
            <Box
              role="radiogroup"
              aria-label="Glass block style"
              sx={{
                display: 'grid',
                gridTemplateColumns: { xs: 'repeat(3, 1fr)', sm: 'repeat(4, 1fr)' },
                gap: { xs: 1.25, md: 1.5 },
              }}
            >
              {category.styles.map((id) => {
                const s = blockStyles[id] || blockStyles['nubio'];
                const selected = id === styleId;
                return (
                  <ButtonBase
                    key={id}
                    className="iviz-style"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setStyleId(id)}
                    sx={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'stretch',
                      textAlign: 'center',
                      p: 0.5,
                      border: selected ? `2.5px solid ${colors.primaryAlt}` : '1.5px solid rgba(220,223,228,0.8)',
                      bgcolor: '#fff',
                      transition: 'all .25s',
                      transform: selected ? 'scale(1.02)' : 'none',
                      boxShadow: selected ? '0 10px 20px -8px rgba(33,90,189,.4)' : 'none',
                      '&:hover': { borderColor: colors.primaryAlt, transform: 'translateY(-2px)' },
                    }}
                  >
                    <Box
                      sx={{
                        position: 'relative',
                        aspectRatio: '1 / 1',
                        bgcolor: '#f8f9fa',
                        overflow: 'hidden',
                        backgroundImage: swatches[id] ? `url(${swatches[id]})` : 'none',
                        backgroundSize: 'cover',
                      }}
                    >
                      {selected && (
                        <Box sx={{ position: 'absolute', top: 4, right: 4, bgcolor: colors.primaryAlt, color: '#fff', px: 0.6, py: 0.1, fontSize: 10, fontWeight: 800, fontFamily: fonts.ui }}>
                          ACTIVE
                        </Box>
                      )}
                    </Box>
                    <Typography sx={{ fontFamily: fonts.ui, fontWeight: selected ? 700 : 500, fontSize: 13, pt: 0.75, pb: 0.25, color: selected ? colors.primaryAlt : colors.heading }}>
                      {s.name}
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>

          {/* Size & Thickness Options */}
          <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5 }}>
              <Typography component="h3" sx={headingSx}>
                2. Block Size & Depth
              </Typography>
              <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.label }}>
                Thickness: <strong>{thickness}" Nominal</strong> ({thickness === 3 ? '3⅛"' : '3⅞"'} Actual)
              </Typography>
            </Box>
            <Box role="radiogroup" aria-label="Block size" sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              {category.sizes.map((sId) => {
                const b = blockSizes[sId];
                if (!b) return null;
                const selected = b.id === sizeId;
                return (
                  <ButtonBase
                    key={b.id}
                    className="iviz-size"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setSizeId(b.id)}
                    sx={{
                      minWidth: { xs: 80, sm: 96 },
                      py: 1.25,
                      px: 2,
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      bgcolor: selected ? colors.primaryAlt : '#fff',
                      color: selected ? '#fff' : colors.heading,
                      border: `2px solid ${selected ? colors.primaryAlt : 'rgba(0,0,0,0.12)'}`,
                      transition: 'all .25s',
                      boxShadow: selected ? '0 6px 16px -6px rgba(33,90,189,.5)' : 'none',
                      '&:hover': { borderColor: colors.primaryAlt },
                    }}
                  >
                    <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 16 }}>{b.label}</Typography>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, opacity: selected ? 0.9 : 0.65 }}>
                      {b.actualLabel || `${b.w}" × ${b.h}"`}
                    </Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>

          {/* Assembly / Installation System */}
          <Box>
            <Typography component="h3" sx={headingSx}>
              3. Installation System
            </Typography>
            <Box sx={{ mt: 1.5, display: 'grid', gridTemplateColumns: 'repeat(2, 1fr)', gap: 1.5 }}>
              <ButtonBase
                onClick={() => setFrameType('vinyl')}
                sx={{
                  p: 1.5,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  bgcolor: frameType === 'vinyl' ? 'rgba(0,74,173,.07)' : '#fff',
                  border: `2px solid ${frameType === 'vinyl' ? colors.primary : 'rgba(0,0,0,.12)'}`,
                  transition: 'all .25s',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: frameType === 'vinyl' ? colors.primary : colors.heading }}>
                  <BoltRounded sx={{ fontSize: 18 }} />
                  <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 14 }}>Silicone (ProVantage)</Typography>
                </Box>
                <Typography sx={{ mt: 0.5, fontFamily: fonts.ui, fontSize: 12, color: colors.body }}>
                  Mortarless spacer channels & silicone sealant. Clean DIY installation.
                </Typography>
              </ButtonBase>
              <ButtonBase
                onClick={() => setFrameType('mortar')}
                sx={{
                  p: 1.5,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'flex-start',
                  textAlign: 'left',
                  bgcolor: frameType === 'mortar' ? 'rgba(0,74,173,.07)' : '#fff',
                  border: `2px solid ${frameType === 'mortar' ? colors.primary : 'rgba(0,0,0,.12)'}`,
                  transition: 'all .25s',
                }}
              >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: frameType === 'mortar' ? colors.primary : colors.heading }}>
                  <ShieldOutlined sx={{ fontSize: 18 }} />
                  <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 14 }}>Mortar Assembly</Typography>
                </Box>
                <Typography sx={{ mt: 0.5, fontFamily: fonts.ui, fontSize: 12, color: colors.body }}>
                  Traditional mortar with ladder wire reinforcement. Maximum rigidity & fire-code compliant.
                </Typography>
              </ButtonBase>
            </Box>
          </Box>

          {/* Wall Dimensions (Inches) */}
          <Box>
            <Typography component="h3" sx={headingSx}>
              4. Opening Dimensions (Inches)
            </Typography>
            <Box sx={{ mt: 1.5, display: 'flex', gap: { xs: 2, md: 3 } }}>
              <DimInput label="Opening Width" value={width} onChange={setWidth} />
              <DimInput label="Opening Height" value={height} onChange={setHeight} />
            </Box>
            <Box sx={{ mt: 1.25, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', fontFamily: fonts.ui, fontSize: 13, color: colors.label }}>
              <span>Actual Panel: <strong>{grid.actualW}" W × {grid.actualH}" H</strong></span>
              <span>Grid: <strong>{grid.cols} cols × {grid.rows} rows</strong> ({grid.total} blocks total)</span>
            </Box>
          </Box>

          {/* CTA Quote Request */}
          <Button
            variant="contained"
            onClick={() => setOpen(true)}
            sx={{
              bgcolor: colors.primaryAlt,
              minHeight: { xs: 64, md: 80 },
              fontFamily: fonts.ui,
              fontWeight: 700,
              fontSize: fluid(17, 22),
              letterSpacing: '0.04em',
              textTransform: 'uppercase',
              border: 'none',
              boxShadow: 'none',
              '&:hover': { bgcolor: colors.primary, boxShadow: '0 16px 32px -12px rgba(33,90,189,.7)', transform: 'translateY(-2px)' },
            }}
          >
            Get Custom Quote for this Layout
          </Button>
        </Box>

        {/* 3D Viewport Column */}
        <Box data-reveal="right" sx={{ position: 'relative', bgcolor: colors.panel, p: { xs: 1.5, sm: 2.5, md: '48px 5% 42px' }, order: { xs: 0, lg: 1 } }}>
          {/* Seves Glass Block Branding Badge */}
          <Box
            aria-hidden
            sx={{
              position: 'absolute',
              top: { xs: 12, md: 16 },
              left: { xs: 12, md: 20 },
              zIndex: 2,
              bgcolor: '#fff',
              px: 1,
              py: 0.5,
              fontFamily: fonts.heading,
              fontWeight: 700,
              lineHeight: 0.95,
              fontSize: { xs: 11, md: 14 },
              letterSpacing: '0.02em',
              borderBottom: '4px solid #000',
              boxShadow: '0 2px 8px rgba(0,0,0,.15)',
            }}
          >
            SEVES
            <br />
            IMPERIAL
            <br />
            LINE
          </Box>

          <Box sx={{ bgcolor: '#fff', p: { xs: 1.25, sm: 2, md: 2.5 }, boxShadow: shadows.preview, border: '1.5px solid rgba(229,231,235,0.3)' }}>
            <Box sx={{ position: 'relative', aspectRatio: { xs: '4 / 4.2', sm: '673 / 540' }, bgcolor: '#eef1f4', overflow: 'hidden' }}>
              {inView ? (
                <GlassWall3D
                  ref={wall}
                  style={style}
                  size={size}
                  cols={grid.cols}
                  rows={grid.rows}
                  frame={frameType}
                  mood={mood}
                  autoRotate={autoRotate}
                />
              ) : (
                <Skeleton variant="rectangular" sx={{ width: '100%', height: '100%' }} />
              )}

              {/* Badges on Viewport */}
              <Box sx={{ position: 'absolute', top: 10, right: 10, display: 'flex', flexDirection: 'column', gap: 0.75, alignItems: 'flex-end' }}>
                <Chip
                  icon={<AutoAwesomeRounded sx={{ fontSize: 16 }} />}
                  label={`3D · ${thickness}" ${category.label.split(' ')[1] || 'Imperial'}`}
                  size="small"
                  sx={{
                    borderRadius: 0,
                    bgcolor: 'rgba(0,0,0,.7)',
                    color: '#fff',
                    backdropFilter: 'blur(6px)',
                    fontFamily: fonts.ui,
                    fontWeight: 700,
                    '& .MuiChip-icon': { color: '#9cc3ff' },
                  }}
                />
                <Chip
                  label={`${grid.total} BLOCKS (${grid.cols}×${grid.rows})`}
                  size="small"
                  sx={{ borderRadius: 0, bgcolor: colors.primary, color: '#fff', fontFamily: fonts.ui, fontWeight: 800, fontSize: 11 }}
                />
              </Box>

              {/* Viewport Toolbar */}
              <Box
                sx={{
                  position: 'absolute',
                  left: '50%',
                  bottom: 12,
                  transform: 'translateX(-50%)',
                  display: 'flex',
                  gap: 0.5,
                  p: 0.5,
                  bgcolor: 'rgba(255,255,255,.9)',
                  backdropFilter: 'blur(10px)',
                  boxShadow: '0 8px 24px -8px rgba(0,0,0,.35)',
                }}
              >
                {([
                  ['front', 'Front View', CropFreeRounded],
                  ['angle', 'Angled View', ViewInArRounded],
                  ['close', 'Close-Up View', ZoomInRounded],
                ] as const).map(([v, label, Icon]) => (
                  <Tooltip key={v} title={label}>
                    <IconButton aria-label={label} onClick={() => changeView(v)} sx={{ borderRadius: 0, color: view === v && !autoRotate ? colors.primaryAlt : '#333' }}>
                      <Icon fontSize="small" />
                    </IconButton>
                  </Tooltip>
                ))}
                <Tooltip title={autoRotate ? 'Stop Rotation' : '360° Rotate'}>
                  <IconButton aria-label="Toggle auto-rotate" aria-pressed={autoRotate} onClick={() => setAutoRotate((a) => !a)} sx={{ borderRadius: 0, color: autoRotate ? colors.primaryAlt : '#333' }}>
                    <ThreeSixtyRounded fontSize="small" />
                  </IconButton>
                </Tooltip>
                <Tooltip title={mood === 'day' ? 'Evening Warm Lighting' : 'Clear Daylight'}>
                  <IconButton aria-label="Toggle lighting mode" onClick={() => setMood((m) => (m === 'day' ? 'evening' : 'day'))} sx={{ borderRadius: 0, color: '#333' }}>
                    {mood === 'day' ? <NightsStayOutlined fontSize="small" /> : <WbSunnyOutlined fontSize="small" />}
                  </IconButton>
                </Tooltip>
                <Tooltip title="Download 3D Snapshot">
                  <IconButton aria-label="Download preview snapshot" onClick={download} sx={{ borderRadius: 0, color: '#333' }}>
                    <CameraAltOutlined fontSize="small" />
                  </IconButton>
                </Tooltip>
              </Box>
            </Box>

            {/* Spec readout & AI Advisor Card */}
            <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 1 }}>
              <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: fluid(14, 18), color: colors.heading }}>
                {style.name} · {thickness}" Thickness ({size.label})
              </Typography>
              <Typography sx={{ fontFamily: fonts.ui, fontWeight: 800, fontSize: fluid(14, 18), color: colors.primary }}>
                {grid.actualW}" W × {grid.actualH}" H Panel
              </Typography>
            </Box>

            <Box className="iviz-advice" sx={{ mt: 1.5, p: 1.5, bgcolor: 'rgba(33,90,189,.06)', borderLeft: `4px solid ${colors.primaryAlt}`, display: 'flex', gap: 1.25, alignItems: 'flex-start' }}>
              <AutoAwesomeRounded sx={{ color: colors.primaryAlt, fontSize: 20, mt: '2px', flexShrink: 0 }} />
              <Box>
                <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 13.5, color: colors.heading }}>
                  {advice.headline}
                </Typography>
                <Typography sx={{ mt: 0.25, fontFamily: fonts.ui, fontSize: 13, lineHeight: 1.5, color: colors.body }}>
                  {advice.text}
                </Typography>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* Quote Request Dialog Modal */}
      <Dialog open={open} onClose={() => setOpen(false)} fullWidth maxWidth="sm" slotProps={{ paper: { sx: { borderRadius: 0 } } }}>
        <Box sx={{ bgcolor: colors.primaryAlt, color: '#fff', p: 3, pr: 7, position: 'relative' }}>
          <Typography variant="h4" sx={{ fontSize: 24, fontWeight: 700 }}>
            Request Quote for Imperial Layout
          </Typography>
          <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, opacity: 0.95, mt: 0.75, lineHeight: 1.4 }}>
            {summary}
          </Typography>
          <IconButton aria-label="Close quote modal" onClick={() => setOpen(false)} sx={{ position: 'absolute', top: 12, right: 12, color: '#fff' }}>
            <CloseRounded />
          </IconButton>
        </Box>
        <DialogContent sx={{ pt: 3 }}>
          <LeadForm
            look="outlined"
            source="imperial-visualizer"
            submitLabel="Request Imperial Line Quote"
            fullWidthSubmit
            extra={{ design: summary }}
            initial={{ message: `I'd like an estimate for: ${summary}` }}
            onSuccess={() => setTimeout(() => setOpen(false), 1200)}
            fields={[
              { name: 'name', label: 'Full Name' },
              { name: 'email', label: 'Email', half: true },
              { name: 'phone', label: 'Phone', half: true },
              { name: 'message', label: 'Message & Project Location', rows: 3 },
            ]}
          />
        </DialogContent>
      </Dialog>
    </Section>
  );
}
