import Box from '@mui/material/Box';
import { fonts } from '@/theme/tokens';

/** Vector recreation of the First Impression Glass mark. */
export default function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const mark = size === 'lg' ? { xs: 64, md: 82 } : { xs: 40, md: 46 };
  const text = size === 'lg' ? { xs: 22, md: 30 } : { xs: 12.5, md: 14 };
  return (
    <Box sx={{ display: 'inline-flex', alignItems: 'center', gap: size === 'lg' ? 1 : 0.6, color: '#000' }}>
      <Box component="svg" viewBox="0 0 60 60" aria-hidden sx={{ width: mark, height: mark, flexShrink: 0 }}>
        <rect x="1.5" y="1.5" width="57" height="57" fill="#fff" stroke="#3EC1F3" strokeWidth="2" />
        <rect x="6" y="6" width="48" height="48" fill="#EAF8FE" stroke="#3EC1F3" strokeWidth="1.4" />
        <g stroke="#3EC1F3" strokeWidth="1.4" fill="none">
          <path d="M6 18 L18 6 M6 30 L30 6 M6 42 L42 6 M6 54 L54 6 M18 54 L54 18 M30 54 L54 30 M42 54 L54 42" />
          <path d="M6 42 L18 54 M6 30 L30 54 M6 18 L42 54 M6 6 L54 54 M18 6 L54 42 M30 6 L54 30 M42 6 L54 18" />
        </g>
      </Box>
      <Box
        component="span"
        sx={{ fontFamily: fonts.heading, fontWeight: 500, fontSize: text, lineHeight: 1.02, textTransform: 'uppercase', letterSpacing: '.01em' }}
      >
        First
        <br />
        Impression
        <br />
        Glass
      </Box>
    </Box>
  );
}
