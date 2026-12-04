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
import CheckCircleRounded from '@mui/icons-material/CheckCircleRounded';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  basicLineOverview,
  basicClear19x19Patterns,
  basicClear19x9Patterns,
  basicMoreSizes,
  basicSpecialShapes,
  janusCollection,
  basicSoftShades,
  basicBrillyColors,
  basicClearPhysicalData,
  basicColorPhysicalData,
} from '@/data/basicDesignDoric';
import { physicalDataFootnotes } from '@/data/imperialLine';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

type FilterTab = 'all' | 'clear' | 'sizes' | 'shapes' | 'colors' | 'data';

export default function BasicLineClient() {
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
              <Link href="/#basic-line" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Basic Line</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · METRIC BASIC LINE
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {basicLineOverview.title} · {basicLineOverview.subtitle}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {basicLineOverview.description}
            </Typography>
            <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {basicLineOverview.options.map((opt) => (
                <Chip key={opt} icon={<CheckCircleRounded sx={{ color: '#81c784 !important', fontSize: 16 }} />} label={opt} sx={{ bgcolor: 'rgba(255,255,255,0.1)', color: '#fff', borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }} />
              ))}
            </Box>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#basic-data" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Physical & Design Data
              </Button>
              <Button variant="outlined" href="#basic-quote" sx={{ borderColor: 'rgba(255,255,255,0.4)', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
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
              ['all', 'All Basic Line'],
              ['clear', `Clear Glass (${basicClear19x19Patterns.length + basicClear19x9Patterns.length})`],
              ['sizes', `More Shapes & Sizes (${basicMoreSizes.length})`],
              ['shapes', `Special Shapes & Janus (${basicSpecialShapes.length + janusCollection.length})`],
              ['colors', `Soft Shades & Brilly (${basicSoftShades.colors.length + basicBrillyColors.colors.length})`],
              ['data', 'Physical & Design Data'],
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

          {/* Clear Glass Patterns */}
          {(tab === 'all' || tab === 'clear') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Clear Glass Patterns
              </Typography>
              <Grid container spacing={4} sx={{ alignItems: 'start' }}>
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                    <Box sx={{ position: 'relative', width: '100%', aspectRatio: '740 / 850', bgcolor: '#fff' }}>
                      <Image src="/images/catalog/basic-clear.jpg" alt="Seves Basic Line Clear Glass 25+ patterns" fill style={{ objectFit: 'contain' }} sizes="(max-width: 900px) 100vw, 600px" />
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 20, color: colors.primary, mb: 1.5 }}>
                    19cm × 19cm × 8cm | 7.5" × 7.5" × 3" (24 Patterns)
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 3.5 }}>
                    {basicClear19x19Patterns.map((p) => (
                      <Chip key={p} label={p} sx={{ borderRadius: 0, bgcolor: colors.surfaceAlt, fontFamily: fonts.ui, fontWeight: 600, fontSize: 13 }} />
                    ))}
                  </Box>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 20, color: colors.primary, mb: 1.5 }}>
                    19cm × 9cm × 8cm | 7.5" × 3.5" × 3" (Half Blocks)
                  </Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {basicClear19x9Patterns.map((p) => (
                      <Chip key={p} label={p} sx={{ borderRadius: 0, bgcolor: colors.surfaceAlt, fontFamily: fonts.ui, fontWeight: 600, fontSize: 13 }} />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* More Shapes & Sizes */}
          {(tab === 'all' || tab === 'sizes') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                More Shapes & Sizes (Running Bond & Modular)
              </Typography>
              <Grid container spacing={4} sx={{ alignItems: 'center' }}>
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                    <Box sx={{ position: 'relative', width: '100%', aspectRatio: '760 / 430', bgcolor: '#fff' }}>
                      <Image src="/images/catalog/basic-more-sizes.jpg" alt="Seves Basic Line More Shapes and Sizes" fill style={{ objectFit: 'contain' }} sizes="600px" />
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, lg: 6 }}>
                  <Grid container spacing={1.5}>
                    {basicMoreSizes.map((item, idx) => (
                      <Grid key={idx} size={{ xs: 12, sm: 6 }}>
                        <Box sx={{ p: 1.75, border: `1px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                          <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 17, color: colors.heading }}>{item.pattern}</Typography>
                          <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, color: colors.primary, fontWeight: 600 }}>{item.metric}</Typography>
                          <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label }}>{item.imperial}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Special Shapes & Janus Collection */}
          {(tab === 'all' || tab === 'shapes') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Special Shapes, Finishing Units & Janus Collection
              </Typography>
              <Grid container spacing={4} sx={{ alignItems: 'start' }}>
                <Grid size={{ xs: 12, lg: 5 }}>
                  <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                    <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 670', bgcolor: '#fff' }}>
                      <Image src="/images/catalog/basic-shapes-janus.jpg" alt="Basic Line Special Shapes and Janus Collection" fill style={{ objectFit: 'contain' }} sizes="520px" />
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, lg: 7 }}>
                  <Box sx={{ display: 'grid', gap: 1.5, mb: 4 }}>
                    {basicSpecialShapes.map((s) => (
                      <Box key={s.name} sx={{ p: 2, border: `1px solid ${colors.border}`, bgcolor: '#fff' }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 1 }}>
                          <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 18, color: colors.heading }}>
                            {s.name} — <span style={{ color: colors.primary }}>{s.patterns}</span>
                          </Typography>
                          {s.degree && <Chip label={s.degree} size="small" sx={{ bgcolor: colors.primary, color: '#fff', borderRadius: 0, fontWeight: 700 }} />}
                        </Box>
                        <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, color: colors.label, mt: 0.5 }}>{s.size}</Typography>
                        <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body, mt: 0.5 }}>{s.note}</Typography>
                      </Box>
                    ))}
                  </Box>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 22, color: colors.heading, mb: 1.5 }}>
                    Janus Collection (Dual-Face Patterns)
                  </Typography>
                  <Grid container spacing={2}>
                    {janusCollection.map((j) => (
                      <Grid key={j.name} size={{ xs: 12, sm: 4 }}>
                        <Box sx={{ p: 2, border: `1px solid ${colors.border}`, bgcolor: colors.surfaceAlt, height: '100%' }}>
                          <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 18, color: colors.primary }}>{j.name}</Typography>
                          <Typography sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label, mb: 0.75 }}>{j.size}</Typography>
                          <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.body }}>{j.description}</Typography>
                        </Box>
                      </Grid>
                    ))}
                  </Grid>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Soft Shades & Brilly */}
          {(tab === 'all' || tab === 'colors') && (
            <Box sx={{ mb: 8 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
                Soft Shades (Colored Glass) & Brilly (Injected Color)
              </Typography>
              <Grid container spacing={4} sx={{ alignItems: 'start' }}>
                <Grid size={{ xs: 12, lg: 5 }}>
                  <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                    <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 670', bgcolor: '#fff' }}>
                      <Image src="/images/catalog/basic-colors.jpg" alt="Basic Line Soft Shades and Brilly Colors" fill style={{ objectFit: 'contain' }} sizes="520px" />
                    </Box>
                  </Box>
                </Grid>
                <Grid size={{ xs: 12, lg: 7 }}>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 22, color: colors.heading, mb: 0.5 }}>
                    Soft Shades (Colored Glass) — {basicSoftShades.size}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body, mb: 2 }}>{basicSoftShades.note}</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2.5 }}>
                    {basicSoftShades.colors.map((c) => (
                      <Chip
                        key={c.name}
                        label={c.name}
                        icon={<Box sx={{ width: 14, height: 14, bgcolor: c.hex, border: '1px solid rgba(0,0,0,0.2)', ml: '6px !important' }} />}
                        sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 600 }}
                      />
                    ))}
                  </Box>
                  <Box sx={{ p: 1.5, bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, mb: 3.5 }}>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 700, color: colors.heading }}>
                      Color Finishing Units (Linear End & Double-End™): {basicSoftShades.finishingUnits.linearEnd.join(', ')}
                    </Typography>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, color: colors.label, mt: 0.5 }}>
                      {basicSoftShades.finishingUnits.note}
                    </Typography>
                  </Box>

                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 22, color: colors.heading, mb: 0.5 }}>
                    Brilly (Injected Color) — {basicBrillyColors.size}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body, mb: 2 }}>{basicBrillyColors.note}</Typography>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                    {basicBrillyColors.colors.map((c) => (
                      <Chip
                        key={c.name}
                        label={c.name}
                        icon={<Box sx={{ width: 14, height: 14, bgcolor: c.hex, border: '1px solid rgba(0,0,0,0.2)', ml: '6px !important' }} />}
                        sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 600 }}
                      />
                    ))}
                  </Box>
                </Grid>
              </Grid>
            </Box>
          )}

          {/* Physical & Design Data */}
          {(tab === 'all' || tab === 'data') && (
            <Box id="basic-data" sx={{ display: 'grid', gap: 5 }}>
              <BasicDataTable title="Basic Line Physical & Design Data (Clear Glass & Janus)" groups={[{ groupTitle: 'Clear Glass & Janus Collection', rows: basicClearPhysicalData }]} />
              <BasicDataTable
                title="Basic Line Physical & Design Data (Soft Shades & Brilly)"
                groups={[
                  { groupTitle: 'Soft Shades (Colored Glass)', rows: basicColorPhysicalData.softShades },
                  { groupTitle: 'Brilly (Injected Color)', rows: basicColorPhysicalData.brilly },
                ]}
              />
            </Box>
          )}
        </Section>

        <Section id="basic-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request Basic Line Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Speak with our Red Oak, TX glass block specialists for Basic Line Clear, Soft Shades, Brilly, and metric shapes.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="basic-line-page"
                submitLabel="Send Basic Line Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Pattern / Color, Size, Quantity)', rows: 4 },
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

function BasicDataTable({
  title,
  groups,
}: {
  title: string;
  groups: { groupTitle: string; rows: typeof basicClearPhysicalData }[];
}) {
  return (
    <Paper sx={{ p: { xs: 2, md: 3.5 }, borderRadius: 0, boxShadow: shadows.card }}>
      <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: fluid(20, 26), color: colors.heading, mb: 2 }}>
        {title}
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
            {groups.map((g) => (
              <Fragment key={g.groupTitle}>
                <TableRow sx={{ bgcolor: '#0a1f44' }}>
                  <TableCell colSpan={12} sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 14, color: '#ffd54f', py: 0.75, textAlign: 'center' }}>
                    {g.groupTitle}
                  </TableCell>
                </TableRow>
                {g.rows.map((r, i) => (
                  <TableRow key={r.block} hover sx={{ bgcolor: i % 2 === 1 ? '#f5f6f8' : '#fff' }}>
                    <TableCell sx={{ fontFamily: fonts.ui, fontWeight: 700, fontSize: 12, color: colors.heading }}>{r.block}</TableCell>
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
        {physicalDataFootnotes.slice(0, 5).map((fn) => (
          <Typography key={fn} sx={{ fontFamily: fonts.ui, fontSize: 11.5, color: colors.label }}>{fn}</Typography>
        ))}
      </Box>
    </Paper>
  );
}
