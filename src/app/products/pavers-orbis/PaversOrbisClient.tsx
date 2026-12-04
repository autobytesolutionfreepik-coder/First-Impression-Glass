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
import ProductCatalog from '@/components/products/ProductCatalog';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import {
  horizontalPaversOverview,
} from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent } from '@/theme/tokens';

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

        <ProductCatalog category="pavers-orbis" band="grey" hideIntro />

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
