'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Container from '@mui/material/Container';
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
import { doricOverview } from '@/data/basicDesignDoric';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

const doricProducts = [
  {
    name: 'Doric Q19 · Metalized',
    image: '/images/products/doric-q19-metalized.jpg',
    description: '19cm × 19cm × 8cm fluted glass block with mirrored metalized perimeter edges. Compatible with the new Q19 Doric Silicone Spacer.',
    sizes: ['19cm × 19cm × 8cm', '7.5" × 7.5" × 3"'],
    badge: 'Q19 Metalized',
    href: '/?category=doric&style=doric-metalized&size=7.5x7.5#visualizer',
  },
  {
    name: 'Doric Q19 · Frosted',
    image: '/images/products/doric-q19-frosted.jpg',
    description: '19cm × 19cm × 8cm fluted glass block in soft satin Frosted finish for privacy with dramatic vertical or horizontal linear texture.',
    sizes: ['19cm × 19cm × 8cm', '7.5" × 7.5" × 3"'],
    badge: 'Q19 Frosted',
    href: '/?category=doric&style=doric-frosted&size=7.5x7.5#visualizer',
  },
  {
    name: 'Doric Q19 · Transparent',
    image: '/images/products/doric-q19-transparent.jpg',
    description: '19cm × 19cm × 8cm transparent Greek-column fluted glass block. Combine vertically or horizontally for optical depth.',
    sizes: ['19cm × 19cm × 8cm', '7.5" × 7.5" × 3"'],
    badge: 'Q19 Transparent',
    href: '/?category=doric&style=doric-transparent&size=7.5x7.5#visualizer',
  },
  {
    name: 'Doric Q30 · Metalized',
    image: '/images/products/doric-q30-metalized.jpg',
    description: 'Large-format 30cm × 30cm × 8cm Doric architectural module with mirrored metalized perimeter edges.',
    sizes: ['30cm × 30cm × 8cm', '11.75" × 11.75" × 3"'],
    badge: 'Q30 Metalized',
    href: '/?category=doric&style=doric-metalized&size=11.75x11.75#visualizer',
  },
  {
    name: 'Doric Q30 · Frosted',
    image: '/images/products/doric-q30-frosted.jpg',
    description: 'Large-format 30cm × 30cm × 8cm Doric module in Frosted finish for high-privacy architectural partitions and facades.',
    sizes: ['30cm × 30cm × 8cm', '11.75" × 11.75" × 3"'],
    badge: 'Q30 Frosted',
    href: '/?category=doric&style=doric-frosted&size=11.75x11.75#visualizer',
  },
  {
    name: 'Doric Q30 · Transparent',
    image: '/images/products/doric-q30-transparent.jpg',
    description: 'Large-format 30cm × 30cm × 8cm Transparent fluted glass block for monumental columns and light-filled walls.',
    sizes: ['30cm × 30cm × 8cm', '11.75" × 11.75" × 3"'],
    badge: 'Q30 Transparent',
    href: '/?category=doric&style=doric-transparent&size=11.75x11.75#visualizer',
  },
];

export default function DoricClient() {
  return (
    <>
      <Header />
      <main style={{ paddingTop: '80px', overflowX: 'clip' }}>
        <Box sx={{ bgcolor: '#041627', color: '#fff', pt: { xs: 5, md: 8 }, pb: { xs: 6, md: 9 } }}>
          <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter }}>
            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, fontFamily: fonts.ui, fontSize: 13, color: '#90caf9', mb: 3 }}>
              <Link href="/" style={{ color: '#90caf9', textDecoration: 'none' }}>Home</Link>
              <span>/</span>
              <Link href="/#doric" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>Doric</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES GLASS BLOCK® · DORIC ARCHITECTURAL SERIES
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(34, 58), lineHeight: 1.08, textTransform: 'uppercase' }}>
              {doricOverview.title}
            </Typography>
            <Typography sx={{ mt: 1, fontFamily: fonts.heading, fontSize: fluid(18, 26), color: '#ffd54f' }}>
              {doricOverview.subtitle}
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              {doricOverview.description}
            </Typography>
            <Box sx={{ mt: 3, display: 'inline-flex', bgcolor: '#f5c518', color: '#143066', px: 2, py: 0.75, fontFamily: fonts.ui, fontWeight: 800, fontSize: 13 }}>
              {doricOverview.spacerHighlight}
            </Box>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#doric-quote" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Request Doric Pricing
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 4, textTransform: 'uppercase' }}>
            Doric Q19 & Q30 Products
          </Typography>
          <Grid container spacing={{ xs: 2.5, md: 3.5 }}>
            {doricProducts.map((p) => (
              <Grid key={p.name} size={{ xs: 12, sm: 6, lg: 4 }}>
                <ProductBlockCard
                  name={p.name}
                  image={p.image}
                  description={p.description}
                  sizes={p.sizes}
                  badge={p.badge}
                  visualizerHref={p.href}
                />
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section id="doric-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request Doric Collection Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Available in Q19 (19×19×8cm) and Q30 (30×30×8cm) in Metalized, Frosted, and Transparent, plus Q19 Doric Silicone Spacers.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="doric-page"
                submitLabel="Send Doric Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Q19 or Q30, Finish, Spacer)', rows: 4 },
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
