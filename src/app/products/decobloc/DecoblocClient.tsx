'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Grid from '@mui/material/Grid';
import Paper from '@mui/material/Paper';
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
import { decoblocInfo } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

const DECOBLOC_IMAGES: Record<string, { image: string; visualizerHref: string }> = {
  'DECOBLOC™ Wave': {
    image: '/images/products/decobloc-wave.jpg',
    visualizerHref: '/?category=decobloc&style=decobloc-wave&size=7.5x7.5#visualizer',
  },
  'DECOBLOC™ Clearview (Large)': {
    image: '/images/products/decobloc-clearview-lg.jpg',
    visualizerHref: '/?category=decobloc&style=decobloc-clearview&size=7.5x7.5#visualizer',
  },
  'DECOBLOC™ Clearview (Medium)': {
    image: '/images/products/decobloc-clearview-md.jpg',
    visualizerHref: '/?category=decobloc&style=decobloc-clearview&size=5.75x5.75#visualizer',
  },
  'DECOBLOC™ Clearview (Rectangular)': {
    image: '/images/products/decobloc-clearview-rect.jpg',
    visualizerHref: '/?category=decobloc&style=decobloc-clearview&size=7.5x3.5#visualizer',
  },
};

export default function DecoblocClient() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#decobloc" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>DECOBLOC™</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              {decoblocInfo.subtitle}
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {decoblocInfo.title}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {decoblocInfo.description}
            </Typography>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button href="#decobloc-quote" variant="contained" size="large" sx={{ borderRadius: 0 }}>
                Order DECOBLOC™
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
          <SectionTitle>Available DECOBLOC™ Sizes &amp; Patterns</SectionTitle>
          <SubCopy sx={{ mt: 1, mb: 4 }}>
            Each hollow crafting block features an opening for lights, terrariums, keepsakes, or custom decor — preview any block in 3D.
          </SubCopy>

          <Grid container spacing={3}>
            {decoblocInfo.items.map((item) => {
              const meta = DECOBLOC_IMAGES[item.name] || DECOBLOC_IMAGES['DECOBLOC™ Wave'];
              return (
                <Grid size={{ xs: 12, sm: 6, md: 3 }} key={item.name}>
                  <ProductBlockCard
                    name={item.name}
                    image={meta.image}
                    description={item.note}
                    sizes={[item.size]}
                    badge="Crafting Block"
                    visualizerHref={meta.visualizerHref}
                  />
                </Grid>
              );
            })}
          </Grid>

          <Paper elevation={0} sx={{ mt: 5, p: 4, borderRadius: 0, border: `1px solid ${colors.border}`, bgcolor: colors.surface, boxShadow: shadows.card }}>
            <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 18, color: colors.heading, textTransform: 'uppercase', mb: 2 }}>
              Popular Crafting &amp; Interior Decor Ideas
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {decoblocInfo.designIdeas.map((idea) => (
                <Chip key={idea} label={idea} variant="outlined" sx={{ borderRadius: 0, fontFamily: fonts.ui, fontWeight: 600 }} />
              ))}
            </Box>
          </Paper>
        </Section>

        <Section id="decobloc-quote" sx={{ py: { xs: 6, md: 9 }, bgcolor: colors.surface }}>
          <Box sx={{ maxWidth: 820, mx: 'auto' }}>
            <SectionTitle>Order DECOBLOC™ Crafting Blocks</SectionTitle>
            <SubCopy sx={{ mt: 1, mb: 3 }}>
              Request case quantities, retail packs, or optional DECOBLOC™ display stands.
            </SubCopy>
            <LeadForm
              source="decobloc-page"
              look="filled"
              submitLabel="Order DECOBLOC™"
              fields={[
                { name: 'name', label: 'Your Name', half: true },
                { name: 'email', label: 'Email Address', half: true },
                { name: 'phone', label: 'Phone Number', half: true },
                { name: 'subject', label: 'DECOBLOC™ Size / Pattern', half: true },
                { name: 'message', label: 'Quantities & display stand requests...', rows: 4 },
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
