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
import {
  horizontalPaversOverview,
  horizontalPaversList,
  orbisBlocksList,
  fireResistantPaversList,
  historicalPaversList,
} from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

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
              <Button variant="contained" href="#pavers-quote" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Request Paver Pricing
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          {/* Horizontal Pavers & Orbis */}
          <Grid container spacing={4} sx={{ mb: 8, alignItems: 'start' }}>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                  <Image src="/images/catalog/horizontal-orbis.jpg" alt="Horizontal Glass Block Pavers and Orbis" fill style={{ objectFit: 'contain' }} sizes="520px" />
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 30), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1, mb: 2.5, textTransform: 'uppercase' }}>
                Horizontal Pavers (EU Tested Metric Sizes)
              </Typography>
              <Grid container spacing={1.5} sx={{ mb: 5 }}>
                {horizontalPaversList.map((p, idx) => (
                  <Grid key={`${p.name}-${p.size}-${idx}`} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ p: 1.5, border: `1px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15.5, color: colors.heading }}>{p.name}</Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 600, color: colors.primary }}>{p.size}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 30), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1, mb: 2.5, textTransform: 'uppercase' }}>
                Orbis (Horizontal & Vertical Circular Blocks)
              </Typography>
              <Grid container spacing={1.5}>
                {orbisBlocksList.map((o) => (
                  <Grid key={o.name} size={{ xs: 12, sm: 6 }}>
                    <Box sx={{ p: 1.75, border: `1px solid ${colors.border}`, bgcolor: '#fff' }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 16.5, color: colors.primary }}>{o.name}</Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, color: colors.body }}>{o.note}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>

          {/* Fire Resistant & Historical Pavers */}
          <Grid container spacing={4} sx={{ alignItems: 'start' }}>
            <Grid size={{ xs: 12, lg: 5 }}>
              <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                  <Image src="/images/catalog/horizontal-fire-historical.jpg" alt="Fire Resistant Pavers and Historical Pavers" fill style={{ objectFit: 'contain' }} sizes="520px" />
                </Box>
              </Box>
            </Grid>
            <Grid size={{ xs: 12, lg: 7 }}>
              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 30), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1, mb: 2.5, textTransform: 'uppercase' }}>
                Fire Resistant Pavers (30F, 60F & 90F EU Rated)
              </Typography>
              <Grid container spacing={1.5} sx={{ mb: 5 }}>
                {fireResistantPaversList.map((f) => (
                  <Grid key={f.name} size={{ xs: 12, sm: 6, md: 4 }}>
                    <Box sx={{ p: 1.5, border: `1px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 15, color: colors.heading }}>{f.name}</Typography>
                      <Chip label={f.rating} size="small" sx={{ mt: 0.75, borderRadius: 0, bgcolor: '#fbe9e7', color: '#d84315', fontWeight: 700, fontSize: 10.5 }} />
                    </Box>
                  </Grid>
                ))}
              </Grid>

              <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 30), color: colors.heading, borderBottom: `2px solid ${colors.primary}`, pb: 1, mb: 2.5, textTransform: 'uppercase' }}>
                Historical Pavers (Sidewalk & Vault Light Repair)
              </Typography>
              <Grid container spacing={2}>
                {historicalPaversList.map((h) => (
                  <Grid key={h.name} size={{ xs: 12, sm: 4 }}>
                    <Box sx={{ p: 2, border: `1px solid ${colors.border}`, bgcolor: '#fff' }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 16, color: colors.heading }}>{h.name}</Typography>
                      <Typography sx={{ fontFamily: fonts.ui, fontSize: 12.5, color: colors.primary, fontWeight: 700, mt: 0.5 }}>{h.size}</Typography>
                    </Box>
                  </Grid>
                ))}
              </Grid>
            </Grid>
          </Grid>
        </Section>

        <Section id="pavers-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request Horizontal Pavers & Orbis Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Speak with our specialists for structural walkways, skylights, vault lights, and Orbis projects.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="pavers-orbis-page"
                submitLabel="Send Pavers & Orbis Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Paver / Orbis Model, Size, Quantity)', rows: 4 },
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
