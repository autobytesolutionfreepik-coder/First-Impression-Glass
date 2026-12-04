'use client';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Chip from '@mui/material/Chip';
import Typography from '@mui/material/Typography';
import AutoAwesomeRounded from '@mui/icons-material/AutoAwesomeRounded';
import Image from 'next/image';
import Link from 'next/link';
import { colors, fonts } from '@/theme/tokens';

export type ProductCardItemProps = {
  name: string;
  image: string;
  description: string;
  sizes: string[];
  badge?: string;
  visualizerHref: string;
};

export default function ProductBlockCard({
  name,
  image,
  description,
  sizes,
  badge,
  visualizerHref,
}: ProductCardItemProps) {
  return (
    <Box
      sx={{
        bgcolor: '#fff',
        border: `1.5px solid ${colors.border}`,
        p: { xs: 2, md: 2.5 },
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        transition: 'transform .35s, box-shadow .35s',
        '&:hover': { transform: 'translateY(-6px)', boxShadow: '0 20px 40px -16px rgba(4,22,39,.2)' },
      }}
    >
      <Box>
        <Box
          sx={{
            position: 'relative',
            width: '100%',
            aspectRatio: '1 / 1',
            bgcolor: '#fff',
            overflow: 'hidden',
            mb: 2,
            border: '1px solid rgba(0,0,0,0.06)',
          }}
        >
          <Image
            src={image}
            alt={name}
            fill
            style={{ objectFit: 'contain', padding: '12px' }}
            sizes="(max-width: 600px) 100vw, (max-width: 1200px) 50vw, 320px"
          />
          {badge && (
            <Chip
              label={badge}
              size="small"
              sx={{
                position: 'absolute',
                top: 8,
                right: 8,
                bgcolor: colors.primary,
                color: '#fff',
                fontWeight: 700,
                fontSize: 10,
                borderRadius: 0,
              }}
            />
          )}
        </Box>

        <Typography
          variant="h3"
          sx={{ fontFamily: fonts.heading, fontSize: 19, fontWeight: 700, color: colors.heading, mb: 0.75 }}
        >
          {name}
        </Typography>

        <Typography
          sx={{ fontFamily: fonts.ui, fontSize: 13, color: colors.body, lineHeight: 1.5, mb: 1.5 }}
        >
          {description}
        </Typography>
      </Box>

      <Box>
        <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5, mb: 1.75 }}>
          {sizes.map((s) => (
            <Chip
              key={s}
              label={s}
              size="small"
              variant="outlined"
              sx={{ borderRadius: 0, fontSize: 11, fontFamily: fonts.ui, fontWeight: 600 }}
            />
          ))}
        </Box>
        <Button
          component={Link}
          href={visualizerHref}
          variant="contained"
          fullWidth
          size="small"
          endIcon={<AutoAwesomeRounded sx={{ fontSize: 15 }} />}
          sx={{
            bgcolor: colors.primaryAlt,
            color: '#fff',
            fontFamily: fonts.ui,
            fontWeight: 700,
            fontSize: 12.5,
            py: 0.9,
            borderRadius: 0,
            boxShadow: 'none',
            '&:hover': { bgcolor: colors.primary },
          }}
        >
          View in 3D Visualizer
        </Button>
      </Box>
    </Box>
  );
}
