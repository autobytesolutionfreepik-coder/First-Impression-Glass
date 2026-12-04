'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
import Link from 'next/link';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import ProductBlockCard from '@/components/ui/ProductBlockCard';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  myMiniGlassOverview,
  myMiniGlassTypes,
  myMiniGlassShapes,
  myMiniGlassPhysicalData,
} from '@/data/specialtyLines';
import { physicalDataFootnotes } from '@/data/imperialLine';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

const prefixMap: Record<string, string> = {
  classic: 'mini-classic',
  'very-natural': 'mini-natural',
  sophisticated: 'mini-soph',
  romantic: 'mini-romantic',
  futuristic: 'mini-futuristic',
  daredevil: 'mini-daredevil',
  vegan: 'mini-vegan',
};

const shapeImageMap: Record<string, string> = {
  'Linear End': '/images/products/mini-shape-linear.jpg',
  'Curved End': '/images/products/mini-shape-curved.jpg',
  '90° Corner - MYMINIGLASS™': '/images/products/mini-shape-corner.jpg',
};

const classicStyleMap: Record<string, string> = {
  Blueberry: 'mini-blueberry',
  Mint: 'mini-mint',
  Licorice: 'mini-licorice',
  Cherry: 'mini-cherry',
  Apricot: 'mini-apricot',
  Vanilla: 'mini-vanilla',
  Arctic: 'mini-arctic',
};

export default function MyMiniGlassClient() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#myminiglass" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>MYMINIGLASS™</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · 6&quot; × 6&quot; × 3&quot; DECORATIVE SERIES
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {myMiniGlassOverview.title}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {myMiniGlassOverview.description}
            </Typography>
            <Typography sx={{ mt: 1.5, fontFamily: fonts.ui, fontSize: 14, color: '#ffd54f', fontWeight: 700 }}>
              {myMiniGlassOverview.diyNote}
            </Typography>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#mini-data" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Physical & Design Data
              </Button>
              <Button variant="outlined" href="#mini-quote" sx={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Request Quote
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        {/* Individual Product Cards by Style Type */}
        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          {myMiniGlassTypes.map((t) => (
            <Box key={t.id} sx={{ mb: 7 }}>
              <Box sx={{ borderBottom: `2px solid ${colors.primary}`, pb: 1.25, mb: 3 }}>
                <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(22, 30), color: colors.heading, textTransform: 'uppercase' }}>
                  {t.name} ({t.size})
                </Typography>
                <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body }}>
                  {t.subtitle} — {t.description} {t.note ? `(${t.note})` : ''}
                </Typography>
              </Box>
              <Grid container spacing={{ xs: 2.5, md: 3 }}>
                {t.colors.map((c) => {
                  const cSlug = c.name.toLowerCase().replace(/%/g, '').replace(/\s+/g, '-');
                  return (
                    <Grid key={`${t.id}-${c.name}`} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                      <ProductBlockCard
                        name={`${t.name.replace(' Type', '')} · ${c.name}`}
                        image={`/images/products/${prefixMap[t.id]}-${cSlug}.jpg`}
                        description={t.description}
                        sizes={[t.size, '5 ¾" × 5 ¾" × 3 ⅛" Actual']}
                        badge={t.note ? 'Interior Only' : '45 Min Fire Rated'}
                        visualizerHref={`/?category=myminiglass&style=${classicStyleMap[c.name] || 'mini-blueberry'}&size=6x6-3#visualizer`}
                      />
                    </Grid>
                  );
                })}
              </Grid>
            </Box>
          ))}

          {/* Special Shapes Individual Cards */}
          <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(22, 28), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
            Special Shapes & Finishing Units (Classic Type)
          </Typography>
          <Grid container spacing={3}>
            {myMiniGlassShapes.map((s) => (
              <Grid key={s.name} size={{ xs: 12, md: 4 }}>
                <ProductBlockCard
                  name={s.name}
                  image={shapeImageMap[s.name] || '/images/products/mini-shape-linear.jpg'}
                  description={s.description}
                  sizes={[s.size]}
                  badge="Classic Shape"
                  visualizerHref="/?category=myminiglass&style=mini-blueberry&size=6x6-3#visualizer"
                />
              </Grid>
            ))}
          </Grid>
        </Section>

        {/* Physical & Design Data */}
        <Section id="mini-data" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 9 } }}>
          <Paper sx={{ p: { xs: 2, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
            <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: fluid(20, 26), color: colors.heading, mb: 2 }}>
              MYMINIGLASS™ Physical & Design Data
            </Typography>
            <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
              <Table size="small" sx={{ minWidth: 920 }}>
                <TableHead>
                  <TableRow sx={{ bgcolor: '#143066' }}>
                    {['Glass Block', 'Actual Block Size¹', 'Weight (lb)', 'Installed Weight (lb/ft²)', 'Pieces / sq. ft.', 'U-Value²', 'R-Value²', 'VLT³ (%)', 'Shading Coeff.⁴', 'S.T.C. (dB)', 'SHGC⁵ (%)', 'Fire Rating'].map((col, idx) => (
                      <TableCell key={col} align={idx <= 1 ? 'left' : 'center'} sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 11.5, color: idx === 0 ? '#ffd54f' : '#fff', py: 1.25, px: 1 }}>
                        {col}
                      </TableCell>
                    ))}
                  </TableRow>
                </TableHead>
                <TableBody>
                  {myMiniGlassPhysicalData.map((r, i) => (
                    <TableRow key={r.block} hover sx={{ bgcolor: i % 2 === 1 ? '#f5f6f8' : '#fff' }}>
                      <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12.5, color: colors.heading }}>{r.block}</TableCell>
                      <TableCell sx={{ fontFamily: fonts.ui, fontSize: 12, whiteSpace: 'nowrap' }}>{r.actualSize}</TableCell>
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
                </TableBody>
              </Table>
            </TableContainer>
            <Box sx={{ mt: 2, pt: 1.5, borderTop: '1px solid rgba(0,0,0,.08)', display: 'grid', gap: 0.4 }}>
              {physicalDataFootnotes.slice(0, 5).map((fn) => (
                <Typography key={fn} sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label }}>{fn}</Typography>
              ))}
            </Box>
          </Paper>
        </Section>

        <Section id="mini-quote" sx={{ bgcolor: '#fff', py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request MYMINIGLASS™ Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Order MYMINIGLASS™ colored blocks, finishing ends, and KWIK’N-EZ® installation kits.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="myminiglass-page"
                submitLabel="Send MYMINIGLASS™ Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Type, Colors, Dimensions)', rows: 4 },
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
