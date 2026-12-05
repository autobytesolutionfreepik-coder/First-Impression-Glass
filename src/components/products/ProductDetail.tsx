'use client';
import { useRef } from 'react';
import Box from '@mui/material/Box';
import Breadcrumbs from '@mui/material/Breadcrumbs';
import Button from '@mui/material/Button';
import Typography from '@mui/material/Typography';
import Link from 'next/link';
import ViewInArRounded from '@mui/icons-material/ViewInArRounded';
import type { Product } from '@/data/products';
import { categoryById, relatedProducts } from '@/data/products';
import { colors, fluid, fonts, gutter, maxContent } from '@/theme/tokens';
import { gsap, scrollToHash, useGSAP } from '@/lib/gsap';
import Visualizer from '@/components/visualizer/Visualizer';
import ProductCard from './ProductCard';
import ProductMedia from './ProductMedia';
import { quoteHref } from './ProductQuickView';
import ProductSpecs from './ProductSpecs';

/** Full page for one glass block: /product/[slug] — photo, PDF description, all sizes, specs and its own 3D visualizer. */
export default function ProductDetail({ product: p }: { product: Product }) {
  const cat = categoryById[p.category];
  const related = relatedProducts(p, 4);
  const root = useRef<HTMLDivElement>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.from('.pd-in', { y: 28, autoAlpha: 0, duration: 0.9, ease: 'expo.out', stagger: 0.08 });
      });
    },
    { scope: root, dependencies: [p.id] },
  );

  return (
    <Box ref={root} sx={{ pt: { xs: 12, md: 16 }, pb: { xs: 6, md: 10 } }}>
      <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter, boxSizing: 'content-box' }}>
        <Breadcrumbs aria-label="Breadcrumb" className="pd-in" sx={{ fontFamily: fonts.ui, fontSize: 14, '& a': { color: colors.body, textDecoration: 'none', '&:hover': { color: colors.primary } } }}>
          <Link href="/">Home</Link>
          <Link href="/products">Products</Link>
          <Link href={`${cat.route}#${cat.anchor}`}>{cat.shortTitle}</Link>
          <Typography sx={{ fontFamily: fonts.ui, fontSize: 14, color: colors.heading }}>{p.name}</Typography>
        </Breadcrumbs>

        <Box sx={{ mt: { xs: 3, md: 5 }, display: 'grid', gridTemplateColumns: { xs: '1fr', md: 'minmax(0, 0.95fr) minmax(0, 1.05fr)' }, gap: { xs: 4, md: 7 }, alignItems: 'start' }}>
          <Box className="pd-in" sx={{ position: { md: 'sticky' }, top: { md: 120 } }}>
            <ProductMedia product={p} priority />
          </Box>
          <Box>
            <Typography className="pd-in" sx={{ fontFamily: fonts.ui, fontSize: 13, fontWeight: 700, letterSpacing: '.14em', textTransform: 'uppercase', color: colors.primary }}>
              {cat.title} · {p.group}
            </Typography>
            <Typography className="pd-in" component="h1" sx={{ mt: 1, fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(30, 52), lineHeight: 1.08, textTransform: 'uppercase', color: colors.heading }}>
              {p.name}
            </Typography>
            {p.tagline && <Typography className="pd-in" sx={{ mt: 1.5, fontFamily: fonts.body, fontWeight: 600, fontSize: 17 }}>{p.tagline}</Typography>}
            {p.description && (
              <Typography className="pd-in" sx={{ mt: 2, fontFamily: fonts.body, fontWeight: 300, fontSize: fluid(15.5, 18), lineHeight: 1.7, color: colors.body }}>{p.description}</Typography>
            )}
            <Box className="pd-in" sx={{ mt: 3 }}>
              <ProductSpecs product={p} />
            </Box>
            <Box className="pd-in" sx={{ mt: 4, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Button variant="contained" href={quoteHref(p)} sx={{ minHeight: 52, px: 4 }}>Get a Quote</Button>
              <Button
                variant="outlined"
                href="#visualizer"
                onClick={(e: React.MouseEvent) => { e.preventDefault(); scrollToHash('#visualizer'); }}
                startIcon={<ViewInArRounded />}
                sx={{ minHeight: 52, px: 4 }}
              >
                View in 3D Visualizer
              </Button>
              <Button variant="text" component={Link} href={`${cat.route}#${cat.anchor}`} sx={{ minHeight: 52, px: 2 }}>
                All {cat.shortTitle} Blocks
              </Button>
            </Box>
          </Box>
        </Box>
      </Box>

      {/* this block on a real 3D wall — same category, block pre-selected */}
      <Box sx={{ mt: { xs: 8, md: 12 } }}>
        <Visualizer only={[p.category]} initialSlug={p.slug} id="visualizer" />
      </Box>
      <Box sx={{ maxWidth: maxContent, mx: 'auto', px: gutter, boxSizing: 'content-box' }}>
        {related.length > 0 && (
          <Box component="section" aria-labelledby="related-title" sx={{ mt: { xs: 8, md: 12 } }}>
            <Typography id="related-title" component="h2" sx={{ fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(22, 32), textTransform: 'uppercase', color: colors.primary }}>
              More from {p.group}
            </Typography>
            <Box sx={{ mt: 3, display: 'grid', gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))' }, gap: { xs: 1.25, md: 2.5 } }}>
              {related.map((r) => <ProductCard key={r.id} product={r} />)}
            </Box>
          </Box>
        )}
      </Box>
    </Box>
  );
}
