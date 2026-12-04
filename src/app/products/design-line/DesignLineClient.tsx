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
import ProductCatalog from '@/components/products/ProductCatalog';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  designLineOverview,
  pegasusPhysicalDataGroups,
} from '@/data/basicDesignDoric';
import { physicalDataFootnotes } from '@/data/imperialLine';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

type FilterTab = 'all' | 'pegasus' | 'shapes' | 'colors' | 'data';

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

        <ProductCatalog category="design-line" hideIntro />

        <Section sx={{ bgcolor: colors.surface, py: { xs: 6, md: 9 } }}>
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
