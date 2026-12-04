'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Container from '@mui/material/Container';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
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
import { preAssembledInfo } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

export default function PreAssembledClient() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#pre-assembled" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Pre-Assembled Windows</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              {preAssembledInfo.subtitle}
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {preAssembledInfo.title}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {preAssembledInfo.description}
            </Typography>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#preassembled-quote" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Order Custom Window
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Grid container spacing={4} sx={{ mb: 6 }}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Box sx={{ p: 3, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt, height: '100%' }}>
                <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: 24, color: colors.heading, mb: 2 }}>
                  Key Features & Options
                </Typography>
                <Box sx={{ display: 'grid', gap: 1.25, mb: 3 }}>
                  {preAssembledInfo.highlights.map((h) => (
                    <Box key={h} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                      <CheckCircleRounded sx={{ fontSize: 18, color: colors.primary, mt: '2px', flexShrink: 0 }} />
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 14, color: colors.body }}>{h}</Typography>
                    </Box>
                  ))}
                </Box>
                <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 19, color: colors.heading, mb: 1.5 }}>
                  5 Block Patterns (Full 3&quot; Thinline®)
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                  {preAssembledInfo.patterns.map((p) => (
                    <Chip key={p} label={p} sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 700 }} />
                  ))}
                </Box>
              </Box>
            </Grid>

            <Grid size={{ xs: 12, lg: 6 }}>
              <Box sx={{ p: 3, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt, height: '100%' }}>
                <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: 24, color: colors.heading, mb: 1 }}>
                  8 Standard Powder-Coat Frame Colors
                </Typography>
                <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body, mb: 2.5 }}>
                  Choose one color for the exterior side and another for the interior at no extra cost (190 custom colors also available).
                </Typography>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1.25 }}>
                  {preAssembledInfo.frameColors.map((c) => (
                    <Chip
                      key={c.name}
                      label={c.name}
                      icon={<Box sx={{ width: 16, height: 16, bgcolor: c.hex, border: '1px solid rgba(0,0,0,0.2)', ml: '6px !important' }} />}
                      sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 700, py: 2 }}
                    />
                  ))}
                </Box>
              </Box>
            </Grid>
          </Grid>

          <Grid container spacing={3}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                  <Image src="/images/catalog/pre-assembled-1.jpg" alt="LightWise Residential Pre-Assembled Glass Block Windows" fill style={{ objectFit: 'contain' }} sizes="560px" />
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, md: 6 }}>
              <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                  <Image src="/images/catalog/pre-assembled-2.jpg" alt="LightWise Residential Frame Colors, Patterns & Cross Section" fill style={{ objectFit: 'contain' }} sizes="560px" />
                </Box>
              </Box>
            </Grid>
          </Grid>
        </Section>

        <Section id="preassembled-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Order Pre-Assembled Glass Block Windows</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Tell us your opening size, exterior/interior frame colors, and glass block pattern.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="pre-assembled-page"
                submitLabel="Request Window Quote"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Window Size, Pattern & Frame Color(s)', rows: 4 },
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
