import Box from '@mui/material/Box';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import type { Product } from '@/data/products';
import { frameColors } from '@/data/products';
import { colors, fonts } from '@/theme/tokens';

const labelSx = { fontFamily: fonts.ui, fontSize: 12, fontWeight: 700, letterSpacing: '.1em', textTransform: 'uppercase', color: colors.muted } as const;
const valueSx = { fontFamily: fonts.ui, fontSize: 15, color: colors.heading, lineHeight: 1.5 } as const;

function Row({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <Box sx={{ display: 'grid', gridTemplateColumns: { xs: '1fr', sm: '150px 1fr' }, gap: { xs: 0.4, sm: 2 }, py: 1.4, borderBottom: `1px solid ${colors.border}` }}>
      <Typography component="dt" sx={labelSx}>{label}</Typography>
      <Box component="dd" sx={{ m: 0, ...valueSx }}>{children}</Box>
    </Box>
  );
}

function ChipList({ items, strong }: { items: string[]; strong?: boolean }) {
  return (
    <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.75 }}>
      {items.map((s) => (
        <Chip
          key={s}
          label={s}
          size="small"
          sx={{
            borderRadius: 0,
            fontFamily: fonts.ui,
            fontWeight: strong ? 600 : 500,
            bgcolor: strong ? colors.primary : colors.surfaceAlt,
            color: strong ? colors.surface : colors.heading,
            height: 'auto',
            '& .MuiChip-label': { py: 0.5, whiteSpace: 'normal' },
          }}
        />
      ))}
    </Box>
  );
}

/** Spec sheet shared by the quick view and the product page. */
export default function ProductSpecs({ product: p }: { product: Product }) {
  return (
    <Box component="dl" sx={{ m: 0 }}>
      {p.sizes?.length ? <Row label={p.sizes.length > 1 ? 'Sizes' : 'Size'}><ChipList items={p.sizes} strong /></Row> : null}
      {p.availableIn && <Row label="Available in">{p.availableIn}</Row>}
      {p.color && <Row label="Color">{p.color}</Row>}
      {p.finish && <Row label="Finish">{p.finish}</Row>}
      {p.pattern && <Row label="Pattern">{p.pattern}</Row>}
      {p.fireRating && <Row label="Fire rating">{p.fireRating}</Row>}
      {p.interiorOnly && <Row label="Use">Interior use only</Row>}
      {p.patterns?.length ? <Row label="Block patterns"><ChipList items={p.patterns} /></Row> : null}
      {p.certifications?.length ? <Row label="Tested / approved"><ChipList items={p.certifications} /></Row> : null}
      {p.designPressure?.length ? <Row label="Design pressure"><ChipList items={p.designPressure} /></Row> : null}
      {p.options?.length ? <Row label="Options"><ChipList items={p.options} /></Row> : null}
      {p.frameColors?.length ? (
        <Row label="Frame colors">
          <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 1 }}>
            {frameColors.map((c) => (
              <Box key={c.name} sx={{ display: 'flex', alignItems: 'center', gap: 0.75, fontSize: 13 }}>
                <Box sx={{ width: 18, height: 18, bgcolor: c.hex, border: `1px solid ${colors.border}` }} />
                {c.name}
              </Box>
            ))}
          </Box>
        </Row>
      ) : null}
      {p.note && <Row label="Note">{p.note}</Row>}
    </Box>
  );
}
