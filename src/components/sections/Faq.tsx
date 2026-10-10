'use client';
import { useState } from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionDetails from '@mui/material/AccordionDetails';
import AccordionSummary from '@mui/material/AccordionSummary';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import { faqs } from '@/data/content';
import { colors, fluid, fonts } from '@/theme/tokens';
import { Section } from '@/components/ui/Section';
import { Body, SectionTitle } from '@/components/ui/Typo';

function PlusIcon({ open }: { open: boolean }) {
  return (
    <Box sx={{ position: 'relative', width: 25, height: 25 }} aria-hidden>
      <Box sx={{ position: 'absolute', top: 11.25, left: 0, width: 25, height: 2.5, bgcolor: colors.primary }} />
      <Box sx={{ position: 'absolute', left: 11.25, top: 0, width: 2.5, height: 25, bgcolor: colors.primary, transition: 'transform .4s cubic-bezier(.2,.8,.2,1)', transform: open ? 'rotate(90deg) scaleY(0)' : 'none' }} />
    </Box>
  );
}

export default function Faq() {
  const [open, setOpen] = useState<number | false>(false);
  return (
    <Section id="faqs" sx={{ py: { xs: 7, md: 12 } }}>
      <SectionTitle data-reveal="up" color={colors.primaryAlt} sx={{ textAlign: 'center' }}>Frequently Asked Questions</SectionTitle>
      <Box sx={{ maxWidth: 1567, mx: 'auto', mt: { xs: 4, md: 7 }, display: 'grid', gap: 1 }}>
        {faqs.map((f, i) => (
          <Accordion
            key={f.q}
            data-reveal="up"
            disableGutters
            elevation={0}
            expanded={open === i}
            onChange={(_, e) => setOpen(e ? i : false)}
            sx={{ bgcolor: colors.surfaceFaq, '&.Mui-expanded': { bgcolor: '#EDF2FA' }, transition: 'background-color .4s' }}
          >
            <AccordionSummary expandIcon={<PlusIcon open={open === i} />} sx={{ minHeight: 75, px: { xs: 2, md: 2.5 }, '& .MuiAccordionSummary-expandIconWrapper.Mui-expanded': { transform: 'none' } }}>
              <Typography component="h3" sx={{ fontFamily: fonts.heading, fontWeight: 600, fontSize: fluid(14.5, 18), lineHeight: 1.5, textTransform: 'uppercase', color: colors.primary, pr: 2 }}>
                {f.q}
              </Typography>
            </AccordionSummary>
            <AccordionDetails sx={{ px: { xs: 2, md: 2.5 }, pb: 3, pt: 0 }}>
              <Body sx={{ maxWidth: 1200, fontWeight: 400, color: colors.body }}>{f.a}</Body>
            </AccordionDetails>
          </Accordion>
        ))}
      </Box>
    </Section>
  );
}
