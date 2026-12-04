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
import { doricOverview } from '@/data/basicDesignDoric';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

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
          <Grid container spacing={4} sx={{ alignItems: 'center' }}>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Box sx={{ display: 'grid', gap: 3 }}>
                {doricOverview.formats.map((f) => (
                  <Box key={f.name} sx={{ p: 3, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                    <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: 26, color: colors.heading, fontWeight: 700 }}>
                      {f.name}
                    </Typography>
                    <Typography sx={{ fontFamily: fonts.ui, fontSize: 14, fontWeight: 700, color: colors.primary, mt: 0.5, mb: 1.5 }}>
                      {f.size}
                    </Typography>
                    <Typography sx={{ fontFamily: fonts.body, fontSize: 14.5, color: colors.body, mb: 2 }}>
                      {f.note}
                    </Typography>
                    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
                      {f.finishes.map((fin) => (
                        <Chip
                          key={fin}
                          icon={<CheckCircleRounded sx={{ fontSize: 16, color: `${colors.primary} !important` }} />}
                          label={fin}
                          sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 700 }}
                        />
                      ))}
                    </Box>
                  </Box>
                ))}
              </Box>
            </Grid>
            <Grid size={{ xs: 12, lg: 6 }}>
              <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 720', bgcolor: '#fff' }}>
                  <Image src="/images/catalog/doric.jpg" alt="Seves Doric Q19 and Q30 glass block collection" fill style={{ objectFit: 'contain' }} sizes="600px" />
                </Box>
              </Box>
            </Grid>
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
