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
import Link from 'next/link';
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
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
  designLineOverview,
  pegasusFormats,
  pegasusSpecialShapes,
  pegasusNewColorCollection,
  pegasusMendiniCollection,
  pegasusPhysicalDataGroups,
} from '@/data/basicDesignDoric';
import { physicalDataFootnotes } from '@/data/imperialLine';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

type FilterTab = 'all' | 'pegasus' | 'shapes' | 'colors' | 'data';

const slug = (s: string) => s.toLowerCase().replace(/%/g, '').replace(/\s+/g, '-');

const q19Items = [
  { name: 'Pegasus Q19 · Neutro Wave', img: '/images/products/pegasus-neutro-wave.jpg', style: 'pegasus-neutro-wave' },
  { name: 'Pegasus Q19 · Neutro Smooth', img: '/images/products/pegasus-neutro-smooth.jpg', style: 'pegasus-neutro-smooth' },
  { name: 'Pegasus Q19 · Siena Wave', img: '/images/products/pegasus-siena-wave.jpg', style: 'pegasus-siena' },
  { name: 'Pegasus Q19 · Siena Smooth', img: '/images/products/pegasus-siena-smooth.jpg', style: 'pegasus-siena' },
  { name: 'Pegasus Q19 · Nordica Wave', img: '/images/products/pegasus-nordica-wave.jpg', style: 'pegasus-nordica' },
  { name: 'Pegasus Q19 · Nordica Smooth', img: '/images/products/pegasus-nordica-smooth.jpg', style: 'pegasus-nordica' },
  { name: 'Pegasus Q19 · Blue Wave', img: '/images/products/pegasus-blue-wave.jpg', style: 'pegasus-blue' },
  { name: 'Pegasus Q19 · Blue Smooth', img: '/images/products/pegasus-blue-smooth.jpg', style: 'pegasus-blue' },
];

const r09Items = [
  { name: 'Pegasus R09 · Blue Wave', img: '/images/products/pegasus-r09-blue.jpg', style: 'pegasus-blue' },
  { name: 'Pegasus R09 · Nordica Wave', img: '/images/products/pegasus-r09-nordica.jpg', style: 'pegasus-nordica' },
  { name: 'Pegasus R09 · Siena Wave', img: '/images/products/pegasus-r09-siena.jpg', style: 'pegasus-siena' },
  { name: 'Pegasus R09 · Neutro Wave', img: '/images/products/pegasus-r09-neutro-wave.jpg', style: 'pegasus-neutro-wave' },
  { name: 'Pegasus R09 · Neutro Smooth', img: '/images/products/pegasus-r09-neutro-smooth.jpg', style: 'pegasus-neutro-smooth' },
];

const metalizedItems = [
  { name: 'Pegasus Metalized · Blue Wave', img: '/images/products/pegasus-met-blue.jpg', style: 'pegasus-blue' },
  { name: 'Pegasus Metalized · Nordica Wave', img: '/images/products/pegasus-met-nordica.jpg', style: 'pegasus-nordica' },
  { name: 'Pegasus Metalized · Siena Wave', img: '/images/products/pegasus-met-siena.jpg', style: 'pegasus-siena' },
  { name: 'Pegasus Metalized · Neutro Wave', img: '/images/products/pegasus-met-neutro-wave.jpg', style: 'pegasus-neutro-wave' },
  { name: 'Pegasus Metalized · Neutro Smooth', img: '/images/products/pegasus-met-neutro-smooth.jpg', style: 'pegasus-neutro-smooth' },
];

const shapeImageMap: Record<string, string> = {
  'Terminal Lineare': '/images/products/pegasus-terminal-lineare.jpg',
  'Terminal Curvo': '/images/products/pegasus-terminal-curvo.jpg',
  '90° Sharp Corner - Pegasus': '/images/products/pegasus-sharp-90.jpg',
  'Angolare Corner': '/images/products/pegasus-angolare.jpg',
};

