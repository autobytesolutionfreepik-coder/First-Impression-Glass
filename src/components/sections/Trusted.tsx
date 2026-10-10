'use client';
import Box from '@mui/material/Box';
import Image from 'next/image';
import { company, trusted } from '@/data/content';
import { Section } from '@/components/ui/Section';
import { Body, CtaButton, Eyebrow, SectionTitle } from '@/components/ui/Typo';

export default function Trusted() {
  return (
    <Section id="about" sx={{ py: { xs: 7, md: 10 } }}>
      <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', md: '1fr 1fr', xl: '772px 838px' }, justifyContent: 'space-between', gap: { xs: 4, md: 6 }, alignItems: 'center' }}>
        <Box>
          <Eyebrow data-reveal="up">{trusted.eyebrow}</Eyebrow>
          <SectionTitle data-reveal="up" sx={{ mt: 0.5 }}>{trusted.title}</SectionTitle>
          {trusted.paragraphs.map((p) => (
            <Body data-reveal="up" key={p.slice(0, 12)} sx={{ mt: 2.5 }}>{p}</Body>
          ))}
          <Box data-reveal="up" sx={{ mt: 3.5 }}>
            <CtaButton href={company.phoneHref}>{trusted.cta}</CtaButton>
          </Box>
        </Box>
        <Box data-reveal="right" sx={{ position: 'relative', aspectRatio: '838 / 503', overflow: 'hidden', boxShadow: '0 30px 60px -30px rgba(0,0,0,.35)' }}>
          <Box data-parallax="10" sx={{ position: 'absolute', inset: '-8% 0' }}>
            <Image src={trusted.image.src} alt={trusted.image.alt} fill sizes="(min-width:900px) 45vw, 100vw" style={{ objectFit: 'cover' }} />
          </Box>
        </Box>
      </Box>
    </Section>
  );
}
