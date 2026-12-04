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
import ProductCatalog from '@/components/products/ProductCatalog';
import { Section } from '@/components/ui/Section';
import { SectionTitle, SubCopy } from '@/components/ui/Typo';
import { decoblocInfo } from '@/data/specialtyLines';
import { company } from '@/data/content';
import { colors, fluid, fonts, gutter, maxContent } from '@/theme/tokens';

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

        <ProductCatalog category="decobloc" band="grey" hideIntro />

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
