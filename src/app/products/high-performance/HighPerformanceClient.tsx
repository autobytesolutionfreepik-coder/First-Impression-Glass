'use client';
import { Fragment, useState } from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableContainer from '@mui/material/TableContainer';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';
import LocalFireDepartmentRounded from '@mui/icons-material/LocalFireDepartmentRounded';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import VerifiedUserOutlined from '@mui/icons-material/VerifiedUserOutlined';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  highPerformanceOverview,
  thicksetOverview,
  thicksetProducts,
  vistabrikOverview,
  vistabrikProducts,
  solidGlassBrickOverview,
  solidGlassBrickProducts,
  highPerformancePhysicalDataGroups,
  fireRatingCodeInfo,
  type HighPerformanceProduct,
} from '@/data/highPerformance';
import { physicalDataFootnotes } from '@/data/imperialLine';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

type FilterTab = 'all' | 'thickset' | 'vistabrik' | 'vetropieno';

export default function HighPerformanceClient() {
  const [tab, setTab] = useState<FilterTab>('all');

  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        {/* Hero */}
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 }, position: 'relative', overflow: 'hidden' }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter, position: 'relative', zIndex: 1 }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#high-performance" style={{ color: '#90caf9', textDecoration: 'none' }}>High Performance Line</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>THICKSET®, VISTABRIK® & VETROPIENO™</Typography>
            </Box>

            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · HIGH PERFORMANCE & SOLID GLASS BRICK
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {highPerformanceOverview.title}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {highPerformanceOverview.description}
            </Typography>

            <Box sx={{ mt: 3.5, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Chip icon={<LocalFireDepartmentRounded sx={{ color: '#ffb74d !important', fontSize: 16 }} />} label="45, 60 & 90 Min Fire-Rated" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }} />
              <Chip icon={<ShieldOutlined sx={{ color: '#64B5F6 !important', fontSize: 16 }} />} label="Hurricane & Ballistic Impact Rated" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }} />
              <Chip icon={<VerifiedUserOutlined sx={{ color: '#81c784 !important', fontSize: 16 }} />} label="UL-9 | NFPA 257 | NAMI | Miami/Dade" sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }} />
            </Box>

            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#hp-data" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0, '&:hover': { bgcolor: '#003882' } }}>
                View Physical & Design Data
              </Button>
              <Button variant="outlined" href="#hp-quote" sx={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Request Quote
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Catalogue Tabs */}
        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Box role="tablist" sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1, mb: 6 }}>
            {([
              ['all', 'All High Performance & Solid Brick'],
              ['thickset', `THICKSET® 60 & 90 (${thicksetProducts.length})`],
              ['vistabrik', `VISTABRIK® Solid Block (${vistabrikProducts.length})`],
              ['vetropieno', `Solid Glass Brick · VETROPIENO™ (${solidGlassBrickProducts.length})`],
            ] as const).map(([k, label]) => {
              const active = tab === k;
              return (
                <ButtonBase
                  key={k}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(k)}
                  sx={{
                    px: 2.5,
                    py: 1.25,
                    bgcolor: active ? colors.primary : colors.surfaceAlt,
                    color: active ? '#fff' : colors.heading,
                    fontFamily: fonts.ui,
                    fontWeight: 700,
                    fontSize: 14,
                    border: `1.5px solid ${active ? colors.primary : 'rgba(0,0,0,.08)'}`,
                  }}
                >
                  {label}
                </ButtonBase>
              );
            })}
          </Box>

          {/* THICKSET® Products */}
          {(tab === 'all' || tab === 'thickset') && (
            <Box id="thickset" sx={{ mb: 8 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between', mb: 2, borderBottom: `2px solid ${colors.primary}`, pb: 1.5 }}>
                <Box>
                  <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, textTransform: 'uppercase' }}>
                    {thicksetOverview.title}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 700, color: colors.primary }}>
                    {thicksetOverview.standards}
                  </Typography>
                </Box>
                <Chip label="60 & 90 Min Fire + Hurricane" sx={{ bgcolor: '#fbe9e7', color: '#d84315', fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }} />
              </Box>
              <Box sx={{ bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, p: { xs: 2, md: 3 }, mb: 3.5, display: 'grid', gap: 1 }}>
                <Typography sx={{ fontFamily: fonts.body, fontSize: 14.5, color: colors.body, lineHeight: 1.55 }}>
                  {thicksetOverview.description}
                </Typography>
                <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 600, color: colors.heading }}>
                  {thicksetOverview.hurricaneNote}
                </Typography>
                <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, fontWeight: 700, color: colors.primary }}>
                  {thicksetOverview.certifications}
                </Typography>
              </Box>
              <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
                {thicksetProducts.map((p) => (
                  <Grid key={p.id} size={{ xs: 12, sm: 6, lg: 4 }}>
                    <HPProductCard product={p} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* VISTABRIK® Solid Glass Block */}
          {(tab === 'all' || tab === 'vistabrik') && (
            <Box id="vistabrik" sx={{ mb: 8 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between', mb: 2, borderBottom: `2px solid ${colors.primary}`, pb: 1.5 }}>
                <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, textTransform: 'uppercase' }}>
                  {vistabrikOverview.title}
                </Typography>
                <Chip label="3&quot; Solid Ballistic & Security" sx={{ bgcolor: 'rgba(0,74,173,.08)', color: colors.primary, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }} />
              </Box>
              <Box sx={{ bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, p: { xs: 2, md: 3 }, mb: 3.5 }}>
                <Typography sx={{ fontFamily: fonts.body, fontSize: 14.5, color: colors.body, lineHeight: 1.55 }}>
                  {vistabrikOverview.description}
                </Typography>
              </Box>
              <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
                {vistabrikProducts.map((p) => (
                  <Grid key={p.id} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <HPProductCard product={p} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {/* Solid Glass Brick (VETROPIENO™) */}
          {(tab === 'all' || tab === 'vetropieno') && (
            <Box id="solid-glass-brick" sx={{ mb: 4 }}>
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 2, alignItems: 'center', justifyContent: 'space-between', mb: 2, borderBottom: `2px solid ${colors.primary}`, pb: 1.5 }}>
                <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, textTransform: 'uppercase' }}>
                  {solidGlassBrickOverview.title}
                </Typography>
                <Chip label="100% Solid Glass Brick · 90 Min Fire" sx={{ bgcolor: 'rgba(0,74,173,.08)', color: colors.primary, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }} />
              </Box>
              <Box sx={{ bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, p: { xs: 2, md: 3 }, mb: 3.5 }}>
                <Typography sx={{ fontFamily: fonts.body, fontSize: 14.5, color: colors.body, lineHeight: 1.55 }}>
                  {solidGlassBrickOverview.description}
                </Typography>
              </Box>
              <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
                {solidGlassBrickProducts.map((p) => (
                  <Grid key={p.id} size={{ xs: 12, sm: 6 }}>
                    <HPProductCard product={p} />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}
        </Section>

        {/* Physical & Design Data Master Table */}
        <Section id="hp-data" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 9.5 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 960, mx: 'auto', mb: 5 }}>
            <SectionTitle>High Performance Products Physical & Design Data</SectionTitle>
            <SubCopy sx={{ mt: 0.5 }}>
              Complete engineering data for THICKSET® 60/90, Vistabrik® Solid Glass Block, Vetropieno™, and Vetropieno Americano™.
            </SubCopy>
          </Box>

          <Paper sx={{ p: { xs: 2, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
            <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
              <Table size="small" sx={{ minWidth: 980 }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#143066' }}>
                    {[
                      'Glass Block',
                      'Actual Block Size¹',
                      'Weight (lb)',
                      'Installed Weight (lb/ft²)',
                      'Pieces / sq. ft.',
                      'U-Value² (BTU/hr·ft²·°F)',
                      'R-Value² (hr·ft²·°F/BTU)',
                      'Visible Light Trans.³ (%)',
                      'Shading Coeff.⁴',
                      'Sound S.T.C. (dB)',
                      'Solar Heat Gain⁵ (%)',
                      'Fire Rating (min)',
                    ].map((col, idx) => (
                      <TableCell
                        key={col}
                        align={idx <= 1 ? 'left' : 'center'}
                        sx={{
                          fontFamily: fonts.ui,
                          fontWeight: 700,
                          fontSize: 11.5,
                          color: idx === 0 ? '#ffd54f' : '#fff',
                          lineHeight: 1.25,
                          py: 1.25,
                          px: 1,
                        }}
                      >
                        {col}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {highPerformancePhysicalDataGroups.map((group) => (
                    <Fragment key={group.groupTitle}>
                      <TableRow sx={{ bgcolor: '#0a1f44' }}>
                        <TableCell colSpan={12} sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, color: '#ffd54f', py: 1, textAlign: 'center' }}>
                          {group.groupTitle}
                        </TableCell>
                      </TableRow>
                      {group.rows.map((r, i) => (
                        <TableRow key={`${group.groupTitle}-${r.block}`} hover sx={{ bgcolor: i % 2 === 1 ? '#f5f6f8' : '#fff' }}>
                          <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12.5, color: colors.heading, whiteSpace: 'nowrap' }}>{r.block}</TableCell>
                          <TableCell sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.body, whiteSpace: 'nowrap' }}>{r.actualSize}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.weightLb}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.installedWeight}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.piecesPerSqFt}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.uValue}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.rValue}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, color: colors.primary }}>{r.vlt}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.shadingCoeff}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.stc}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.shgc}</TableCell>
                          <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700 }}>{r.fireRating}</TableCell>
                        </TableRow>
                      ))}
                    </Fragment>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Box sx={{ mt: 2, pt: 1.5, borderTop: '1px solid rgba(0,0,0,.08)', display: 'grid', gap: 0.4 }}>
              {physicalDataFootnotes.slice(0, 5).map((fn) => (
                <Typography key={fn} sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label, lineHeight: 1.4 }}>{fn}</Typography>
              ))}
            </Box>
          </Paper>
        </Section>

        {/* Fire Ratings & Code Information */}
        <Section id="fire-ratings" sx={{ bgcolor: '#fff', py: { xs: 7, md: 9.5 } }}>
          <Box sx={{ textAlign: 'center', maxWidth: 960, mx: 'auto', mb: 5 }}>
            <SectionTitle>{fireRatingCodeInfo.title}</SectionTitle>
            <Typography sx={{ fontFamily: fonts.heading, fontSize: fluid(18, 24), color: colors.primary, mt: 0.5, fontWeight: 600 }}>
              {fireRatingCodeInfo.subtitle}
            </Typography>
            <SubCopy sx={{ mt: 1 }}>{fireRatingCodeInfo.intro}</SubCopy>
          </Box>

          <Paper sx={{ p: { xs: 2, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card, mb: 6 }}>
            <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
              <Table size="small" sx={{ minWidth: 920 }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#143066' }}>
                    <TableCell colSpan={6} align="center" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 16, color: '#ffd54f', borderRight: '2px solid rgba(255,255,255,0.25)' }}>
                      Masonry Wall Construction
                    </TableCell>
                    <TableCell colSpan={5} align="center" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 16, color: '#ffd54f' }}>
                      Non-Masonry Wall Construction
                    </TableCell>
                  </TableRow>
                  <TableRow sx={{ bgcolor: '#f5c518' }}>
                    <TableCell colSpan={3} align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12, color: '#143066' }}>
                      Panel Limitations
                    </TableCell>
                    <TableCell colSpan={3} align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12, color: '#143066', borderRight: '2px solid #143066' }}>
                      Fire Rating
                    </TableCell>
                    <TableCell colSpan={3} align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12, color: '#143066' }}>
                      Panel Limitations
                    </TableCell>
                    <TableCell colSpan={2} align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12, color: '#143066' }}>
                      Fire Rating
                    </TableCell>
                  </TableRow>
                  <TableRow sx={{ bgcolor: '#143066' }}>
                    {['Product', 'Max. Area / Panel', 'Max Ht. or Width', '45 Min.', '60 Min.', '90 Min.', 'Product', 'Max. Area / Panel', 'Max Ht. or Width', '45 Min.', '60 Min.'].map((h, i) => (
                      <TableCell
                        key={`${h}-${i}`}
                        align={i === 0 || i === 6 ? 'left' : 'center'}
                        sx={{
                          fontFamily: fonts.ui,
                          fontWeight: 700,
                          fontSize: 12,
                          color: '#fff',
                          borderRight: i === 5 ? '2px solid rgba(255,255,255,0.3)' : undefined,
                          whiteSpace: 'nowrap',
                        }}
                      >
                        {h}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {fireRatingCodeInfo.rows.map((r, i) => (
                    <TableRow key={r.product} hover sx={{ bgcolor: i % 2 === 1 ? '#f5f6f8' : '#fff' }}>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12.5, color: colors.heading, whiteSpace: 'nowrap' }}>{r.product}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.masonryMaxArea}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.masonryMaxDim}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>{r.masonry45 ? '✦' : ''}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>{r.masonry60 ? '✦' : ''}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700, borderRight: '2px solid rgba(0,0,0,0.12)' }}>{r.masonry90 === 'yes*' ? '✦*' : ''}</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12.5, color: colors.heading, whiteSpace: 'nowrap' }}>{r.product}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.nonMasonryMaxArea}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontSize: 12 }}>{r.nonMasonryMaxDim}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>{r.nonMasonry45 ? '✦' : ''}</TableCell>
                      <TableCell align="center" sx={{ fontFamily: fonts.ui, fontWeight: 700 }}>{r.nonMasonry60 ? '✦' : ''}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
            <Typography sx={{ mt: 1.5, fontFamily: fonts.ui, fontSize: 12, color: colors.label, fontWeight: 600 }}>
              {fireRatingCodeInfo.footnote}
            </Typography>
          </Paper>

          {/* Glass Block Fire Rating Facts + Test Photography */}
          <Grid container spacing={4} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, mb: 2 }}>
                {fireRatingCodeInfo.factsTitle}
              </Typography>
              <Box sx={{ display: 'grid', gap: 1.5, mb: 2.5 }}>
                {fireRatingCodeInfo.facts.map((fact) => (
                  <Typography key={fact} sx={{ fontFamily: fonts.body, fontSize: 15, color: colors.body, lineHeight: 1.6 }}>
                    {fact}
                  </Typography>
                ))}
              </Box>
              <Box sx={{ bgcolor: 'rgba(0,74,173,0.06)', borderLeft: `4px solid ${colors.primary}`, p: 2 }}>
                <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 17, color: colors.primary }}>
                  {fireRatingCodeInfo.wallAssemblyStandard}
                </Typography>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Grid container spacing={2}>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', border: `1px solid ${colors.border}`, overflow: 'hidden' }}>
                    <Image src="/images/high-performance/fire-rated-flames.jpg" alt="Fire-rated glass block resisting active flames" fill style={{ objectFit: 'cover' }} sizes="420px" />
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, sm: 6 }}>
                  <Box sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', border: `1px solid ${colors.border}`, overflow: 'hidden' }}>
                    <Image src="/images/high-performance/fire-rating-test-wall.jpg" alt="UL-9 / NFPA 257 fire endurance furnace test wall" fill style={{ objectFit: 'cover' }} sizes="420px" />
                  </Box>
                </Grid>
              </Grid>
            </Grid>
          </Grid>
        </Section>

        {/* Quote Form */}
        <Section id="hp-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request High Performance & Solid Brick Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>
                Contact First Impression Glass in Red Oak, TX for THICKSET® 60/90, VISTABRIK®, and VETROPIENO™ Solid Glass Brick quotes.
              </SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="high-performance-page"
                submitLabel="Send High Performance Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Product, Fire Rating, Dimensions)', rows: 4 },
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

