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
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import LeadForm from '@/components/ui/LeadForm';
import {
  blockSizes, blockStyles, categories, computeGrid, defaultDimensions, dimensionLimits, type BlockStyle,
} from '@/data/visualizer';
import { colors, fluid, fonts, shadows } from '@/theme/tokens';
import { gsap, useGSAP } from '@/lib/gsap';
import { renderSwatch } from './textures';
import type { WallHandle, WallView } from './GlassWall3D';

const GlassWall3D = dynamic(() => import('./GlassWall3D'), {
  ssr: false,
  loading: () => <Skeleton variant="rectangular" animation="wave" sx={{ width: '100%', height: '100%', bgcolor: '#e9ecef' }} />,
});

const headingSx = { fontFamily: fonts.body, fontWeight: 500, fontSize: fluid(18, 24), lineHeight: 1.5, color: '#000', textTransform: 'uppercase' } as const;

/** rule-based "AI" advice from the current selection */
function smartTip(style: BlockStyle, cols: number, rows: number) {
  const area = (cols * rows) / 100;
  const use =
    style.privacy === 'Maximum' ? 'bathrooms, showers and street-facing windows'
      : style.privacy === 'High' ? 'bedrooms, partitions and stairwells'
        : style.privacy === 'Medium' ? 'kitchens, basements and accent walls'
          : 'sunrooms, passive-solar walls and spaces where view matters';
  return `${style.name} lets ~${style.light}% of daylight through with ${style.privacy.toLowerCase()} privacy — ideal for ${use}.${area > 3 ? ' For a wall this size we recommend reinforcement every 2 courses.' : ''}`;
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

export default function Visualizer() {
  const root = useRef<HTMLDivElement>(null);
  const wall = useRef<WallHandle>(null);
  const [catId, setCatId] = useState(categories[0].id);
  const category = categories.find((c) => c.id === catId)!;
  const [styleId, setStyleId] = useState(category.defaultStyle);
  const [sizeId, setSizeId] = useState(category.defaultSize);
  const [width, setWidth] = useState(String(defaultDimensions.width));
  const [height, setHeight] = useState(String(defaultDimensions.height));
  const [view, setView] = useState<WallView>('front');
  const [autoRotate, setAutoRotate] = useState(false);
  const [mood, setMood] = useState<'day' | 'evening'>('day');

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cParam = params.get('category');
    const sParam = params.get('style');
    const szParam = params.get('size');
    if (cParam) {
      const foundCat = categories.find((c) => c.id === cParam);
      if (foundCat) {
        setCatId(foundCat.id);
        setStyleId(sParam && foundCat.styles.includes(sParam) ? sParam : foundCat.defaultStyle);
        setSizeId(szParam && foundCat.sizes.includes(szParam) ? szParam : foundCat.defaultSize);
        return;
      }
    }
    if (sParam && blockStyles[sParam]) setStyleId(sParam);
    if (szParam && blockSizes[szParam]) setSizeId(szParam);
  }, []);
  const [swatches, setSwatches] = useState<Record<string, string>>({});
  const [open, setOpen] = useState(false);
  const [inView, setInView] = useState(false);

  const style = blockStyles[styleId];
  const size = blockSizes[sizeId];
  const dW = useDeferredValue(clampDim(Number(width) || 0));
  const dH = useDeferredValue(clampDim(Number(height) || 0));
  const grid = useMemo(() => computeGrid(dW, dH, size), [dW, dH, size]);

  // thumbnails are rendered once on the client
  useEffect(() => {
    const id = requestAnimationFrame(() => {
      const out: Record<string, string> = {};
      Object.values(blockStyles).forEach((s) => (out[s.id] = renderSwatch(s, 200)));
      setSwatches(out);
    });
    return () => cancelAnimationFrame(id);
  }, []);

  // mount the WebGL canvas only when the section approaches the viewport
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
    const next = categories.find((c) => c.id === id)!;
    setCatId(id);
    setStyleId(next.defaultStyle);
    setSizeId(next.defaultSize);
    requestAnimationFrame(() => {
      gsap.fromTo('.viz-style', { y: 24, autoAlpha: 0, scale: 0.96 }, { y: 0, autoAlpha: 1, scale: 1, duration: 0.6, stagger: 0.05, ease: 'power3.out' });
      gsap.fromTo('.viz-size', { y: 12, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.04, ease: 'power3.out' });
      gsap.fromTo('.viz-desc', { autoAlpha: 0, y: 8 }, { autoAlpha: 1, y: 0, duration: 0.5 });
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
    a.download = `glass-block-${style.id}-${grid.cols}x${grid.rows}.png`;
    a.click();
  };

  const summary = `${category.label} · ${style.name} · ${size.label} blocks · ${grid.cols}×${grid.rows} (${grid.total} blocks) · ${grid.actualW}" × ${grid.actualH}" · ${category.frame === 'vinyl' ? 'Vinyl frame' : 'Mortar joints'}`;

  return (
    <Section id="visualizer" ref={root} sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 7.5 } }}>
      {/* heading */}
      <Box sx={{ textAlign: 'center', maxWidth: 960, mx: 'auto' }}>
        <SectionTitle data-reveal="up" color={colors.primaryAlt}>Design Your Perfect Glass Block Layout</SectionTitle>
        <SubCopy className="viz-desc" data-reveal="up" sx={{ mt: 0.25 }}>{category.description}</SubCopy>
      </Box>

      {/* categories */}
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
        {categories.map((c) => {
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
                minHeight: 40,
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
              {c.label}
            </ButtonBase>
          );
        })}
      </Box>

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
        <Box data-reveal="left" sx={{ display: 'grid', gap: { xs: 3, md: '48px' }, order: { xs: 1, lg: 0 } }}>
          <Box>
            <Typography component="h3" sx={headingSx}>Glass Block Style</Typography>
            <Box role="radiogroup" aria-label="Glass block style" sx={{ mt: 3, display: 'grid', gridTemplateColumns: 'repeat(3, minmax(0, 1fr))', gap: { xs: 1.5, md: '18px' } }}>
              {category.styles.map((id) => {
                const s = blockStyles[id];
                const selected = id === styleId;
                return (
                  <ButtonBase
                    key={id}
                    className="viz-style"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => setStyleId(id)}
                    sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', gap: 1.5, textAlign: 'center', '&:hover .sw': { transform: 'translateY(-4px)' } }}
                  >
                    <Box
                      className="sw"
                      sx={{
                        position: 'relative',
                        aspectRatio: '181 / 190',
                        bgcolor: '#fff',
                        border: selected ? `2.5px solid ${colors.primaryAlt}` : '1.5px solid rgba(229,231,235,0.9)',
                        boxShadow: selected ? '0 14px 28px -12px rgba(33,90,189,.55)' : '0 2px 6px rgba(0,0,0,.05)',
                        overflow: 'hidden',
                        transition: 'all .4s cubic-bezier(.2,.8,.2,1)',
                        backgroundImage: swatches[id] ? `url(${swatches[id]})` : 'linear-gradient(135deg,#f6f7f9,#e3e7eb)',
                        backgroundSize: 'cover',
                      }}
                    >
                      {selected && (
                        <Box sx={{ position: 'absolute', top: 6, right: 6, bgcolor: colors.primaryAlt, color: '#fff', fontFamily: fonts.ui, fontSize: 11, fontWeight: 700, px: 0.8, py: 0.2 }}>
                          SELECTED
                        </Box>
                      )}
                    </Box>
                    <Typography sx={{ fontFamily: fonts.ui, fontWeight: 500, fontSize: 15, lineHeight: '22px', color: selected ? colors.primaryAlt : '#1A1C1C' }}>{s.name}</Typography>
                  </ButtonBase>
                );
              })}
            </Box>
          </Box>

          <Box>
            <Typography component="h3" sx={headingSx}>Block Size</Typography>
            <Box role="radiogroup" aria-label="Block size" sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: '12px' }}>
              {Object.values(blockSizes).map((b) => {
                const allowed = category.sizes.includes(b.id);
                const selected = b.id === sizeId;
                return (
                  <ButtonBase
                    key={b.id}
                    className="viz-size"
                    role="radio"
                    aria-checked={selected}
                    disabled={!allowed}
                    onClick={() => setSizeId(b.id)}
                    sx={{
                      minWidth: 86,
                      height: 51,
                      px: 3,
                      fontFamily: fonts.ui,
                      fontWeight: 500,
                      fontSize: 18,
                      bgcolor: selected ? colors.primaryAlt : colors.surfaceAlt,
                      color: selected ? '#fff' : '#1A1C1C',
                      border: `1.5px solid ${selected ? colors.primaryAlt : 'rgba(103,103,105,0.3)'}`,
                      transition: 'all .3s',
                      opacity: allowed ? 1 : 0.35,
                      textDecoration: allowed ? 'none' : 'line-through',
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
            <Box sx={{ mt: 3, display: 'flex', gap: { xs: 2, md: 3 } }}>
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
        <Box data-reveal="right" sx={{ position: 'relative', bgcolor: colors.panel, p: { xs: 1.5, sm: 3, md: '78px 6% 70px' }, order: { xs: 0, lg: 1 } }}>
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
                  cols={grid.cols}
                  rows={grid.rows}
                  frame={category.frame}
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
              <Typography sx={{ fontFamily: fonts.ui, fontWeight: 500, fontSize: fluid(14, 18), color: colors.footerText }}>Realistic Wall Preview</Typography>
              <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: fluid(14, 18), color: '#000' }}>
                {grid.cols}×{grid.rows} Grid Configuration
              </Typography>
            </Box>
            <Box sx={{ mt: 1.25, display: 'flex', gap: 1.25, alignItems: 'flex-start', bgcolor: 'rgba(33,90,189,.06)', borderLeft: `3px solid ${colors.primaryAlt}`, p: 1.25 }}>
              <AutoAwesomeRounded sx={{ color: colors.primaryAlt, fontSize: 18, mt: '2px' }} />
              <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, lineHeight: 1.5, color: colors.body }}>{smartTip(style, grid.cols, grid.rows)}</Typography>
            </Box>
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
