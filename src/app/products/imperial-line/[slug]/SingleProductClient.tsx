'use client';
import { useMemo, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import Image from 'next/image';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import IconButton from '@mui/material/IconButton';
import InputBase from '@mui/material/InputBase';
import Paper from '@mui/material/Paper';
import Skeleton from '@mui/material/Skeleton';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Tooltip from '@mui/material/Tooltip';
import Typography from '@mui/material/Typography';
import ArrowBackRounded from '@mui/icons-material/ArrowBackRounded';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import WbSunnyOutlined from '@mui/icons-material/WbSunnyOutlined';
import VisibilityOutlined from '@mui/icons-material/VisibilityOutlined';
import VolumeDownOutlined from '@mui/icons-material/VolumeDownOutlined';
import LocalFireDepartmentRounded from '@mui/icons-material/LocalFireDepartmentRounded';
import CalculateOutlined from '@mui/icons-material/CalculateOutlined';
import ArchitectureOutlined from '@mui/icons-material/ArchitectureOutlined';
import ThreeSixtyRounded from '@mui/icons-material/ThreeSixtyRounded';
import CropFreeRounded from '@mui/icons-material/CropFreeRounded';
import ViewInArRounded from '@mui/icons-material/ViewInArRounded';
import ZoomInRounded from '@mui/icons-material/ZoomInRounded';
import NightsStayOutlined from '@mui/icons-material/NightsStayOutlined';
import OpenInNewRounded from '@mui/icons-material/OpenInNewRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  thinlinePatterns,
  premierePatterns,
  getFormatSpecs,
  getProductFormatImage,
  SHAPE_PATTERN_IMAGES,
  FORMAT_SPECS,
  type UnifiedImperialProduct,
} from '@/data/imperialLine';
import { blockSizes, blockStyles, JOINT, type BlockSize } from '@/data/visualizer';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';
import type { WallHandle, WallView } from '@/components/visualizer/GlassWall3D';

const GlassWall3D = dynamic(() => import('@/components/visualizer/GlassWall3D'), {
  ssr: false,
  loading: () => <Skeleton variant="rectangular" animation="wave" sx={{ width: '100%', height: '100%', bgcolor: '#e9ecef' }} />,
});

