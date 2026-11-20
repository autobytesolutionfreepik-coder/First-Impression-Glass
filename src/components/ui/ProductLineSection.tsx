'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import type { Product } from '@/data/content';
import { colors, fluid, fonts } from '@/theme/tokens';
import { Section } from './Section';
import { CtaButton, SectionTitle, SubCopy } from './Typo';

type Props = {
  id: string;
  title: string;
  intro: string;
  products: Product[];
  /** grey band (Figma Rectangle 29 / 31) or white */
  band?: 'grey' | 'white';
  /** card fill: white (default) or #F3F3F3 (Fancy Patterns) */
  card?: 'white' | 'grey';
  align?: 'center' | 'left';
  /** extra control rendered top-right of a left-aligned header (Imperial series picker) */
  aside?: React.ReactNode;
  /** image sits inside a framed inset (Imperial Line) */
  framedImage?: boolean;
  onViewMore?: () => void;
  ctaHref?: string;
  ctaLabel?: string;
};

export function ProductCard({ p, card, framed, index }: { p: Product; card: 'white' | 'grey'; framed?: boolean; index: number }) {
  return (
    <Box
      component="article"
      sx={{
        bgcolor: card === 'grey' ? colors.surfaceAlt : '#fff',
        border: `1.5px solid ${colors.border}`,
        p: { xs: 2, md: '24.7px' },
        pb: { xs: 3, md: 5 },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        gap: 1.5,
        transition: 'transform .5s cubic-bezier(.2,.8,.2,1), box-shadow .5s',
        '&:hover': { transform: 'translateY(-8px)', boxShadow: '0 24px 48px -16px rgba(4,22,39,.25)' },
        '&:hover .pimg': { transform: 'scale(1.06)' },
      }}
    >
      <Box
        sx={{
          position: 'relative',
          aspectRatio: '343 / 396',
          overflow: 'hidden',
          bgcolor: framed ? '#fff' : '#111',
          border: framed ? '2px solid #F3F3F3' : 'none',
        }}
      >
        <Image
          className="pimg"
          src={p.image}
          alt={p.name}
          fill
          sizes="(min-width:1200px) 22vw, (min-width:600px) 45vw, 92vw"
          style={{ objectFit: 'cover', transition: 'transform 1s cubic-bezier(.2,.8,.2,1)' }}
        />
      </Box>
      <Typography
        variant="h3"
        sx={{ fontSize: fluid(20, 30), lineHeight: 1.27, color: colors.heading, pt: { xs: 1.5, md: '23px' } }}
      >
        {p.name}
      </Typography>
      <Typography sx={{ fontFamily: fonts.ui, fontSize: fluid(14.5, 18), lineHeight: 1.45, color: colors.body }}>{p.text}</Typography>
    </Box>
  );
}

export default function ProductLineSection({
  id, title, intro, products, band = 'grey', card = 'white', align = 'center', aside, framedImage, onViewMore, ctaHref, ctaLabel,
}: Props) {
  const centered = align === 'center';
  return (
    <Section id={id} sx={{ bgcolor: band === 'grey' ? colors.surfaceAlt : '#fff', py: { xs: 7, md: 9.5 } }}>
      <Box
        sx={{
          display: 'flex',
          flexDirection: { xs: 'column', md: centered ? 'column' : 'row' },
          alignItems: centered ? 'center' : { xs: 'flex-start', md: 'flex-end' },
          justifyContent: 'space-between',
          gap: 2,
          textAlign: centered ? 'center' : 'left',
          mb: { xs: 4, md: 7 },
        }}
      >
        <Box sx={{ maxWidth: centered ? 1316 : 760 }}>
          <SectionTitle data-reveal="up">{title}</SectionTitle>
          <SubCopy data-reveal="up" sx={{ mt: 0.5 }}>{intro}</SubCopy>
        </Box>
        {aside}
      </Box>
      <Box
        sx={{
          display: 'grid',
          gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' },
          gap: { xs: 2.5, md: 3, xl: '52px' },
        }}
      >
        {products.map((p, i) => (
          <Box key={p.name} data-reveal="up" sx={{ height: "100%" }}>
            <ProductCard p={p} card={card} framed={framedImage} index={i} />
          </Box>
        ))}
      </Box>
      <Box sx={{ display: 'flex', justifyContent: 'center', mt: { xs: 5, md: 9 } }} data-reveal="up">
        <CtaButton href={onViewMore ? undefined : (ctaHref ?? '#contact')} onClick={onViewMore} sx={{ minWidth: 180 }}>
          {ctaLabel ?? 'View More'}
        </CtaButton>
      </Box>
    </Section>
  );
}
