'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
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
  horizontalPaversOverview,
  horizontalPaversList,
  orbisBlocksList,
  fireResistantPaversList,
  historicalPaversList,
} from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent } from '@/theme/tokens';

function getPaverImage(name: string): string {
  if (name.includes('Dots')) return '/images/products/paver-dots.jpg';
  if (name.includes('Prisma')) return '/images/products/paver-prisma.jpg';
  if (name.includes('Circles')) return '/images/products/paver-circles.jpg';
  if (name.includes('Sahara')) return '/images/products/paver-sahara.jpg';
  return '/images/products/paver-clearview.jpg';
}

function getPaverVisualizerHref(name: string): string {
  if (name.includes('Circles')) {
    return '/?category=pavers-orbis&style=paver-circles&size=7.5x7.5#visualizer';
  }
  return '/?category=pavers-orbis&style=paver-clearview&size=7.5x7.5#visualizer';
}

function getOrbisImage(name: string): string {
  if (name.includes('Sahara')) return '/images/products/orbis-sahara.jpg';
  if (name.includes('BR')) return '/images/products/orbis-br19.jpg';
  return '/images/products/orbis-clear.jpg';
}

export default function PaversOrbisClient() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#pavers-orbis" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Horizontal Pavers & Orbis</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · FLOORING, WALKWAYS & CIRCULAR UNITS
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {horizontalPaversOverview.title}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {horizontalPaversOverview.description}
            </Typography>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button href="#pavers-quote" variant="contained" size="large" sx={{ borderRadius: 0 }}>
                Request Project Quote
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
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 4 }}>
            <Box>
              <SectionTitle>Horizontal Block &amp; Pavers</SectionTitle>
              <SubCopy sx={{ mt: 1 }}>17 metric horizontal paver units for structural glass floors, bridges, walkways, and skylights.</SubCopy>
            </Box>
            <Chip label="17 Paver Units" color="primary" sx={{ borderRadius: 0, fontFamily: fonts.ui, fontWeight: 700 }} />
          </Box>
          <Grid container spacing={3}>
            {horizontalPaversList.map((item, idx) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={`${item.name}-${item.size}-${idx}`}>
                <ProductBlockCard
                  name={item.name}
                  image={getPaverImage(item.name)}
                  description={
                    item.name.includes('Sahara 2S')
                      ? 'Two-sided frosted slip-resistant horizontal glass paver for walkways and skylights.'
                      : item.name.includes('Sahara 1S')
                        ? 'Single-sided frosted horizontal glass paver balancing traction and daylighting.'
                        : item.name.includes('Dots')
                          ? 'Raised-dot slip-resistant horizontal glass paver for pedestrian traffic areas.'
                          : item.name.includes('Circles')
                            ? 'Circular-lens metric glass paver for decorative floors and structural skylights.'
                            : item.name.includes('Prisma')
                              ? 'Low-profile prismatic horizontal glass paver with high light diffusion.'
                              : 'Clear structural horizontal glass paver engineered for walkable glazing and vaults.'
                  }
                  sizes={[item.size]}
                  badge="Metric Paver"
                  visualizerHref={getPaverVisualizerHref(item.name)}
                />
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surface }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 4 }}>
            <Box>
              <SectionTitle>Orbis Circular Collection</SectionTitle>
              <SubCopy sx={{ mt: 1 }}>7 circular metric glass blocks for horizontal walkways, portholes, and vertical feature walls.</SubCopy>
            </Box>
            <Chip label="7 Orbis Units" color="primary" sx={{ borderRadius: 0, fontFamily: fonts.ui, fontWeight: 700 }} />
          </Box>
          <Grid container spacing={3}>
            {orbisBlocksList.map((item) => (
              <Grid size={{ xs: 12, sm: 6, md: 4, lg: 3 }} key={item.name}>
                <ProductBlockCard
                  name={item.name}
                  image={getOrbisImage(item.name)}
                  description={item.note}
                  sizes={[item.name.includes('19') ? '19cm dia. (R19)' : '11cm dia. (R11)']}
                  badge="Orbis Series"
                  visualizerHref="/?category=pavers-orbis&style=orbis-clear&size=7.5x7.5#visualizer"
                />
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surfaceAlt }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 4 }}>
            <Box>
              <SectionTitle>Fire Resistant Pavers (EU Standards)</SectionTitle>
              <SubCopy sx={{ mt: 1 }}>9 EU fire-rated horizontal Clearview pavers available in 30F, 60F, and 90F ratings.</SubCopy>
            </Box>
            <Chip label="30F · 60F · 90F" color="primary" sx={{ borderRadius: 0, fontFamily: fonts.ui, fontWeight: 700 }} />
          </Box>
          <Grid container spacing={3}>
            {fireResistantPaversList.map((item) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.name}>
                <ProductBlockCard
                  name={item.name}
                  image="/images/products/paver-fire-rated.jpg"
                  description="Fire-rated structural horizontal Clearview paver engineered to European fire-resistance standards."
                  sizes={[item.name.includes('1919/8') ? '19cm × 19cm × 8cm' : '19cm × 19cm × 16cm']}
                  badge={item.rating}
                  visualizerHref="/?category=pavers-orbis&style=paver-clearview&size=7.5x7.5#visualizer"
                />
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surface }}>
          <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between', gap: 2, mb: 4 }}>
            <Box>
              <SectionTitle>Historical Pavers</SectionTitle>
              <SubCopy sx={{ mt: 1 }}>Authentic solid glass vault pavers crafted for historic sidewalk &amp; landmark restorations.</SubCopy>
            </Box>
            <Chip label="3 Restoration Profiles" color="primary" sx={{ borderRadius: 0, fontFamily: fonts.ui, fontWeight: 700 }} />
          </Box>
          <Grid container spacing={3}>
            {historicalPaversList.map((item) => (
              <Grid size={{ xs: 12, sm: 6, md: 4 }} key={item.name}>
                <ProductBlockCard
                  name={item.name}
                  image="/images/products/paver-historical.jpg"
                  description="Traditional vault-light glass paver engineered to match historic municipal sidewalk and skylight restorations."
                  sizes={[item.size]}
                  badge="Historical Vault"
                  visualizerHref="/?category=pavers-orbis&style=paver-clearview&size=7.5x7.5#visualizer"
                />
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section id="pavers-quote" sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surfaceAlt }}>
          <Box sx={{ maxWidth: 820, mx: 'auto' }}>
            <SectionTitle>Request Pavers &amp; Orbis Quote</SectionTitle>
            <SubCopy sx={{ mt: 1, mb: 3 }}>
              Specify project dimensions, load/fire rating requirements, and metric paver styles.
            </SubCopy>
            <LeadForm
              source="pavers-orbis-page"
              look="filled"
              submitLabel="Request Pavers Quote"
              fields={[
                { name: 'name', label: 'Your Name', half: true },
                { name: 'email', label: 'Email Address', half: true },
                { name: 'phone', label: 'Phone Number', half: true },
                { name: 'subject', label: 'Paver / Orbis Series', half: true },
                { name: 'message', label: 'Project dimensions, load/fire rating & quantities...', rows: 4 },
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
