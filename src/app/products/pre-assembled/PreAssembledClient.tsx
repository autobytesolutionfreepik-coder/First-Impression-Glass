'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import VerifiedRounded from '@mui/icons-material/VerifiedRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import ProductCatalog from '@/components/products/ProductCatalog';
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
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Pre-Assembled Glass Block For Windows</Typography>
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
              <Button href="#preassembled-quote" variant="contained" size="large" sx={{ borderRadius: 0 }}>
                Request Custom Window Quote
              </Button>
              <Button
                href={`tel:${company.phoneHref}`}
                variant="outlined"
                size="large"
                startIcon={<PhoneInTalkRounded />}
                sx={{ borderRadius: 0, color: '#fff', borderColor: 'rgba(255,255,255,0.35)' }}
              >
                {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <ProductCatalog category="pre-assembled" band="grey" hideIntro />

        <Section sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surface }}>
          <Grid container spacing={4}>
            <Grid size={{ xs: 12, md: 6 }}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: 0, border: `1px solid ${colors.border}`, bgcolor: colors.surface, boxShadow: shadows.card, height: '100%' }}>
                <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 18, textTransform: 'uppercase', color: colors.heading, mb: 2 }}>
                  Window System Highlights
                </Typography>
                {preAssembledInfo.highlights.map((item) => (
                  <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1.25, mb: 1.5 }}>
                    <VerifiedRounded sx={{ fontSize: 18, color: colors.heading, mt: 0.25, flexShrink: 0 }} />
                    <Typography sx={{ fontFamily: fonts.body, fontSize: 15, color: colors.body }}>{item}</Typography>
                  </Box>
                ))}
              </Paper>
            </Grid>

            <Grid size={{ xs: 12, md: 6 }}>
              <Paper elevation={0} sx={{ p: 4, borderRadius: 0, border: `1px solid ${colors.border}`, bgcolor: colors.surface, boxShadow: shadows.card, height: '100%' }}>
                <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 18, textTransform: 'uppercase', color: colors.heading, mb: 2 }}>
                  8 Standard Frame Colors (+190 Custom)
                </Typography>
                <Grid container spacing={2}>
                  {preAssembledInfo.frameColors.map((fc) => (
                    <Grid size={{ xs: 6, sm: 4 }} key={fc.name}>
                      <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                        <Box sx={{ width: 28, height: 28, bgcolor: fc.hex, border: `1px solid ${colors.border}`, flexShrink: 0 }} />
                        <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, fontWeight: 600, color: colors.heading }}>
                          {fc.name}
                        </Typography>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Paper>
            </Grid>
          </Grid>
        </Section>

        <Section id="preassembled-quote" sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surfaceAlt }}>
          <Box sx={{ maxWidth: 820, mx: 'auto' }}>
            <SectionTitle>Request Pre-Assembled Glass Block For Windows Quote</SectionTitle>
            <SubCopy sx={{ mt: 1, mb: 3 }}>
              Choose your frame color combination, rough opening dimensions, and Thinline® glass pattern.
            </SubCopy>
            <LeadForm
              source="pre-assembled-page"
              look="filled"
              submitLabel="Request Window Quote"
              fields={[
                { name: 'name', label: 'Your Name', half: true },
                { name: 'email', label: 'Email Address', half: true },
                { name: 'phone', label: 'Phone Number', half: true },
                { name: 'subject', label: 'Pattern & Frame Color', half: true },
                { name: 'message', label: 'Rough opening dimensions & window quantity...', rows: 4 },
              ]}
            />
          </Box>
        </Section>
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
    </>
  );
}
