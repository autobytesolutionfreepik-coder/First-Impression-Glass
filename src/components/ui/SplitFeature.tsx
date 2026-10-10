'use client';
import Box from '@mui/material/Box';
import Image from 'next/image';
import type { Split } from '@/data/content';
import { colors, gutter, maxContent, shadows } from '@/theme/tokens';
import { Body, CtaButton, Eyebrow, SectionTitle } from './Typo';

/**
 * Figma pattern: full-bleed 918×560 photo on one side, a white shadowed
 * text card overlapping it from the other side.
 */
export default function SplitFeature({ s }: { s: Split }) {
  const imgLeft = s.imageSide === 'left';
  return (
    <Box component="section" id={s.id} sx={{ position: 'relative', py: { xs: 5, md: 6 }, overflow: 'hidden' }}>
      <Box
        sx={{
          maxWidth: { md: 1920 },
          mx: 'auto',
          display: 'grid',
          alignItems: 'center',
          gridTemplateColumns: { xs: '1fr', md: imgLeft ? '47.8% 1fr' : '1fr 47.8%' },
        }}
      >
        {/* Image */}
        <Box
          data-reveal={imgLeft ? 'left' : 'right'}
          sx={{
            position: 'relative',
            order: { xs: 0, md: imgLeft ? 0 : 1 },
            aspectRatio: { xs: '16 / 10', md: '918 / 560' },
            overflow: 'hidden',
            mx: { xs: gutter, md: 0 },
          }}
        >
          <Box data-parallax="10" sx={{ position: 'absolute', inset: '-8% 0' }}>
            <Image src={s.image.src} alt={s.image.alt} fill sizes="(min-width:900px) 48vw, 100vw" style={{ objectFit: 'cover' }} />
          </Box>
        </Box>
        {/* Card */}
        <Box
          sx={{
            order: { xs: 1, md: imgLeft ? 1 : 0 },
            position: 'relative',
            zIndex: 1,
            px: { xs: gutter, md: 0 },
            mt: { xs: -4, md: 0 },
            ml: { md: imgLeft ? '-2.2%' : `max(calc((100vw - ${maxContent}px) / 2), 96px)` },
            mr: { md: imgLeft ? `max(calc((100vw - ${maxContent}px) / 2), 86px)` : '-2.2%' },
          }}
        >
          <Box
            data-reveal={imgLeft ? 'right' : 'left'}
            sx={{
              bgcolor: '#fff',
              boxShadow: shadows.card,
              p: { xs: 3, sm: 4, lg: '44px 52px 48px' },
              maxWidth: { md: 960 },
            }}
          >
            <Eyebrow>{s.eyebrow}</Eyebrow>
            <SectionTitle sx={{ mt: 0.3 }}>{s.title}</SectionTitle>
            {s.paragraphs.map((p) => (
              <Body key={p.slice(0, 20)} sx={{ mt: 1.5, color: colors.ink }}>
                {p}
              </Body>
            ))}
            <CtaButton href={s.ctaHref} sx={{ mt: { xs: 3, md: 4 } }}>
              {s.cta}
            </CtaButton>
          </Box>
        </Box>
      </Box>
    </Box>
  );
}
