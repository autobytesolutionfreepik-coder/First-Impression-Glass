'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import useMediaQuery from '@mui/material/useMediaQuery';
import CloseRounded from '@mui/icons-material/CloseRounded';
import ArrowForwardRounded from '@mui/icons-material/ArrowForwardRounded';
import ViewInArRounded from '@mui/icons-material/ViewInArRounded';
import Link from 'next/link';
import type { Product } from '@/data/products';
import { categoryById, productHref, visualizerHref } from '@/data/products';
import { colors, fonts } from '@/theme/tokens';
import ProductMedia from './ProductMedia';
import ProductSpecs from './ProductSpecs';

export function quoteHref(p: Product) {
  return `/?product=${encodeURIComponent(p.name)}#contact`;
}

type Props = { product: Product | null; onClose: () => void };

/** Fast look at one block without leaving the category page. */
export default function ProductQuickView({ product: p, onClose }: Props) {
  const mobile = useMediaQuery('(max-width:599px)');
  return (
    <Dialog
      open={Boolean(p)}
      onClose={onClose}
      fullScreen={mobile}
      maxWidth="md"
      fullWidth
      aria-labelledby="qv-title"
      slotProps={{ paper: { sx: { borderRadius: 0 } } }}
    >
      {p && (
        <Box sx={{ position: 'relative', display: 'grid', gridTemplateColumns: { xs: '1fr', md: '0.9fr 1.1fr' }, gap: { xs: 2.5, md: 4 }, p: { xs: 2, sm: 3, md: 4 } }}>
          <IconButton aria-label="Close" onClick={onClose} sx={{ position: 'absolute', top: 8, right: 8, zIndex: 1, width: 44, height: 44 }}>
            <CloseRounded />
          </IconButton>
          <ProductMedia product={p} />
          <Box>
            <Typography sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '.12em', textTransform: 'uppercase', color: colors.primary, pr: 5 }}>
              {categoryById[p.category].shortTitle} · {p.group}
            </Typography>
            <Typography id="qv-title" component="h2" sx={{ mt: 0.75, fontFamily: fonts.heading, fontWeight: 700, fontSize: { xs: 24, md: 30 }, lineHeight: 1.15, textTransform: 'uppercase', color: colors.heading }}>
              {p.name}
            </Typography>
            {p.tagline && <Typography sx={{ mt: 1, fontFamily: fonts.body, fontWeight: 600, fontSize: 15 }}>{p.tagline}</Typography>}
            {p.description && <Typography sx={{ mt: 1.5, fontFamily: fonts.body, fontWeight: 300, fontSize: 15.5, lineHeight: 1.65, color: colors.body }}>{p.description}</Typography>}
            <Box sx={{ mt: 2 }}>
              <ProductSpecs product={p} />
            </Box>
            <Box sx={{ mt: 3, display: 'flex', flexWrap: 'wrap', gap: 1.5 }}>
              <Button variant="contained" href={quoteHref(p)} sx={{ minHeight: 48, px: 3 }}>
                Get a Quote
              </Button>
              <Button component={Link} href={visualizerHref(p)} variant="outlined" startIcon={<ViewInArRounded />} sx={{ minHeight: 48, px: 3 }}>
                View in 3D
              </Button>
              <Button component={Link} href={productHref(p)} variant="text" endIcon={<ArrowForwardRounded />} sx={{ minHeight: 48, px: 2 }}>
                Full Details
              </Button>
            </Box>
          </Box>
        </Box>
      )}
    </Dialog>
  );
}
