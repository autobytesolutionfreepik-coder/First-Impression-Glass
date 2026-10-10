'use client';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { contact } from '@/data/content';
import { colors } from '@/theme/tokens';
import { Section } from '@/components/ui/Section';
import { Body, SectionTitle } from '@/components/ui/Typo';
import LeadForm from '@/components/ui/LeadForm';

export default function Contact() {
  return (
    <Section id="contact" sx={{ bgcolor: colors.surfaceAlt, py: { xs: 7, md: 9.5 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' }, gap: { xs: 4, md: '38px' }, alignItems: 'stretch' }}>
        <Box data-reveal="left" sx={{ p: { md: '23px 25px' } }}>
          <SectionTitle sx={{ px: { md: 1.5 } }}>{contact.title}</SectionTitle>
          <Body sx={{ maxWidth: 420, px: { md: 1.5 }, mt: 0.5 }}>{contact.intro}</Body>
          <Box sx={{ mt: 3, px: { md: 1.5 } }}>
            <LeadForm
              look="outlined"
              source="contact"
              submitLabel="Submit"
              fields={[
                { name: 'name', label: 'Full Name' },
                { name: 'email', label: 'Email', half: true },
                { name: 'phone', label: 'Phone', half: true },
                { name: 'message', label: 'Message', rows: 3 },
              ]}
            />
          </Box>
        </Box>
        <Box data-reveal="right" sx={{ position: 'relative', minHeight: { xs: 280, md: 506 }, overflow: 'hidden' }}>
          <Box data-parallax="10" sx={{ position: 'absolute', inset: '-8% 0' }}>
            <Image src={contact.image.src} alt={contact.image.alt} fill sizes="(min-width:900px) 50vw, 100vw" style={{ objectFit: 'cover' }} />
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
