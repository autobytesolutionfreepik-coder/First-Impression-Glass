'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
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
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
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

        {/* 7 Style Types */}
        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 4, textTransform: 'uppercase' }}>
            7 Style Types (6&quot; × 6&quot; × 3&quot;)
          </Typography>
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {myMiniGlassTypes.map((t) => (
              <Grid key={t.id} size={{ xs: 12, md: 6, lg: 4 }}>
                <Box sx={{ p: 3, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt, height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
                  <Box>
                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 1 }}>
                      <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 22, color: colors.heading, fontWeight: 700 }}>{t.name}</Typography>
                      <Chip label={t.size} size="small" sx={{ bgcolor: colors.primary, color: '#fff', borderRadius: 0, fontWeight: 700 }} />
                    </Box>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, fontWeight: 700, color: colors.primary, mb: 1 }}>{t.subtitle}</Typography>
                    <Typography sx={{ fontFamily: fonts.body, fontSize: 13.5, color: colors.body, mb: 2 }}>{t.description}</Typography>
                  </Box>
                  <Box>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: t.note ? 1.5 : 0 }}>
                      {t.colors.map((c) => (
                        <Chip
                          key={c.name}
                          label={c.name}
                          size="small"
                          icon={<Box sx={{ width: 12, height: 12, bgcolor: c.hex, border: '1px solid rgba(0,0,0,0.2)', ml: '6px !important' }} />}
                          sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 600 }}
                        />
                      ))}
                    </Box>
                    {t.note && <Typography sx={{ fontFamily: fonts.ui, fontSize: 11.5, fontWeight: 700, color: colors.label }}>{t.note}</Typography>}
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Special Shapes */}
          <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(22, 28), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
            Special Shapes & Finishing Units (Classic Type)
          </Typography>
          <Grid container spacing={3} sx={{ mb: 6 }}>
            {myMiniGlassShapes.map((s) => (
              <Grid key={s.name} size={{ xs: 12, md: 4 }}>
                <Box sx={{ p: 2.5, border: `1.5px solid ${colors.border}`, bgcolor: '#fff', height: '100%' }}>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 20, fontWeight: 700, color: colors.heading }}>{s.name}</Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, fontWeight: 700, color: colors.primary, my: 0.75 }}>{s.size}</Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body }}>{s.description}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          {/* Brochure Visual Reference */}
          <Grid container spacing={3}>
            {[
              { src: '/images/catalog/myminiglass-classic.jpg', title: 'Classic Type & Finishing Shapes' },
              { src: '/images/catalog/myminiglass-types-1.jpg', title: 'Very Natural, Sophisticated & Romantic Types' },
              { src: '/images/catalog/myminiglass-types-2.jpg', title: 'Futuristic, Daredevil & Vegan Types' },
            ].map((img) => (
              <Grid key={img.src} size={{ xs: 12, md: 4 }}>
                <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                  <Typography sx={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 600, mb: 1 }}>{img.title}</Typography>
                  <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                    <Image src={img.src} alt={img.title} fill style={{ objectFit: 'contain' }} sizes="420px" />
                  </Box>
                </Box>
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
