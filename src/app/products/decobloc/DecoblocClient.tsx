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
import PhoneInTalkRounded from '@mui/icons-material/PhoneInTalkRounded';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import { decoblocInfo } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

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
              <Button variant="contained" href="#decobloc-quote" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Order DECOBLOC™
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 32), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1.5, mb: 3, textTransform: 'uppercase' }}>
            Available Styles & Sizes
          </Typography>
          <Grid container spacing={2.5} sx={{ mb: 5 }}>
            {decoblocInfo.items.map((item) => (
              <Grid key={item.name} size={{ xs: 12, sm: 6, lg: 3 }}>
                <Box sx={{ p: 2.5, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt, height: '100%' }}>
                  <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 19, fontWeight: 700, color: colors.heading }}>{item.name}</Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 700, color: colors.primary, my: 0.75 }}>{item.size}</Typography>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 13.5, color: colors.body }}>{item.note}</Typography>
                </Box>
              </Grid>
            ))}
          </Grid>

          <Box sx={{ p: 3, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt, mb: 5 }}>
            <Typography variant="h3" sx={{ fontFamily: fonts.heading, fontSize: 20, color: colors.heading, mb: 1.5 }}>
              Design for the Inside and Outside (Plus Optional Display Stand)
            </Typography>
            <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
              {decoblocInfo.designIdeas.map((idea) => (
                <Chip key={idea} label={idea} sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 600 }} />
              ))}
            </Box>
          </Box>

          <Grid container spacing={3}>
            {[
              { src: '/images/catalog/decobloc-1.jpg', title: 'DECOBLOC™ Crafting Blocks & Sizes' },
              { src: '/images/catalog/decobloc-2.jpg', title: 'DECOBLOC™ Display Stand & Decor Ideas' },
              { src: '/images/catalog/interior-applications.jpg', title: 'Interior Residential & Commercial Applications' },
            ].map((img) => (
              <Grid key={img.src} size={{ xs: 12, md: 4 }}>
                <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                  <Typography sx={{ fontFamily: fonts.heading, fontSize: 16, fontWeight: 600, mb: 1 }}>{img.title}</Typography>
                  <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                    <Image src={img.src} alt={img.title} fill style={{ objectFit: 'contain' }} sizes="420px" />
                  </Box>
                </Box>
              </Grid>
            ))}
          </Grid>
        </Section>

        <Section id="decobloc-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Order DECOBLOC™ & Display Stands</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Available in Wave and Clearview sizes for crafting, retail displays, and bulk event projects.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="decobloc-page"
                submitLabel="Send DECOBLOC™ Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Quantity, Size & Stand Requirements', rows: 4 },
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
