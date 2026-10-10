'use client';
import Box, { type BoxProps } from '@mui/material/Box';
import { gutter, maxContent } from '@/theme/tokens';

/** Full-bleed band with the Figma 96px gutter and 1728px content width. */
export function Section({ children, sx, inner, ...rest }: BoxProps & { inner?: BoxProps['sx'] }) {
  return (
    <Box component="section" sx={{ position: 'relative', px: gutter, ...sx }} {...rest}>
      <Box sx={{ maxWidth: maxContent, mx: 'auto', position: 'relative', ...(inner as object) }}>{children}</Box>
    </Box>
  );
}