export default function SingleProductClient({ product }: { product: UnifiedImperialProduct }) {
  const isShape = product.type === 'shape' || product.series.toLowerCase().includes('shape');
  const wall = useRef<WallHandle>(null);
  const [viewMode, setViewMode] = useState<'3d' | 'photo'>('photo');
  const [selectedShapePattern, setSelectedShapePattern] = useState<'Cortina' | 'Nubio'>('Cortina');
  const [selectedSizeIndex, setSelectedSizeIndex] = useState(0);
  const [camView, setCamView] = useState<WallView>('front');
  const [autoRotate, setAutoRotate] = useState(false);
  const [mood, setMood] = useState<'day' | 'evening'>('day');

  // Calculator inputs
  const [calcW, setCalcW] = useState('48');
  const [calcH, setCalcH] = useState('48');

  // Related products
  const relatedList = useMemo(() => {
    const pool = product.thickness === '3"' ? thinlinePatterns : premierePatterns;
    return pool.filter((p) => p.slug !== product.slug).slice(0, 3);
  }, [product]);

  // Visualizer style mapping
  const style = blockStyles[product.visualizerStyleId] || blockStyles['nubio'];
  const is3Inch = product.thickness === '3"';

  // Active Format & Dimensions resolution
  const activeNominal = product.sizes[selectedSizeIndex] || product.sizes[0] || (is3Inch ? '8" × 8" × 3"' : '8" × 8" × 4"');
  const activeFormat = getFormatSpecs(activeNominal);
  const size: BlockSize = blockSizes[activeFormat.sizeKey3D] || (is3Inch ? blockSizes['8x8-3'] : blockSizes['8x8']);
  const currentFormatImage = useMemo(() => {
    if (isShape && SHAPE_PATTERN_IMAGES[product.slug]) {
      return SHAPE_PATTERN_IMAGES[product.slug][selectedShapePattern] || product.image;
    }
    return getProductFormatImage(product.image, activeFormat.nominal);
  }, [isShape, product.slug, product.image, selectedShapePattern, activeFormat.nominal]);

  // Material Estimation calculation based on active format
  const cWidth = Math.max(12, Math.min(240, Number(calcW) || 48));
  const cHeight = Math.max(12, Math.min(240, Number(calcH) || 48));
  const blockW = activeFormat.nominalW || 8;
  const blockH = activeFormat.nominalH || 8;
  const cols = Math.max(1, Math.floor((cWidth + JOINT) / (blockW + JOINT)));
  const rows = Math.max(1, Math.floor((cHeight + JOINT) / (blockH + JOINT)));
  const totalBlocks = cols * rows;
  const siliconeTubes = Math.ceil(totalBlocks * 0.12);
  const mortarBags = Math.ceil(totalBlocks * 0.08);
  const perimeterFeet = Math.ceil(((cols * blockW + rows * blockH) * 2) / 12);
  const estimatedWeightLbs = Math.round(totalBlocks * activeFormat.weightLbs);

  const changeCam = (v: WallView) => {
    setCamView(v);
    setAutoRotate(false);
    wall.current?.setView(v);
  };

  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        {/* Breadcrumb & Hero Header */}
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 4, md: 6 }, pb: { xs: 5, md: 7 }, position: 'relative' }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            {/* Breadcrumb nav */}
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 2.5 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>
                Home
              </Link>
              <span>/</span>
              <Link href="/products/imperial-line" style={{ color: '#90caf9', textDecoration: 'none' }}>
                Seves Imperial Line
              </Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>
                {product.name}
              </Typography>
            </Box>

            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 2 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 1.5 }}>
                <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(62,193,243,0.15)', border: '1px solid rgba(62,193,243,0.3)', px: 1.5, py: 0.5 }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6' }}>
                    {product.series}
                  </Typography>
                </Box>
                {product.sevesSku && (
                  <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 0.75, bgcolor: 'rgba(255,255,255,0.08)', border: '1px solid rgba(255,255,255,0.18)', px: 1.25, py: 0.5 }}>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 500, letterSpacing: '0.06em', color: '#B0BEC5' }}>
                      SKU: <span style={{ color: '#fff', fontWeight: 700 }}>{product.sevesSku}</span>
                    </Typography>
                  </Box>
                )}
                {product.sevesUrl && (
                  <Button
                    component="a"
                    href={product.sevesUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    size="small"
                    endIcon={<OpenInNewRounded sx={{ fontSize: '14px !important' }} />}
                    sx={{
                      color: '#90caf9',
                      borderColor: 'rgba(144, 202, 249, 0.4)',
                      borderWidth: 1,
                      borderStyle: 'solid',
                      borderRadius: 0,
                      py: 0.25,
                      px: 1.25,
                      fontSize: 12,
                      fontFamily: fonts.ui,
                      fontWeight: 600,
                      textTransform: 'none',
                      '&:hover': {
                        bgcolor: 'rgba(144, 202, 249, 0.12)',
                        borderColor: '#90caf9',
                      },
                    }}
                  >
                    Official Seves Spec ↗
                  </Button>
                )}
              </Box>

              <Button
                component={Link}
                href="/products/imperial-line"
                startIcon={<ArrowBackRounded />}
                sx={{ color: '#90caf9', fontFamily: fonts.ui, fontWeight: 600, fontSize: 14 }}
              >
                Back to All Imperial Line Products
              </Button>
            </Box>

            <Typography
              variant="h1"
              sx={{
                fontFamily: fonts.heading,
                fontWeight: 700,
                fontSize: fluid(34, 56),
                lineHeight: 1.1,
                textTransform: 'uppercase',
                color: '#fff',
              }}
            >
              {product.name}
            </Typography>

            <Typography sx={{ mt: 1.5, fontFamily: fonts.body, fontSize: fluid(16, 20), color: 'rgba(255,255,255,0.85)', maxWidth: 880, lineHeight: 1.5 }}>
              {product.description}
            </Typography>

            {/* Quick Spec Pills */}
            <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
              <Chip
                icon={<ShieldOutlined sx={{ color: '#fff !important', fontSize: 16 }} />}
                label={`Depth: ${product.thickness} (${product.actualThickness} actual)`}
                sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
              />
              <Chip
                icon={<VisibilityOutlined sx={{ color: '#64B5F6 !important', fontSize: 16 }} />}
                label={`Privacy: ${product.privacyLevel}`}
                sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
              />
              <Chip
                icon={<WbSunnyOutlined sx={{ color: '#ffb74d !important', fontSize: 16 }} />}
                label={`Light Transmission: ~${product.lightTransmission}%`}
                sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
              />
              <Chip
                icon={<VolumeDownOutlined sx={{ color: '#81c784 !important', fontSize: 16 }} />}
                label={`Sound Isolation: ${product.soundRating || 'STC 39'}`}
                sx={{ bgcolor: 'rgba(255,255,255,0.12)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }}
              />
              {product.fireRatings && product.fireRatings.length > 0 && (
                <Chip
                  icon={<LocalFireDepartmentRounded sx={{ color: '#ff7043 !important', fontSize: 16 }} />}
                  label={`UL Fire-Rated: ${product.fireRatings.join(' & ')}`}
                  sx={{ bgcolor: 'rgba(216,67,21,0.25)', border: '1px solid #d84315', color: '#ffab91', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 700 }}
                />
              )}
            </Box>
          </Box>
        </Box>

        {/* Product Showcase: Interactive 3D vs Studio Photo */}
        <Section sx={{ bgcolor: colors.surfaceAlt, py: { xs: 6, md: 8 } }}>
          <Grid container spacing={{ xs: 4, lg: 6 }} sx={{ alignItems: 'flex-start' }}>
            {/* Left: 3D / Photo Viewport */}
            <Grid size={{ xs: 12, lg: 6 }}>
              <Paper sx={{ p: { xs: 2, sm: 3 }, borderRadius: 0, boxShadow: shadows.preview, bgcolor: '#fff' }}>
                {/* View Switcher Tabs */}
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2, borderBottom: '1px solid rgba(0,0,0,0.08)', pb: 1.5 }}>
                  <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                      size="small"
                      variant={viewMode === 'photo' ? 'contained' : 'outlined'}
                      onClick={() => setViewMode('photo')}
                      sx={{
                        borderRadius: 0,
                        fontFamily: fonts.ui,
                        fontWeight: 700,
                        bgcolor: viewMode === 'photo' ? colors.primary : 'transparent',
                        borderColor: colors.primary,
                        color: viewMode === 'photo' ? '#fff' : colors.primary,
                      }}
                    >
                      {isShape ? 'Studio Unit Photo' : 'Studio Photo'}
                    </Button>
                    {!isShape && (
                      <Button
                        size="small"
                        variant={viewMode === '3d' ? 'contained' : 'outlined'}
                        startIcon={<AutoAwesomeRounded />}
                        onClick={() => setViewMode('3d')}
                        sx={{
                          borderRadius: 0,
                          fontFamily: fonts.ui,
                          fontWeight: 700,
                          bgcolor: viewMode === '3d' ? colors.primary : 'transparent',
                          borderColor: colors.primary,
                          color: viewMode === '3d' ? '#fff' : colors.primary,
                        }}
                      >
                        Interactive 3D Wall
                      </Button>
                    )}
                  </Box>

                  <Chip label="Seves Certified" size="small" sx={{ bgcolor: '#e8f5e9', color: '#2e7d32', fontWeight: 700, fontFamily: fonts.ui }} />
                </Box>

                {/* Display Canvas or Image */}
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', bgcolor: '#f4f6f8', overflow: 'hidden' }}>
                  {viewMode === '3d' ? (
                    <>
                      <GlassWall3D
                        ref={wall}
                        style={style}
                        size={size}
                        cols={isShape ? 1 : 2}
                        rows={isShape ? 1 : 2}
                        frame={is3Inch ? 'vinyl' : 'mortar'}
                        mood={mood}
                        autoRotate={autoRotate}
                      />

                      {/* 3D Viewport Controls */}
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
                          backdropFilter: 'blur(8px)',
                          boxShadow: '0 6px 18px rgba(0,0,0,.25)',
                        }}
                      >
                        {([
                          ['front', 'Front View', CropFreeRounded],
                          ['angle', 'Angled View', ViewInArRounded],
                          ['close', 'Close-Up View', ZoomInRounded],
                        ] as const).map(([v, label, Icon]) => (
                          <Tooltip key={v} title={label}>
                            <IconButton aria-label={label} onClick={() => changeCam(v)} sx={{ borderRadius: 0, color: camView === v && !autoRotate ? colors.primaryAlt : '#333' }}>
                              <Icon fontSize="small" />
                            </IconButton>
                          </Tooltip>
                        ))}
                        <Tooltip title={autoRotate ? 'Stop 360°' : 'Rotate 360°'}>
                          <IconButton aria-label="Auto rotate" onClick={() => setAutoRotate((a) => !a)} sx={{ borderRadius: 0, color: autoRotate ? colors.primaryAlt : '#333' }}>
                            <ThreeSixtyRounded fontSize="small" />
                          </IconButton>
                        </Tooltip>
                        <Tooltip title={mood === 'day' ? 'Evening light' : 'Daylight'}>
                          <IconButton aria-label="Toggle lighting" onClick={() => setMood((m) => (m === 'day' ? 'evening' : 'day'))} sx={{ borderRadius: 0, color: '#333' }}>
                            {mood === 'day' ? <NightsStayOutlined fontSize="small" /> : <WbSunnyOutlined fontSize="small" />}
                          </IconButton>
                        </Tooltip>
                      </Box>
                    </>
                  ) : (
                    <Image
                      src={currentFormatImage}
                      alt={`${product.name} ${activeFormat.nominal} glass block studio photo`}
                      fill
                      style={{ objectFit: 'contain', padding: '24px' }}
                      sizes="(max-width: 900px) 100vw, 550px"
                    />
                  )}
                </Box>

                {/* Viewport Thumbnail Selector */}
                <Box sx={{ mt: 1.5, display: 'flex', gap: 1.5, alignItems: 'center' }}>
                  {isShape ? (
                    <>
                      {(['Cortina', 'Nubio'] as const).map((pat) => {
                        const shapeImgs = SHAPE_PATTERN_IMAGES[product.slug];
                        const imgUrl = shapeImgs ? shapeImgs[pat] : product.image;
                        const active = selectedShapePattern === pat;
                        return (
                          <ButtonBase
                            key={pat}
                            onClick={() => setSelectedShapePattern(pat)}
                            sx={{
                              width: 60,
                              height: 60,
                              position: 'relative',
                              border: `2px solid ${active ? colors.primary : 'rgba(0,0,0,0.12)'}`,
                              bgcolor: '#f8f9fa',
                              overflow: 'hidden',
                              borderRadius: 0,
                              transition: 'border-color .2s',
                            }}
                          >
                            <Image
                              src={imgUrl}
                              alt={`${product.name} ${pat} pattern photo`}
                              fill
                              style={{ objectFit: 'contain', padding: 4 }}
                              sizes="60px"
                            />
                          </ButtonBase>
                        );
                      })}
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, ml: 0.5 }}>
                        Texture: <strong>{selectedShapePattern}</strong> · Available in both <strong>Cortina</strong> & <strong>Nubio</strong>
                      </Typography>
                    </>
                  ) : (
                    <>
                      <ButtonBase
                        onClick={() => setViewMode('photo')}
                        sx={{
                          width: 60,
                          height: 60,
                          position: 'relative',
                          border: `2px solid ${viewMode === 'photo' ? colors.primary : 'rgba(0,0,0,0.12)'}`,
                          bgcolor: '#f8f9fa',
                          overflow: 'hidden',
                          borderRadius: 0,
                          transition: 'border-color .2s',
                        }}
                      >
                        <Image
                          src={currentFormatImage}
                          alt={`${product.name} ${activeFormat.nominal} photo thumbnail`}
                          fill
                          style={{ objectFit: 'contain', padding: 4 }}
                          sizes="60px"
                        />
                      </ButtonBase>

                      <ButtonBase
                        onClick={() => setViewMode('3d')}
                        sx={{
                          width: 60,
                          height: 60,
                          position: 'relative',
                          border: `2px solid ${viewMode === '3d' ? colors.primary : 'rgba(0,0,0,0.12)'}`,
                          bgcolor: '#041627',
                          color: '#fff',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                          justifyContent: 'center',
                          p: 0.5,
                          borderRadius: 0,
                          transition: 'border-color .2s',
                        }}
                      >
                        <AutoAwesomeRounded sx={{ fontSize: 18, color: '#64B5F6', mb: 0.25 }} />
                        <Typography sx={{ fontFamily: fonts.ui, fontSize: 10, fontWeight: 700, color: '#fff', lineHeight: 1 }}>
                          3D Wall
                        </Typography>
                      </ButtonBase>

                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, ml: 0.5 }}>
                        Format: <strong>{activeFormat.nominal}</strong> · Switch between <strong>Studio Photo</strong> & <strong>Interactive 3D Wall</strong>
                      </Typography>
                    </>
                  )}
                </Box>

                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.label }}>
                    Showing <strong>{product.name}</strong> in {product.thickness} Thickness ({product.actualThickness} Actual)
                  </Typography>
                  <Button
                    component={Link}
                    href="/products/imperial-line#imperial-visualizer"
                    size="small"
                    endIcon={<AutoAwesomeRounded />}
                    sx={{ fontFamily: fonts.ui, fontWeight: 700, color: colors.primary }}
                  >
                    Open Full Wall Visualizer
                  </Button>
                </Box>
              </Paper>
            </Grid>

            {/* Right: Specifications & In-Stock Purchasing Info */}
            <Grid size={{ xs: 12, lg: 6 }}>
              <Box sx={{ p: { xs: 2.5, md: 3.5 }, bgcolor: '#fff', border: `1.5px solid ${colors.border}` }}>
                {/* Available Sizes selection */}
                <Typography sx={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.heading, textTransform: 'uppercase', mb: 1 }}>
                  Available Nominal Dimensions & Formats
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25, mb: 2.5 }}>
                  {product.sizes.map((s, idx) => {
                    const active = idx === selectedSizeIndex;
                    const formatData = getFormatSpecs(s);
                    return (
                      <ButtonBase
                        key={s}
                        onClick={() => setSelectedSizeIndex(idx)}
                        sx={{
                          px: 2,
                          py: 1,
                          bgcolor: active ? colors.primary : colors.surfaceAlt,
                          color: active ? '#fff' : colors.heading,
                          border: `1.5px solid ${active ? colors.primary : 'rgba(0,0,0,0.12)'}`,
                          fontFamily: fonts.ui,
                          fontWeight: 700,
                          fontSize: 15,
                          transition: 'all .2s',
                          display: 'flex',
                          flexDirection: 'column',
                          alignItems: 'center',
                        }}
                      >
                        <span>{s}</span>
                        <span style={{ fontSize: 11, opacity: active ? 0.95 : 0.7, fontWeight: 600 }}>
                          Format {formatData.formatCode}
                        </span>
                        {product.actualSizes[idx] && (
                          <span style={{ fontSize: 10, opacity: active ? 0.85 : 0.55, fontWeight: 400 }}>
                            {product.actualSizes[idx]}
                          </span>
                        )}
                      </ButtonBase>
                    );
                  })}
                </Box>

                {/* Shape Surface Pattern Selector */}
                {isShape && (
                  <Box sx={{ mb: 2.5 }}>
                    <Typography sx={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.heading, textTransform: 'uppercase', mb: 1 }}>
                      Surface Pattern Option (Available in Both Nubio & Cortina)
                    </Typography>
                    <Box sx={{ display: 'flex', gap: 1.25 }}>
                      {(['Cortina', 'Nubio'] as const).map((pat) => {
                        const active = selectedShapePattern === pat;
                        return (
                          <ButtonBase
                            key={pat}
                            onClick={() => setSelectedShapePattern(pat)}
                            sx={{
                              px: 2.5,
                              py: 1,
                              bgcolor: active ? colors.primary : colors.surfaceAlt,
                              color: active ? '#fff' : colors.heading,
                              border: `1.5px solid ${active ? colors.primary : 'rgba(0,0,0,0.12)'}`,
                              fontFamily: fonts.ui,
                              fontWeight: 700,
                              fontSize: 14,
                              transition: 'all .2s',
                              borderRadius: 0,
                            }}
                          >
                            {pat} Texture
                          </ButtonBase>
                        );
                      })}
                    </Box>
                  </Box>
                )}

                {/* Selected Dimension Specs Box */}
                <Box
                  sx={{
                    p: 2,
                    mb: 3,
                    bgcolor: colors.surfaceAlt,
                    border: '1px solid rgba(0,74,173,.15)',
                    borderLeft: `4px solid ${colors.primary}`,
                  }}
                >
                  <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1.5, flexWrap: 'wrap', gap: 1 }}>
                    <Typography sx={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 700, color: colors.heading }}>
                      Format & Dimensional Specifications
                    </Typography>
                    <Chip
                      label={`Seves Format ${activeFormat.formatCode}`}
                      size="small"
                      sx={{ bgcolor: colors.primary, color: '#fff', fontWeight: 800, fontFamily: fonts.ui }}
                    />
                  </Box>

                  <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr 1fr', sm: '1fr 1fr 1fr 1fr' }, gap: 1.5 }}>
                    <Box>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Nominal Size
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.heading }}>
                        {activeFormat.nominal}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Actual (Inches)
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.primary }}>
                        {activeFormat.actual}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Metric Dimensions
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.heading }}>
                        {activeFormat.metric}
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Unit Weight
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.heading }}>
                        ~{activeFormat.weightLbs} lbs ({activeFormat.weightKg} kg)
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Packaging / Carton
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.heading }}>
                        {activeFormat.cartonQty} pcs / box
                      </Typography>
                    </Box>
                    <Box>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Wall Coverage
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.heading }}>
                        {activeFormat.coveragePerSqFt} pcs / sq ft
                      </Typography>
                    </Box>
                    <Box sx={{ gridColumn: { xs: 'span 2', sm: 'span 2' } }}>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 11, color: colors.label, textTransform: 'uppercase' }}>
                        Recommended Joint Width
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.heading }}>
                        ¼" (6 mm) Silicone ProVantage · ¼" – ⅜" (Mortar)
                      </Typography>
                    </Box>
                  </Box>
                </Box>

                {/* Energy Savings Option Alert */}
                {product.energySavingsAvailable && (
                  <Box sx={{ p: 2, mb: 3, bgcolor: '#e8f5e9', border: '1px solid #c8e6c9', borderLeft: '4px solid #2e7d32' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <Chip label="ENERGY SAVINGS (ES) AVAILABLE" size="small" sx={{ bgcolor: '#2e7d32', color: '#fff', fontWeight: 800, fontSize: 10, borderRadius: 0 }} />
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, fontWeight: 700, color: '#1b5e20' }}>
                        Available in 8" × 8" × 3" Format
                      </Typography>
                    </Box>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, color: '#2e7d32', lineHeight: 1.4 }}>
                      Features patented low-emissivity interior glass coating and argon gas thermal barrier, reducing overall heat transmission (U-value down to 0.19 W/m²K) for energy-conscious buildings.
                    </Typography>
                  </Box>
                )}

                {/* Fire-Rated ThickSet Alert */}
                {(product.fireRatedAvailable || (product.fireRatings && product.fireRatings.length > 0)) && (
                  <Box sx={{ p: 2, mb: 3, bgcolor: '#fbe9e7', border: '1px solid #ffccbc', borderLeft: '4px solid #d84315' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 0.5 }}>
                      <LocalFireDepartmentRounded sx={{ color: '#d84315', fontSize: 18 }} />
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 700, color: '#bf360c' }}>
                        UL Listed 60 & 90 Minute Fire-Rated Options
                      </Typography>
                    </Box>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, color: '#d84315', lineHeight: 1.4 }}>
                      Available in Seves ThickSet heavy glass configurations tested under UL 9 and NFPA 257 standards for commercial fire separation corridors and property boundary setbacks.
                    </Typography>
                  </Box>
                )}

                {/* Key Features Bullet Points */}
                <Typography sx={{ fontFamily: fonts.heading, fontSize: 18, fontWeight: 700, color: colors.heading, textTransform: 'uppercase', mb: 1 }}>
                  Key Engineering Features
                </Typography>
                <Box component="ul" sx={{ pl: 2, mb: 3, display: 'grid', gap: 1 }}>
                  {product.features.map((feat, i) => (
                    <Box component="li" key={i} sx={{ fontFamily: fonts.ui, fontSize: 14, color: colors.body, lineHeight: 1.5 }}>
                      {feat}
                    </Box>
                  ))}
                </Box>

                {/* Stock & Distribution Warehouse Notice */}
                <Box sx={{ p: 2, bgcolor: '#e8f5e9', borderLeft: '4px solid #2e7d32', mb: 3 }}>
                  <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, color: '#1b5e20', mb: 0.5 }}>
                    <CheckCircleRounded sx={{ fontSize: 18 }} />
                    <Typography sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 14 }}>
                      Master Stocking Inventory in Red Oak, TX
                    </Typography>
                  </Box>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: '#2e7d32' }}>
                    Available for immediate warehouse pickup or commercial daily job-site delivery throughout Dallas, Fort Worth, and coast-to-coast freight.
                  </Typography>
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
                  <Button
                    variant="contained"
                    href="#order-form"
                    sx={{
                      flex: 1,
                      minWidth: 200,
                      bgcolor: colors.primary,
                      fontFamily: fonts.ui,
                      fontWeight: 700,
                      fontSize: 16,
                      py: 1.5,
                      '&:hover': { bgcolor: colors.primaryDark },
                    }}
                  >
                    Request Quote for {product.name}
                  </Button>
                  <Button
                    variant="outlined"
                    href={company.phoneHref}
                    startIcon={<PhoneInTalkRounded />}
                    sx={{
                      px: 3,
                      fontFamily: fonts.ui,
                      fontWeight: 700,
                      borderColor: colors.primary,
                      color: colors.primary,
                      '&:hover': { bgcolor: 'rgba(0,74,173,.05)' },
                    }}
                  >
                    Call {company.phone}
                  </Button>
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Section>

        {/* Interactive Material Quantity Calculator */}
        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 8 } }}>
          <Box sx={{ maxWidth: 960, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(0,74,173,.08)', px: 1.5, py: 0.5, mb: 1 }}>
                <CalculateOutlined sx={{ color: colors.primary, fontSize: 18 }} />
                <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: colors.primary }}>
                  Instant Material Estimator
                </Typography>
              </Box>
              <SectionTitle>Calculate Materials for {product.name}</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>
                Enter your wall opening dimensions to calculate the exact block quantities, joint materials, and structural hardware needed.
              </SubCopy>
            </Box>

            <Paper sx={{ p: { xs: 3, md: 4 }, borderRadius: 0, border: `1.5px solid ${colors.border}`, boxShadow: shadows.card }}>
              <Grid container spacing={3} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 600, color: colors.label, textTransform: 'uppercase', mb: 0.5 }}>
                    Opening Width (Inches)
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: colors.surfaceAlt, border: '1px solid #ccc', px: 2, height: 52 }}>
                    <InputBase
                      value={calcW}
                      onChange={(e) => setCalcW(e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
                      sx={{ flex: 1, fontFamily: fonts.ui, fontWeight: 700, fontSize: 18 }}
                    />
                    <Typography sx={{ fontFamily: fonts.ui, color: colors.label, fontSize: 14 }}>inches</Typography>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 600, color: colors.label, textTransform: 'uppercase', mb: 0.5 }}>
                    Opening Height (Inches)
                  </Typography>
                  <Box sx={{ display: 'flex', alignItems: 'center', bgcolor: colors.surfaceAlt, border: '1px solid #ccc', px: 2, height: 52 }}>
                    <InputBase
                      value={calcH}
                      onChange={(e) => setCalcH(e.target.value.replace(/[^\d]/g, '').slice(0, 3))}
                      sx={{ flex: 1, fontFamily: fonts.ui, fontWeight: 700, fontSize: 18 }}
                    />
                    <Typography sx={{ fontFamily: fonts.ui, color: colors.label, fontSize: 14 }}>inches</Typography>
                  </Box>
                </Grid>
              </Grid>

              {/* Calculator Output Grid */}
              <Box sx={{ mt: 4, pt: 3, borderTop: '1px solid rgba(0,0,0,0.1)', display: 'grid', gridTemplateColumns: { xs: 'repeat(2, 1fr)', md: 'repeat(4, 1fr)' }, gap: 2 }}>
                <Box sx={{ p: 2, bgcolor: colors.surfaceAlt, textAlign: 'center' }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, textTransform: 'uppercase' }}>Blocks Needed</Typography>
                  <Typography sx={{ fontFamily: fonts.heading, fontSize: 32, fontWeight: 700, color: colors.primary, mt: 0.5 }}>
                    {totalBlocks}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label }}>{cols} cols × {rows} rows</Typography>
                </Box>
                <Box sx={{ p: 2, bgcolor: colors.surfaceAlt, textAlign: 'center' }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, textTransform: 'uppercase' }}>Silicone Tubes</Typography>
                  <Typography sx={{ fontFamily: fonts.heading, fontSize: 32, fontWeight: 700, color: colors.heading, mt: 0.5 }}>
                    {siliconeTubes}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label }}>ProVantage Sealant</Typography>
                </Box>
                <Box sx={{ p: 2, bgcolor: colors.surfaceAlt, textAlign: 'center' }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, textTransform: 'uppercase' }}>Mortar Bags</Typography>
                  <Typography sx={{ fontFamily: fonts.heading, fontSize: 32, fontWeight: 700, color: colors.heading, mt: 0.5 }}>
                    {mortarBags}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label }}>Glass Block Mortar</Typography>
                </Box>
                <Box sx={{ p: 2, bgcolor: colors.surfaceAlt, textAlign: 'center' }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, textTransform: 'uppercase' }}>Estimated Weight</Typography>
                  <Typography sx={{ fontFamily: fonts.heading, fontSize: 32, fontWeight: 700, color: colors.heading, mt: 0.5 }}>
                    ~{estimatedWeightLbs}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label }}>lbs total glass weight</Typography>
                </Box>
              </Box>
            </Paper>
          </Box>
        </Section>

        {/* Detailed Engineering Specifications Table */}
        <Section sx={{ bgcolor: colors.surfaceAlt, py: { xs: 6, md: 8 } }}>
          <Box sx={{ maxWidth: 960, mx: 'auto' }}>
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: 1, bgcolor: 'rgba(0,74,173,.08)', px: 1.5, py: 0.5, mb: 1 }}>
                <ArchitectureOutlined sx={{ color: colors.primary, fontSize: 18 }} />
                <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, textTransform: 'uppercase', color: colors.primary }}>
                  Technical Data Sheet
                </Typography>
              </Box>
              <SectionTitle>Architectural Specifications</SectionTitle>
            </Box>

            <Paper sx={{ borderRadius: 0, boxShadow: shadows.card }}>
              <TableContainer>
                <Table>
                  <TableBody>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, width: '35%' }}>Product Name</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.name}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Series</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.series}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Nominal Thickness</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.thickness}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Actual Thickness</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.actualThickness}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Available Nominal Sizes</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.sizes.join(', ')}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Visible Light Transmission (VLT)</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>~{product.lightTransmission}%</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Privacy Level</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.privacyLevel}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Sound Transmission Class (STC)</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.soundRating || 'STC 39'}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Thermal U-Value</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.uValue || '0.48 BTU/(hr·ft²·°F)'}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Solar Heat Gain Coefficient (SHGC)</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>{product.solarHeatGain || '0.68'}</TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Fire Resistance Ratings</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>
                        {product.fireRatings && product.fireRatings.length > 0 ? product.fireRatings.join(' / ') : 'Standard non-fire rated'}
                      </TableCell>
                    </TableRow>
                    <TableRow hover>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Installation Compatibility</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui }}>ProVantage Silicone System & Traditional Mortar Assembly</TableCell>
                    </TableRow>
                  </TableBody>
                </Table>
              </TableContainer>
            </Paper>

            {/* Complete Sizing & Formats Reference Table */}
            <Box sx={{ mt: 5 }}>
              <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 22, fontWeight: 700, color: colors.heading, mb: 2, textAlign: 'center' }}>
                Complete Seves Formats & Sizing Reference
              </Typography>
              <Paper sx={{ borderRadius: 0, boxShadow: shadows.card }}>
                <TableContainer>
                  <Table>
                    <TableHead sx={{ bgcolor: colors.surfaceAlt }}>
                      <TableRow>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Format Code</TableCell>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Nominal Size</TableCell>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Actual Size (Inches)</TableCell>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Metric Dimensions</TableCell>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Unit Weight</TableCell>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Carton Qty</TableCell>
                        <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>Wall Coverage</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {product.sizes.map((sz) => {
                        const fmt = getFormatSpecs(sz);
                        return (
                          <TableRow key={sz} hover>
                            <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, color: colors.primary }}>
                              Format {fmt.formatCode}
                            </TableCell>
                            <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 600 }}>{fmt.nominal}</TableCell>
                            <TableCell sx={{ fontFamily: fonts.ui, color: colors.primary }}>{fmt.actual}</TableCell>
                            <TableCell sx={{ fontFamily: fonts.ui }}>{fmt.metric}</TableCell>
                            <TableCell sx={{ fontFamily: fonts.ui }}>~{fmt.weightLbs} lbs ({fmt.weightKg} kg)</TableCell>
                            <TableCell sx={{ fontFamily: fonts.ui }}>{fmt.cartonQty} pcs</TableCell>
                            <TableCell sx={{ fontFamily: fonts.ui }}>{fmt.coveragePerSqFt} / sq ft</TableCell>
                          </TableRow>
                        );
                      })}
                    </TableBody>
                  </Table>
                </TableContainer>
              </Paper>
            </Box>
          </Box>
        </Section>

        {/* Recommended Applications */}
        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 8 } }}>
          <Box sx={{ maxWidth: 960, mx: 'auto' }}>
            <SectionTitle sx={{ textAlign: 'center', mb: 3 }}>
              Recommended Applications for {product.name}
            </SectionTitle>
            <Grid container spacing={2}>
              {product.bestUses.map((use, i) => (
                <Grid key={i} size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ p: 2, bgcolor: colors.surfaceAlt, borderLeft: `3px solid ${colors.primary}`, display: 'flex', alignItems: 'center', gap: 1.5 }}>
                    <CheckCircleRounded sx={{ color: colors.primary, fontSize: 20 }} />
                    <Typography sx={{ fontFamily: fonts.ui, fontWeight: 600, fontSize: 15, color: colors.heading }}>
                      {use}
                    </Typography>
                  </Box>
                </Grid>
              ))}
            </Grid>
          </Box>
        </Section>

        {/* Related Imperial Products */}
        {relatedList.length > 0 && (
          <Section sx={{ bgcolor: colors.surfaceAlt, py: { xs: 6, md: 8 } }}>
            <Box sx={{ maxWidth: 960, mx: 'auto' }}>
              <SectionTitle sx={{ textAlign: 'center', mb: 4 }}>
                Explore Other {product.series} Patterns
              </SectionTitle>
              <Grid container spacing={3}>
                {relatedList.map((rel) => (
                  <Grid key={rel.slug} size={{ xs: 12, sm: 4 }}>
                    <Box
                      component={Link}
                      href={`/products/imperial-line/${rel.slug}`}
                      sx={{
                        display: 'block',
                        p: 2.5,
                        bgcolor: '#fff',
                        border: `1.5px solid ${colors.border}`,
                        textDecoration: 'none',
                        transition: 'transform .3s, box-shadow .3s',
                        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 16px 32px -12px rgba(0,0,0,.15)' },
                      }}
                    >
                      <Box sx={{ position: 'relative', width: '100%', aspectRatio: '1 / 1', bgcolor: '#f8f9fa', mb: 1.5 }}>
                        <Image src={rel.image} alt={rel.name} fill style={{ objectFit: 'contain', padding: '12px' }} sizes="300px" />
                      </Box>
                      <Typography sx={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, color: colors.heading }}>
                        {rel.name}
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.body, mt: 0.5, lineHeight: 1.4 }}>
                        {rel.description.slice(0, 85)}...
                      </Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 700, color: colors.primary, mt: 1.5, display: 'inline-flex', alignItems: 'center', gap: 0.5 }}>
                        View Details →
                      </Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Box>
          </Section>
        )}

        {/* Product Quote Inquiry Form */}
        <Section id="order-form" sx={{ bgcolor: '#fff', py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Inquire About {product.name}</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>
                Master stocking warehouse in Red Oak, TX. Get wholesale contractor pricing, take-off assistance, and freight quotes.
              </SubCopy>
            </Box>

            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source={`single-product-${product.slug}`}
                submitLabel={`Request Quote for ${product.name}`}
                fullWidthSubmit
                initial={{
                  message: `I'd like pricing and availability for ${product.name} (${product.thickness} thickness). Estimated wall size: ${calcW}" W × ${calcH}" H (~${totalBlocks} blocks).`,
                }}
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Notes (Opening Sizes, Quantities, Delivery Location)', rows: 4 },
                ]}
              />
            </Paper>
          </Container>
        </Section>
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
    </>
  );
}
