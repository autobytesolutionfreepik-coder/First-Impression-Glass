'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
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
import { lightWiseSystems } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

const SYSTEM_MEDIA: Record<string, { image: string; visualizerHref: string; sizes: string[] }> = {
  hurricane: {
    image: '/images/products/lw-hurricane-panel.jpg',
    visualizerHref: '/?category=high-performance&style=thickset-nubio&size=8x8#visualizer',
    sizes: ['4\'×4\' (100 PSF)', '4\'×8\' (80 PSF)', '6\'×6\' (68 PSF)', 'Custom 8" Increments'],
  },
  tornado: {
    image: '/images/products/lw-tornado-panel.jpg',
    visualizerHref: '/?category=high-performance&style=vistabrik-clear&size=8x8#visualizer',
    sizes: ['8" × 8" × 3" Laminated VISTABRIK®', 'Custom Steel-Framed Sizes'],
  },
  blast: {
    image: '/images/products/lw-blast-panel.jpg',
    visualizerHref: '/?category=high-performance&style=thickset-nubio&size=8x8#visualizer',
    sizes: ['4\' × 4\' to 8\' × 8\' Tested Panels', 'Custom Aluminum Frame Sizes'],
  },
  'security-detention': {
    image: '/images/products/lw-security-panel.jpg',
    visualizerHref: '/?category=high-performance&style=vistabrik-clear&size=8x8#visualizer',
    sizes: ['4" × 8" × 3"', '6" × 8" × 3"', '8" × 8" × 3"', 'Custom Steel-Grid Panels'],
  },
};

export default function LightWiseClient() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#lightwise" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>LightWise® Architectural Systems</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · ENGINEERED ARCHITECTURAL WINDOWS
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              LightWise® Architectural Systems
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              Factory-assembled, pre-engineered glass block window systems certified for Hurricane, Tornado (250 MPH / FEMA 361), Blast (DOD / GSA / ASTM F1642), and Security &amp; Detention (UL-752 Ballistic) applications.
            </Typography>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button href="#lightwise-quote" variant="contained" size="large" sx={{ borderRadius: 0 }}>
                Request Engineering Quote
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
          <SectionTitle>All LightWise® Architectural Systems</SectionTitle>
          <SubCopy sx={{ mt: 1, mb: 4 }}>
            Inspect each engineered panel system individually or launch its glass block assembly in our 3D Visualizer.
          </SubCopy>
          <Grid container spacing={3}>
            {lightWiseSystems.map((sys) => {
              const media = SYSTEM_MEDIA[sys.id] || SYSTEM_MEDIA.hurricane;
              return (
                <Grid size={{ xs: 12, sm: 6, lg: 3 }} key={sys.id}>
                  <ProductBlockCard
                    name={sys.title}
                    image={media.image}
                    description={sys.summary}
                    sizes={media.sizes}
                    badge={sys.tagline}
                    visualizerHref={media.visualizerHref}
                  />
                </Grid>
              );
            })}
          </Grid>
        </Section>

        {lightWiseSystems.map((sys, idx) => {
          const media = SYSTEM_MEDIA[sys.id] || SYSTEM_MEDIA.hurricane;
          return (
            <Section key={sys.id} id={sys.id} sx={{ py: { xs: 6, md: 9 }, bgcolor: idx % 2 === 0 ? colors.surface : colors.surfaceAlt }}>
              <Grid container spacing={5} sx={{ alignItems: 'stretch' }}>
                <Grid size={{ xs: 12, lg: 4 }}>
                  <ProductBlockCard
                    name={sys.title}
                    image={media.image}
                    description={sys.summary}
                    sizes={media.sizes}
                    badge={sys.tagline}
                    visualizerHref={media.visualizerHref}
                  />
                </Grid>

                <Grid size={{ xs: 12, lg: 8 }}>
                  <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1, mb: 2 }}>
                    {sys.patterns.map((p) => (
                      <Chip key={p} label={p} size="small" color="primary" sx={{ borderRadius: 0, fontFamily: fonts.ui, fontWeight: 700 }} />
                    ))}
                  </Box>

                  <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(24, 34), color: colors.heading, textTransform: 'uppercase', mb: 1.5 }}>
                    {sys.title}
                  </Typography>
                  <Typography sx={{ fontFamily: fonts.body, fontSize: 16, lineHeight: 1.65, color: colors.body, mb: 3 }}>
                    {sys.summary}
                  </Typography>

                  <Grid container spacing={3}>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Paper elevation={0} sx={{ p: 3, borderRadius: 0, border: `1px solid ${colors.border}`, bgcolor: colors.surface, boxShadow: shadows.card, height: '100%' }}>
                        <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, textTransform: 'uppercase', color: colors.heading, mb: 1.5 }}>
                          Test Approvals &amp; Ratings
                        </Typography>
                        {sys.approvals.concat(sys.ratings).map((item) => (
                          <Box key={item} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                            <VerifiedRounded sx={{ fontSize: 17, color: colors.heading, mt: 0.3, flexShrink: 0 }} />
                            <Typography sx={{ fontFamily: fonts.body, fontSize: 14, color: colors.body }}>{item}</Typography>
                          </Box>
                        ))}
                      </Paper>
                    </Grid>
                    <Grid size={{ xs: 12, md: 6 }}>
                      <Paper elevation={0} sx={{ p: 3, borderRadius: 0, border: `1px solid ${colors.border}`, bgcolor: colors.surface, boxShadow: shadows.card, height: '100%' }}>
                        <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, textTransform: 'uppercase', color: colors.heading, mb: 1.5 }}>
                          Key Engineering Features
                        </Typography>
                        {sys.features.map((feat) => (
                          <Box key={feat} sx={{ display: 'flex', alignItems: 'flex-start', gap: 1, mb: 1 }}>
                            <VerifiedRounded sx={{ fontSize: 17, color: colors.primaryAlt, mt: 0.3, flexShrink: 0 }} />
                            <Typography sx={{ fontFamily: fonts.body, fontSize: 14, color: colors.body }}>{feat}</Typography>
                          </Box>
                        ))}
                      </Paper>
                    </Grid>
                  </Grid>
                </Grid>
              </Grid>
            </Section>
          );
        })}

        <Section id="lightwise-quote" sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surfaceAlt }}>
          <Box sx={{ maxWidth: 820, mx: 'auto' }}>
            <SectionTitle>Request LightWise® Architectural Quote</SectionTitle>
            <SubCopy sx={{ mt: 1, mb: 3 }}>
              Specify Hurricane, Tornado, Blast, or Security &amp; Detention window schedules and dimensions.
            </SubCopy>
            <LeadForm
              source="lightwise-systems-page"
              look="filled"
              submitLabel="Request Engineering Quote"
              fields={[
                { name: 'name', label: 'Your Name', half: true },
                { name: 'email', label: 'Email Address', half: true },
                { name: 'phone', label: 'Phone Number', half: true },
                { name: 'subject', label: 'System (Hurricane / Tornado / Blast / Security)', half: true },
                { name: 'message', label: 'Window schedule, opening dimensions & rating requirements...', rows: 4 },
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