export default function DesignLineClient() {
  const [tab, setTab] = useState<FilterTab>('all');

  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#design-line" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Design Line</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · ARCHITECTURAL DESIGN LINE
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {designLineOverview.title}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {designLineOverview.description}
            </Typography>
            <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {designLineOverview.options.map((opt) => (
                <Chip key={opt} icon={<CheckCircleRounded sx={{ color: '#81c784 !important', fontSize: 16 }} />} label={opt} sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }} />
              ))}
            </Box>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#pegasus-data" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Pegasus Physical Data
              </Button>
              <Button variant="outlined" href="#design-quote" sx={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Request Quote
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Box role="tablist" sx={{ display: 'flex', justifyContent: 'center', flexWrap: 'wrap', gap: 1, mb: 6 }}>
            {([
              ['all', 'All Design Line'],
              ['pegasus', `Pegasus Q19, R09 & Metalized (${q19Items.length + r09Items.length + metalizedItems.length})`],
              ['shapes', `Special Shapes (${pegasusSpecialShapes.length})`],
              ['colors', 'New Color (16) & Mendini (16)'],
              ['data', 'Pegasus Physical Data'],
            ] as const).map(([k, label]) => {
              const active = tab === k;
              return (
                <ButtonBase
                  key={k}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setTab(k)}
                  sx={{
                    px: 2.25,
                    py: 1.2,
                    bgcolor: active ? colors.primary : colors.surfaceAlt,
                    color: active ? '#fff' : colors.heading,
                    fontFamily: fonts.ui,
                    fontWeight: 700,
                    fontSize: 13.5,
                    border: `1.5px solid ${active ? colors.primary : 'rgba(0,0,0,.08)'}`,
                  }}
                >
                  {label}
                </ButtonBase>
              );
            })}
          </Box>

          {(tab === 'all' || tab === 'pegasus') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Pegasus Q19 · 19cm × 19cm × 8cm (7.5&quot; × 7.5&quot; × 3&quot;)
              </Typography>
              <Grid container spacing={{ xs: 2.5, md: 3 }} sx={{ mb: 6 }}>
                {q19Items.map((item) => (
                  <Grid key={item.name} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <ProductBlockCard
                      name={item.name}
                      image={item.img}
                      description={pegasusFormats[0].description}
                      sizes={['19cm × 19cm × 8cm', '7.5" × 7.5" × 3"']}
                      badge="Pegasus Q19"
                      visualizerHref={`/?category=design-line&style=${item.style}&size=7.5x7.5#visualizer`}
                    />
                  </Grid>
                ))}
              </Grid>

              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(22, 28), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Pegasus R09 · 19cm × 9cm × 8cm (7.5&quot; × 3.5&quot; × 3&quot;)
              </Typography>
              <Grid container spacing={{ xs: 2.5, md: 3 }} sx={{ mb: 6 }}>
                {r09Items.map((item) => (
                  <Grid key={item.name} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <ProductBlockCard
                      name={item.name}
                      image={item.img}
                      description={pegasusFormats[1].description}
                      sizes={['19cm × 9cm × 8cm', '7.5" × 3.5" × 3"']}
                      badge="Pegasus R09"
                      visualizerHref={`/?category=design-line&style=${item.style}&size=7.5x3.5#visualizer`}
                    />
                  </Grid>
                ))}
              </Grid>

              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(22, 28), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Pegasus Metalized (Q19 & R09)
              </Typography>
              <Grid container spacing={{ xs: 2.5, md: 3 }}>
                {metalizedItems.map((item) => (
                  <Grid key={item.name} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <ProductBlockCard
                      name={item.name}
                      image={item.img}
                      description={pegasusFormats[2].description}
                      sizes={['19×19×8cm (Q19)', '19×9×8cm (R09)']}
                      badge="Metalized"
                      visualizerHref={`/?category=design-line&style=${item.style}&size=7.5x7.5#visualizer`}
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {(tab === 'all' || tab === 'shapes') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Pegasus Special Shapes & Finishing Units
              </Typography>
              <Grid container spacing={{ xs: 2.5, md: 3 }}>
                {pegasusSpecialShapes.map((s) => (
                  <Grid key={s.name} size={{ xs: 12, sm: 6, lg: 3 }}>
                    <ProductBlockCard
                      name={s.name}
                      image={shapeImageMap[s.name] || '/images/products/pegasus-terminal-lineare.jpg'}
                      description={s.description}
                      sizes={[s.size]}
                      badge="Pegasus Shape"
                      visualizerHref="/?category=design-line&style=pegasus-neutro-wave&size=7.5x7.5#visualizer"
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {(tab === 'all' || tab === 'colors') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                {pegasusNewColorCollection.title} (16 Colors · {pegasusNewColorCollection.size})
              </Typography>
              <Grid container spacing={{ xs: 2.5, md: 3 }} sx={{ mb: 6 }}>
                {pegasusNewColorCollection.colors.map((c) => (
                  <Grid key={c.name} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <ProductBlockCard
                      name={`New Color · ${c.name}`}
                      image={`/images/products/pegasus-nc-${slug(c.name)}.jpg`}
                      description={pegasusNewColorCollection.note}
                      sizes={['19cm × 19cm × 8cm', '7.5" × 7.5" × 3"']}
                      badge="New Color"
                      visualizerHref="/?category=design-line&style=pegasus-blue&size=7.5x7.5#visualizer"
                    />
                  </Grid>
                ))}
              </Grid>

              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                {pegasusMendiniCollection.title} (16 Colors · {pegasusMendiniCollection.size})
              </Typography>
              <Grid container spacing={{ xs: 2.5, md: 3 }}>
                {pegasusMendiniCollection.colors.map((c) => (
                  <Grid key={c.name} size={{ xs: 12, sm: 6, md: 4, lg: 3 }}>
                    <ProductBlockCard
                      name={`Mendini · ${c.name}`}
                      image={`/images/products/pegasus-mendini-${slug(c.name)}.jpg`}
                      description={pegasusMendiniCollection.note}
                      sizes={['19cm × 19cm × 8cm', '7.5" × 7.5" × 3"']}
                      badge="Mendini"
                      visualizerHref="/?category=design-line&style=pegasus-neutro-smooth&size=7.5x7.5#visualizer"
                    />
                  </Grid>
                ))}
              </Grid>
            </Box>
          )}

          {(tab === 'all' || tab === 'data') && (
            <Box id="pegasus-data">
              <Paper sx={{ p: { xs: 2, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
                <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: fluid(20, 26), color: colors.heading, mb: 2 }}>
                  Pegasus Physical & Design Data (Wave & Smooth · Q19 / R09 / 1S / 2S)
                </Typography>
                <TableContainer sx={{ maxWidth: '100%', overflowX: 'auto' }}>
                  <Table size="small" sx={{ minWidth: 960 }}>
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
                      {pegasusPhysicalDataGroups.map((g) => (
                        <Fragment key={g.groupTitle}>
                          <TableRow sx={{ bgcolor: '#0a1f44' }}>
                            <TableCell colSpan={12} sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 14, color: '#ffd54f', py: 0.75, textAlign: 'center' }}>
                              {g.groupTitle}
                            </TableCell>
                          </TableRow>
                          {g.rows.map((r, i) => (
                            <TableRow key={r.block} hover sx={{ bgcolor: i % 2 === 1 ? '#f5f6f8' : '#fff' }}>
                              <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12, color: colors.heading, whiteSpace: 'nowrap' }}>{r.block}</TableCell>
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
                        </Fragment>
                      ))}
                    </TableBody>
                  </Table>
                </TableContainer>
                <Box sx={{ mt: 2, pt: 1.5, borderTop: '1px solid rgba(0,0,0,.08)', display: 'grid', gap: 0.4 }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label }}>Frosted Finish: 1S - One Sided | 2S - Two Sided</Typography>
                  {physicalDataFootnotes.slice(0, 5).map((fn) => (
                    <Typography key={fn} sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label }}>{fn}</Typography>
                  ))}
                </Box>
              </Paper>
            </Box>
          )}
        </Section>

        <Section id="design-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request Design Line Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Contact First Impression Glass for Pegasus Q19, R09, Metalized, New Color, and Mendini collections.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="design-line-page"
                submitLabel="Send Design Line Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Collection, Color/Finish, Dimensions)', rows: 4 },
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
