'use client';
import { useState } from 'react';
import Box from '@mui/material/Box';
import ButtonBase from '@mui/material/ButtonBase';
import Image from 'next/image';
import type { Product } from '@/data/products';
import { colors, fonts } from '@/theme/tokens';

/** Main photo + thumbnails (photo, extra photos, dimension drawing). */
export default function ProductMedia({ product: p, priority }: { product: Product; priority?: boolean }) {
  const media = [
    { src: p.image, label: 'Photo', alt: `${p.name} glass block` },
    ...(p.gallery ?? []).map((src, i) => ({ src, label: `Photo ${i + 2}`, alt: `${p.name} — alternate view` })),
    ...(p.diagram ? [{ src: p.diagram, label: 'Dimensions', alt: `${p.name} dimension drawing` }] : []),
  ];
  const [active, setActive] = useState(0);
  const current = media[Math.min(active, media.length - 1)];
  return (
    <Box>
      <Box sx={{ position: 'relative', aspectRatio: '1 / 1', bgcolor: colors.surface, border: `1.5px solid ${colors.border}` }}>
        <Image
          key={current.src}
          src={current.src}
          alt={current.alt}
          fill
          priority={priority}
          quality={92}
          sizes="(min-width:900px) 40vw, 92vw"
          style={{ objectFit: 'contain' }}
        />
      </Box>
      {media.length > 1 && (
        <Box role="tablist" aria-label="Product images" sx={{ mt: 1.25, display: 'flex', gap: 1 }}>
          {media.map((m, i) => (
            <ButtonBase
              key={m.src}
              role="tab"
              aria-selected={i === active}
              aria-label={m.label}
              onClick={() => setActive(i)}
              sx={{
                position: 'relative',
                width: 72,
                height: 72,
                border: `2px solid ${i === active ? colors.primary : colors.border}`,
                bgcolor: colors.surface,
                transition: 'border-color .3s',
              }}
            >
              <Image src={m.src} alt="" fill sizes="72px" style={{ objectFit: 'contain', padding: 6 }} />
              <Box
                component="span"
                sx={{ position: 'absolute', bottom: 0, left: 0, right: 0, bgcolor: 'rgba(4,22,39,.72)', color: colors.surface, fontFamily: fonts.ui, fontSize: 9.5, py: 0.2 }}
              >
                {m.label}
              </Box>
            </ButtonBase>
          ))}
        </Box>
      )}
    </Box>
  );
}
