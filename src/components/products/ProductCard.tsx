'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import ViewInArRounded from '@mui/icons-material/ViewInArRounded';
import Image from 'next/image';
import Link from 'next/link';
import type { Product } from '@/data/products';
import { productHref, visualizerHref } from '@/data/products';
import { colors, fonts } from '@/theme/tokens';

type Props = { product: Product };

/** One glass block tile: square photo, collection, name, size. Opens the block's own page; footer link jumps to its 3D visualizer. */
export default function ProductCard({ product: p }: Props) {
  const badge = p.interiorOnly ? 'Interior' : p.fireRating ? `${p.fireRating.replace(' (UL-9 / NFPA 257)', '')} fire` : null;
  return (
    <Box
      component="article"
      className="pc-card"
      sx={{
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        bgcolor: colors.surface,
        border: `1.5px solid ${colors.border}`,
        transition: 'transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s, border-color .3s',
        '&:hover, &:focus-within': {
          transform: 'translateY(-6px)',
          boxShadow: '0 22px 40px -18px rgba(4,22,39,.35)',
          borderColor: colors.primary,
        },
        '&:hover .pc-img': { transform: 'scale(1.06)' },
      }}
    >
      <Box
        component={Link}
        href={productHref(p)}
        aria-label={`${p.name} — sizes, description and details`}
        sx={{ display: 'flex', flexDirection: 'column', alignItems: 'stretch', textAlign: 'left', flex: 1, color: 'inherit', textDecoration: 'none', '&:focus-visible': { outline: `3px solid ${colors.primary}`, outlineOffset: -3 } }}
      >
        <Box sx={{ position: 'relative', aspectRatio: '1 / 1', overflow: 'hidden', bgcolor: colors.surface }}>
          <Image
            className="pc-img"
            src={p.image}
            alt={`${p.name} glass block`}
            fill
            quality={90}
            sizes="(min-width:1536px) 18vw, (min-width:900px) 24vw, (min-width:600px) 32vw, 48vw"
            style={{ objectFit: 'contain', transition: 'transform .8s cubic-bezier(.2,.8,.2,1)' }}
          />
          {badge && (
            <Box
              sx={{
                position: 'absolute',
                top: 8,
                left: 8,
                px: 0.9,
                py: 0.25,
                bgcolor: p.interiorOnly ? colors.heading : colors.primary,
                color: colors.surface,
                fontFamily: fonts.ui,
                fontSize: 10.5,
                fontWeight: 700,
                letterSpacing: '.06em',
                textTransform: 'uppercase',
              }}
            >
              {badge}
            </Box>
          )}
        </Box>
        <Box sx={{ p: { xs: 1.25, md: 1.75 }, pt: { xs: 1, md: 1.25 }, borderTop: `1px solid ${colors.border}`, flex: 1, width: '100%' }}>
          <Typography
            sx={{ fontFamily: fonts.ui, fontSize: { xs: 10.5, md: 11.5 }, fontWeight: 600, letterSpacing: '.08em', textTransform: 'uppercase', color: colors.muted, lineHeight: 1.4 }}
            noWrap
          >
            {p.group}
          </Typography>
          <Typography
            component="h3"
            sx={{ mt: 0.4, fontFamily: fonts.heading, fontWeight: 500, fontSize: { xs: 15, md: 18 }, lineHeight: 1.25, color: colors.heading, textTransform: 'uppercase' }}
          >
            {p.name}
          </Typography>
          {p.sizes?.[0] && (
            <Typography sx={{ mt: 0.6, fontFamily: fonts.ui, fontSize: { xs: 12, md: 13 }, color: colors.body, lineHeight: 1.4 }}>
              {p.sizes.length > 2 ? `${p.sizes.length} sizes · ${p.sizes[0]} – ${p.sizes[p.sizes.length - 1]}` : p.sizes.join(' | ')}
            </Typography>
          )}
        </Box>
      </Box>
      <Box
        component={Link}
        href={visualizerHref(p)}
        aria-label={`View ${p.name} in the 3D visualizer`}
        sx={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          gap: 0.75,
          minHeight: 44,
          borderTop: `1px solid ${colors.border}`,
          color: colors.primary,
          textDecoration: 'none',
          fontFamily: fonts.ui,
          fontWeight: 700,
          fontSize: { xs: 12, md: 13 },
          transition: 'background-color .3s, color .3s',
          '&:hover': { bgcolor: colors.primary, color: colors.surface },
        }}
      >
        <ViewInArRounded sx={{ fontSize: 18 }} />
        View in 3D
      </Box>
    </Box>
  );
}
