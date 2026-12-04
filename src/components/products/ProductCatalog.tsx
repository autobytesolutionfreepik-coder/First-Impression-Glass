'use client';
import { useMemo, useRef, useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Chip from '@mui/material/Chip';
import InputAdornment from '@mui/material/InputAdornment';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import SearchRounded from '@mui/icons-material/SearchRounded';
import { categoryById, groupsOf, productsByCategory, type CategoryId, type Product } from '@/data/products';
import { colors, fluid, fonts, gutter, maxContent } from '@/theme/tokens';
import { gsap, useGSAP } from '@/lib/gsap';
import ProductCard from './ProductCard';
import ProductQuickView from './ProductQuickView';

type Props = {
  category: CategoryId;
  /** grey band behind the section */
  band?: 'white' | 'grey';
  /** hide the intro paragraph when the page already shows one */
  hideIntro?: boolean;
};

/**
 * Full product grid for one category: collection filter chips, search,
 * every block as its own card, and a quick-view dialog.
 */
export default function ProductCatalog({ category, band = 'white', hideIntro }: Props) {
  const cat = categoryById[category];
  const all = useMemo(() => productsByCategory(category), [category]);
  const groups = useMemo(() => groupsOf(category), [category]);
  const [group, setGroup] = useState<string>('All');
  const [query, setQuery] = useState('');
  const [open, setOpen] = useState<Product | null>(null);
  const root = useRef<HTMLElement>(null);

  const list = useMemo(() => {
    const q = query.trim().toLowerCase();
    return all.filter(
      (p) =>
        (group === 'All' || p.group === group) &&
        (!q || `${p.name} ${p.group} ${p.color ?? ''} ${(p.sizes ?? []).join(' ')}`.toLowerCase().includes(q)),
    );
  }, [all, group, query]);

  // re-animate the grid whenever the visible set changes
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add('(prefers-reduced-motion: no-preference)', () => {
        gsap.fromTo('.pc-card', { y: 24, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.6, ease: 'power3.out', stagger: { each: 0.025, from: 'start' }, overwrite: true });
      });
    },
    { scope: root, dependencies: [group, query, category] },
  );

  const chip = (g: string) => {
    const count = g === 'All' ? all.length : all.filter((p) => p.group === g).length;
    const active = g === group;
    return (
      <ButtonBase
        key={g}
        role="tab"
        aria-selected={active}
        onClick={() => setGroup(g)}
        sx={{
          flexShrink: 0,
          minHeight: 44,
          px: 1.75,
          gap: 1,
          border: `1.5px solid ${colors.primary}`,
          bgcolor: active ? colors.primary : colors.surface,
          color: active ? colors.surface : colors.primary,
          fontFamily: fonts.body,
          fontWeight: 700,
          fontSize: 14,
          whiteSpace: 'nowrap',
          transition: 'background-color .3s, color .3s',
          '&:hover': { bgcolor: active ? colors.primaryDark : 'rgba(0,74,173,.06)' },
        }}
      >
        {g}
        <Box component="span" sx={{ fontFamily: fonts.ui, fontSize: 12, fontWeight: 600, opacity: 0.75 }}>{count}</Box>
      </ButtonBase>
    );
  };

  return (
    <Box
      component="section"
      ref={root}
      id={cat.anchor}
      aria-labelledby={`${cat.anchor}-title`}
      sx={{ px: gutter, py: { xs: 6, md: 9 }, bgcolor: band === 'grey' ? colors.surfaceAlt : colors.surface, scrollMarginTop: 96 }}
    >
      <Box sx={{ maxWidth: maxContent, mx: 'auto' }}>
        <Box sx={{ display: 'flex', flexDirection: { xs: 'column', lg: 'row' }, justifyContent: 'space-between', alignItems: { lg: 'flex-end' }, gap: 3 }}>
          <Box sx={{ maxWidth: 980 }}>
            <Typography sx={{ fontFamily: fonts.body, fontWeight: 300, fontSize: fluid(12, 16), letterSpacing: '.2em', textTransform: 'uppercase' }}>
              {String(cat.order).padStart(2, '0')} · Seves Glass Block
            </Typography>
            <Typography id={`${cat.anchor}-title`} component="h2" sx={{ mt: 0.5, fontFamily: fonts.heading, fontWeight: 700, fontSize: fluid(26, 40), lineHeight: 1.25, textTransform: 'uppercase', color: colors.primary }}>
              {cat.title}
            </Typography>
            {!hideIntro && (
              <Typography sx={{ mt: 1.25, fontFamily: fonts.ui, fontSize: fluid(14.5, 17), lineHeight: 1.6, color: colors.muted }}>{cat.intro}</Typography>
            )}
            {(cat.options || cat.highlights) && (
              <Box sx={{ mt: 2, display: 'flex', flexWrap: 'wrap', gap: 0.75, alignItems: 'center' }}>
                {cat.options && (
                  <Typography component="span" sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.label, mr: 0.5 }}>Options may include:</Typography>
                )}
                {[...(cat.options ?? []), ...(cat.highlights ?? [])].map((o) => (
                  <Chip key={o} label={o} size="small" sx={{ borderRadius: 0, bgcolor: colors.surfaceAlt, fontFamily: fonts.ui, fontWeight: 500, height: 'auto', '& .MuiChip-label': { py: 0.5, whiteSpace: 'normal' } }} />
                ))}
              </Box>
            )}
          </Box>
          <TextField
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={`Search ${all.length} blocks`}
            size="small"
            slotProps={{
              htmlInput: { 'aria-label': `Search ${cat.shortTitle} blocks` },
              input: { startAdornment: <InputAdornment position="start"><SearchRounded /></InputAdornment> },
            }}
            sx={{ width: { xs: '100%', lg: 340 }, flexShrink: 0, bgcolor: colors.surface, '& input': { fontSize: 16, fontFamily: fonts.ui, py: 1.4 } }}
          />
        </Box>

        {groups.length > 1 && (
          <Box
            role="tablist"
            aria-label={`${cat.shortTitle} collections`}
            sx={{
              mt: { xs: 3, md: 4 },
              display: 'flex',
              gap: 1,
              flexWrap: { xs: 'nowrap', md: 'wrap' },
              overflowX: { xs: 'auto', md: 'visible' },
              mx: { xs: `calc(-1 * ${gutter})`, md: 0 },
              px: { xs: gutter, md: 0 },
              pb: { xs: 0.5, md: 0 },
              scrollbarWidth: 'none',
              '&::-webkit-scrollbar': { display: 'none' },
            }}
          >
            {['All', ...groups].map(chip)}
          </Box>
        )}

        <Typography aria-live="polite" sx={{ mt: 2.5, fontFamily: fonts.ui, fontSize: 13.5, color: colors.label }}>
          Showing {list.length} of {all.length} blocks
        </Typography>

        <Box
          sx={{
            mt: 1.5,
            display: 'grid',
            gridTemplateColumns: { xs: 'repeat(2, minmax(0, 1fr))', sm: 'repeat(3, minmax(0, 1fr))', md: 'repeat(4, minmax(0, 1fr))', xl: 'repeat(5, minmax(0, 1fr))' },
            gap: { xs: 1.25, sm: 2, md: 2.5 },
          }}
        >
          {list.map((p) => (
            <ProductCard key={p.id} product={p} onOpen={setOpen} />
          ))}
        </Box>
        {list.length === 0 && (
          <Typography sx={{ py: 6, textAlign: 'center', fontFamily: fonts.ui, color: colors.muted }}>No blocks match “{query}”.</Typography>
        )}

        {cat.notes?.map((n) => (
          <Typography key={n} sx={{ mt: 2.5, fontFamily: fonts.ui, fontSize: 13, color: colors.label, lineHeight: 1.55 }}>* {n}</Typography>
        ))}
      </Box>
      <ProductQuickView product={open} onClose={() => setOpen(null)} />
    </Box>
  );
}
