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
import ShieldOutlined from '@mui/icons-material/ShieldOutlined';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import LeadForm from '@/components/ui/LeadForm';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import { lightWiseSystems } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent, shadows } from '@/theme/tokens';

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
              <Link href="/#lightwise-systems" style={{ color: '#90caf9', textDecoration: 'none' }}>Products</Link>
              <span>/</span>
              <Typography component="span" sx={{ color: '#fff', fontWeight: 600, fontSize: 13 }}>LightWise® Systems</Typography>
            </Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: '#64B5F6', mb: 1.5 }}>
              SEVES LIGHTWISE® ARCHITECTURAL SYSTEMS
            </Typography>
            <Typography variant="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(32, 56), lineHeight: 1.08, textTransform: 'uppercase' }}>
              Hurricane, Tornado & Blast-Resistant Glass Block
            </Typography>
            <Typography sx={{ mt: 2.5, fontFamily: fonts.body, fontSize: fluid(15.5, 20), lineHeight: 1.5, color: 'rgba(255,255,255,0.85)', maxWidth: 880 }}>
              Pre-assembled, code-certified architectural glass block window and panel systems engineered for coastal hurricane zones, 250 MPH tornado safe rooms, and GSA/DOD blast protection.
            </Typography>
            <Box sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 2 }}>
              <Button variant="contained" href="#lightwise-quote" sx={{ bgcolor: '#004AAD', color: '#fff', px: 3.5, py: 1.5, fontFamily: fonts.ui, fontWeight: 700, borderRadius: 0 }}>
                Request Engineering Quote
              </Button>
              <Button variant="text" href={company.phoneHref} startIcon={<PhoneInTalkRounded sx={{ color: '#64B5F6' }} />} sx={{ color: '#fff', fontFamily: fonts.ui, fontWeight: 600 }}>
                Call {company.phone}
              </Button>
            </Box>
          </Box>
        </Box>

        <Section sx={{ bgcolor: '#fff', py: { xs: 6, md: 9 } }}>
          <Box sx={{ display: 'grid', gap: 8 }}>
            {lightWiseSystems.map((sys) => (
              <Box key={sys.id} id={sys.id} sx={{ pb: 6, borderBottom: `1px solid ${colors.border}` }}>
                <Box sx={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', gap: 2, mb: 2 }}>
                  <Box>
                    <Typography variant="h2" sx={{ fontFamily: fonts.heading, fontSize: fluid(24, 34), color: colors.heading, textTransform: 'uppercase' }}>
                      {sys.title}
                    </Typography>
                    <Typography sx={{ fontFamily: fonts.heading, fontSize: 18, color: colors.primary, fontWeight: 600 }}>
                      {sys.tagline}
                    </Typography>
                  </Box>
                  <Chip icon={<ShieldOutlined sx={{ fontSize: 16 }} />} label="Factory Assembled · Code Approved" sx={{ bgcolor: 'rgba(0,74,173,.08)', color: colors.primary, borderRadius: 0, fontWeight: 700 }} />
                </Box>

                <Typography sx={{ fontFamily: fonts.body, fontSize: 15, color: colors.body, lineHeight: 1.6, mb: 3, maxWidth: 960 }}>
                  {sys.summary}
                </Typography>

                <Grid container spacing={3} sx={{ mb: 4 }}>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ p: 2.5, bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, height: '100%' }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 17, color: colors.heading, mb: 1.5 }}>
                        Code Approvals & Standards
                      </Typography>
                      <Box sx={{ display: 'grid', gap: 1 }}>
                        {sys.approvals.map((a) => (
                          <Box key={a} sx={{ display: 'flex', gap: 1, alignItems: 'flex-start' }}>
                            <CheckCircleRounded sx={{ fontSize: 16, color: colors.primary, mt: '2px', flexShrink: 0 }} />
                            <Typography sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.body }}>{a}</Typography>
                          </Box>
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ p: 2.5, bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, height: '100%' }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 17, color: colors.heading, mb: 1.5 }}>
                        Performance & Patterns
                      </Typography>
                      <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75, mb: 2 }}>
                        {sys.patterns.map((p) => (
                          <Chip key={p} label={p} size="small" sx={{ borderRadius: 0, bgcolor: '#fff', border: `1px solid ${colors.border}`, fontFamily: fonts.ui, fontWeight: 700 }} />
                        ))}
                      </Box>
                      <Box sx={{ display: 'grid', gap: 0.75 }}>
                        {sys.ratings.map((r) => (
                          <Typography key={r} sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 600, color: colors.heading }}>• {r}</Typography>
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                  <Grid size={{ xs: 12, md: 4 }}>
                    <Box sx={{ p: 2.5, bgcolor: colors.surfaceAlt, border: `1px solid ${colors.border}`, height: '100%' }}>
                      <Typography sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: 17, color: colors.heading, mb: 1.5 }}>
                        System Features
                      </Typography>
                      <Box sx={{ display: 'grid', gap: 1 }}>
                        {sys.features.map((f) => (
                          <Typography key={f} sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.body }}>• {f}</Typography>
                        ))}
                      </Box>
                    </Box>
                  </Grid>
                </Grid>

                <Grid container spacing={3}>
                  {sys.images.map((src, idx) => (
                    <Grid key={src} size={{ xs: 12, md: 6 }}>
                      <Box sx={{ p: 2, border: `1.5px solid ${colors.border}`, bgcolor: colors.surfaceAlt }}>
                        <Box sx={{ position: 'relative', width: '100%', aspectRatio: '560 / 690', bgcolor: '#fff' }}>
                          <Image src={src} alt={`${sys.title} specification sheet ${idx + 1}`} fill style={{ objectFit: 'contain' }} sizes="560px" />
                        </Box>
                      </Box>
                    </Grid>
                  ))}
                </Grid>
              </Box>
            ))}
          </Box>
        </Section>

        <Section id="lightwise-quote" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 10 } }}>
          <Container maxWidth="md">
            <Box sx={{ textAlign: 'center', mb: 4 }}>
              <SectionTitle>Request LightWise® Architectural Systems Pricing</SectionTitle>
              <SubCopy sx={{ mt: 0.5 }}>Speak with our Red Oak, TX team for Hurricane, Tornado (FEMA 361), and Blast-Resistant pre-assembled panels.</SubCopy>
            </Box>
            <Paper sx={{ p: { xs: 3, md: 5 }, borderRadius: 0, boxShadow: shadows.card }}>
              <LeadForm
                look="outlined"
                source="lightwise-systems-page"
                submitLabel="Send LightWise® Inquiry"
                fullWidthSubmit
                fields={[
                  { name: 'name', label: 'Full Name' },
                  { name: 'email', label: 'Email Address', half: true },
                  { name: 'phone', label: 'Phone Number', half: true },
                  { name: 'message', label: 'Project Details (Hurricane / Tornado / Blast, Panel Size, Pattern)', rows: 4 },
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