function HPProductCard({ product }: { product: HighPerformanceProduct }) {
  return (
    <Box
      sx={{
        bgcolor: '#fff',
        border: `1.5px solid ${colors.border}`,
        p: { xs: 2.5, md: 3 },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform .35s, box-shadow .35s',
        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 20px 40px -16px rgba(4,22,39,.2)' },
      }}
    >
      <Box>
        <Box sx={{ position: 'relative', width: '100%', aspectRatio: '4 / 3', bgcolor: '#f8f9fa', overflow: 'hidden', mb: 2, border: '1px solid rgba(0,0,0,0.06)' }}>
          <Image src={product.image} alt={product.name} fill style={{ objectFit: 'contain', padding: '12px' }} sizes="(max-width: 600px) 100vw, 400px" />
          <Chip
            label={product.fireRating}
            size="small"
            sx={{ position: 'absolute', top: 8, right: 8, bgcolor: '#d84315', color: '#fff', fontWeight: 700, fontSize: 10.5, borderRadius: 0 }}
          />
        </Box>
        <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 21, fontWeight: 600, color: colors.heading, mb: 1 }}>
          {product.name}
        </Typography>
        <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body, lineHeight: 1.5, mb: 1.5 }}>
          {product.description}
        </Typography>
        {product.note && (
          <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 600, color: colors.primary, mb: 1.5 }}>
            {product.note}
          </Typography>
        )}
      </Box>
      <Box sx={{ pt: 1.5, borderTop: '1px solid rgba(0,0,0,.08)' }}>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: product.colors ? 1 : 0 }}>
          {product.sizes.map((s) => (
            <Chip key={s} label={s} size="small" variant="outlined" sx={{ borderRadius: 0, fontSize: 11.5, fontFamily: fonts.ui, fontWeight: 600 }} />
          ))}
        </Box>
        {product.colors && (
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mt: 1 }}>
            {product.colors.map((c) => (
              <Chip key={c} label={c} size="small" sx={{ borderRadius: 0, fontSize: 11, fontFamily: fonts.ui, bgcolor: colors.surfaceAlt, fontWeight: 600 }} />
            ))}
          </Box>
        )}
      </Box>
    </Box>
  );
}
