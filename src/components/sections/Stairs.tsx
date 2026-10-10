'use client';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { stairs } from '@/data/content';
import { gutter, maxContent } from '@/theme/tokens';
import { Body, CtaButton, Eyebrow, SectionTitle } from '@/components/ui/Typo';

export default function Stairs() {
  return (
    <Box component="section" id="stairs" sx={{ position: 'relative', overflow: 'hidden', minHeight: { xs: 560, md: 597 }, display: 'flex', alignItems: 'center', px: gutter, py: { xs: 6, md: 11 } }}>
      <Box data-parallax="14" sx={{ position: 'absolute', inset: '-10% 0' }}>
        <Image src={stairs.image.src} alt={stairs.image.alt} fill sizes="100vw" style={{ objectFit: 'cover', objectPosition: '30% 50%' }} />
      </Box>
      <Box aria-hidden sx={{ position: 'absolute', inset: 0, bgcolor: 'rgba(0,0,0,0.5)' }} />
      <Box sx={{ position: 'relative', width: '100%', maxWidth: maxContent + 100, mx: 'auto' }}>
        <Box data-reveal="left" sx={{ bgcolor: 'rgba(6,6,6,0.55)', backdropFilter: 'blur(4px)', color: '#fff', p: { xs: 3, md: '44px 50px 40px' }, maxWidth: 1067 }}>
          <Eyebrow sx={{ fontWeight: 400 }}>{stairs.eyebrow}</Eyebrow>
          <SectionTitle color="#fff" sx={{ mt: 0.5 }}>{stairs.title}</SectionTitle>
          {stairs.paragraphs.map((p) => (
            <Body key={p.slice(0, 10)} sx={{ mt: 2, fontWeight: 400 }}>{p}</Body>
          ))}
          <CtaButton
            href="#contact"
            variant="outlined"
            sx={{ mt: 3, color: '#fff', borderColor: '#fff', minWidth: 200, '&:hover': { bgcolor: '#fff', color: '#000', borderColor: '#fff' } }}
          >
            {stairs.cta}
          </CtaButton>
        </Box>
      </Box>
    </Box>
  );
}
