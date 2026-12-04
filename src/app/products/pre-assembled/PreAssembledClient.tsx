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
import ProductBlockCard from '@/components/ui/ProductBlockCard';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import { preAssembledInfo } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

const PRE_ASSEMBLED_PATTERNS = [
  {
    name: 'Clearview (Thinline® Pre-Assembled)',
    image: '/images/products/basic-clearview.jpg',
    description: 'Smooth undistorted real glass block offering maximum visibility inside a weather-sealed aluminum frame.',
    visualizerHref: '/?category=basic-line&style=basic-clearview&size=7.5x7.5#visualizer',
  },
  {
    name: 'Cross Small (Thinline® Pre-Assembled)',
    image: '/images/products/basic-cross-small.jpg',
    description: 'Fine cross-ribbed architectural texture diffusing bright daylight with balanced privacy.',
    visualizerHref: '/?category=basic-line&style=basic-cross-small&size=7.5x7.5#visualizer',
  },
  {
    name: 'Pyramid (Thinline® Pre-Assembled)',
    image: '/images/products/basic-pyramid.jpg',
    description: 'Geometric faceted pyramid pattern delivering sparkling light refraction and privacy.',
    visualizerHref: '/?category=basic-line&style=basic-pyramid&size=7.5x7.5#visualizer',
  },
  {
    name: 'Savona (Thinline® Pre-Assembled)',
    image: '/images/products/basic-savona.jpg',
    description: 'High-privacy textured ice pattern sealed in anti-fungal silicone joints for baths and exterior walls.',
    visualizerHref: '/?category=basic-line&style=basic-savona&size=7.5x7.5#visualizer',
  },
  {
    name: 'Wave (Thinline® Pre-Assembled)',
    image: '/images/products/basic-wave.jpg',
    description: 'Classic undulating Wave pattern with gentle visual distortion for residential windows and showers.',
    visualizerHref: '/?category=basic-line&style=basic-wave&size=7.5x7.5#visualizer',
  },
];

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
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Pre-Assembled Glass Block</Typography>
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

        <Section sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surfaceAlt }}>
          <SectionTitle>Pre-Assembled Window Unit &amp; Available Glass Patterns</SectionTitle>
          <SubCopy sx={{ mt: 1, mb: 4 }}>
            Select the complete factory-framed LightWise® Residential unit or inspect each of the 5 Thinline® real glass block patterns in 3D.
          </SubCopy>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 6, md: 4 }}>
              <ProductBlockCard
                name="LightWise® Residential Pre-Assembled Window"
                image="/images/products/lw-preassembled-window.jpg"
                description="Factory-built 3-inch real glass block window in thermally enhanced extruded aluminum frame with integrated nailing fin."
                sizes={['79 Standard Sizes', '6,000+ Combinations', '3" Thinline® Real Glass']}
                badge="Complete Framed Unit"
                visualizerHref="/?category=decobloc&style=basic-wave&size=7.5x7.5#visualizer"
              />
            </Grid>
            {PRE_ASSEMBLED_PATTERNS.map((pat) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={pat.name}>
                <ProductBlockCard
                  name={pat.name}
                  image={pat.image}
                  description={pat.description}
                  sizes={['79 Standard Sizes', '3" Thinline® Depth']}
                  badge="Thinline® Pattern"
                  visualizerHref={pat.visualizerHref}
                />
              </Grid>
            ))}
          </Grid>
        </Section>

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
            <SectionTitle>Request Pre-Assembled Window Quote</SectionTitle>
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
