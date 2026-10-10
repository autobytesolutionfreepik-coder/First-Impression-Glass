'use client';
import Typography, { type TypographyProps } from '@mui/material/Typography';
import Button, { type ButtonProps } from '@mui/material/Button';
import { colors, fluid, fonts } from '@/theme/tokens';
import { scrollToHash } from '@/lib/gsap';

/** 40px Jost 700 uppercase blue — every section title in Figma. */
export function SectionTitle({ sx, color = colors.primary, ...p }: TypographyProps & { color?: string }) {
  return (
    <Typography
      variant="h2"
      sx={{ fontSize: fluid(26, 40), lineHeight: 1.35, color, letterSpacing: '-0.012em', ...sx }}
      {...p}
    />
  );
}

/** 18px Montserrat 300, 3.6px tracking, uppercase eyebrow. */
export function Eyebrow({ sx, ...p }: TypographyProps) {
  return (
    <Typography
      component="p"
      sx={{ fontFamily: fonts.body, fontWeight: 300, fontSize: fluid(12, 18), letterSpacing: '0.2em', textTransform: 'uppercase', lineHeight: 1.5, ...sx }}
      {...p}
    />
  );
}

/** 18px Montserrat 300 body copy. */
export function Body({ sx, ...p }: TypographyProps) {
  return <Typography sx={{ fontFamily: fonts.body, fontWeight: 300, fontSize: fluid(14.5, 18), lineHeight: 1.6, ...sx }} {...p} />;
}

/** 18px Inter grey sub-copy under section titles. */
export function SubCopy({ sx, ...p }: TypographyProps) {
  return <Typography sx={{ fontFamily: fonts.ui, fontSize: fluid(14, 18), lineHeight: 1.5, color: colors.muted, ...sx }} {...p} />;
}

/** Figma "Link" button — blue, white 1px border, card shadow. Handles in-page anchors with GSAP smooth-scroll. */
export function CtaButton({ href, onClick, variant = 'contained', sx, ...p }: ButtonProps & { href?: string }) {
  const isHash = href?.startsWith('#');
  return (
    <Button
      variant={variant}
      color="primary"
      href={href}
      onClick={(e) => {
        if (isHash && href) {
          e.preventDefault();
          scrollToHash(href);
        }
        onClick?.(e);
      }}
      sx={{ minWidth: { xs: 140, md: 150 }, ...sx }}
      {...p}
    />
  );
}
