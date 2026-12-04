'use client';
import Box from '@mui/material/Box';
import Typography from '@mui/material/Typography';
import Image from 'next/image';
import Link from 'next/link';
import { categories, productsByCategory } from '@/data/products';
import { colors, fluid, fonts, gutter, maxContent } from '@/theme/tokens';

/** Overview of all 12 categories with a cover block and the number of blocks in each. */
export default function ProductsIndex() {
  return (
    <Box component="section" aria-labelledby="all-products" sx={{ px: gutter, pt: { xs: 12, md: 16 }, pb: { xs: 6, md: 10 } }}>
      <Box sx={{ maxWidth: maxContent, mx: 'auto' }}>
        <Typography id="all-products" component="h1" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(30, 52), textTransform: 'uppercase', color: colors.primary }}>
          Glass Block Products
        </Typography>
        <Typography sx={{ mt: 1, maxWidth: 820, fontFamily: fonts.ui, fontSize: fluid(15, 18), color: colors.muted, lineHeight: 1.6 }}>
          Every Seves glass block we stock and supply — 12 collections, {categories.reduce((n, c) => n + productsByCategory(c.id).length, 0)} blocks, shapes and systems.
        </Typography>
        <Box sx={{ mt: { xs: 4, md: 6 }, display: 'grid', gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)', lg: 'repeat(4, 1fr)' }, gap: { xs: 2, md: 3 } }}>
          {categories.map((c) => {
            const items = productsByCategory(c.id);
            const covers = items.filter((_, i) => i % Math.max(1, Math.floor(items.length / 3)) === 0).slice(0, 3);
            return (
              <Box
                key={c.id}
                component={Link}
                href={`${c.route}#${c.anchor}`}
                sx={{
                  display: 'flex',
                  flexDirection: 'column',
                  textDecoration: 'none',
                  color: 'inherit',
                  border: `1.5px solid ${colors.border}`,
                  transition: 'transform .45s cubic-bezier(.2,.8,.2,1), box-shadow .45s',
                  '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 22px 40px -18px rgba(4,22,39,.35)' },
                }}
              >
                <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', bgcolor: colors.surface, p: 1.5, gap: 0.5 }}>
                  {covers.map((p) => (
                    <Box key={p.id} sx={{ position: 'relative', aspectRatio: '1 / 1' }}>
                      <Image src={p.image} alt={p.name} fill sizes="(min-width:1200px) 7vw, 30vw" style={{ objectFit: 'contain' }} />
                    </Box>
                  ))}
                </Box>
                <Box sx={{ p: 2, borderTop: `1px solid ${colors.border}`, flex: 1, bgcolor: colors.surfaceAlt }}>
                  <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '.12em', color: colors.muted }}>
                    {String(c.order).padStart(2, '0')} · {items.length} BLOCKS
                  </Typography>
                  <Typography component="h2" sx={{ mt: 0.5, fontFamily: fonts.heading, fontWeight: 600, fontSize: 21, lineHeight: 1.2, textTransform: 'uppercase', color: colors.heading }}>
                    {c.title}
                  </Typography>
                </Box>
              </Box>
            );
          })}
        </Box>
      </Box>
    </Box>
  );
}
