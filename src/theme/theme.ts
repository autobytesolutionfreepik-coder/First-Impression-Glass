'use client';
import { createTheme } from '@mui/material/styles';
import { colors, fonts, shadows } from './tokens';

const theme = createTheme({
  palette: {
    primary: { main: colors.primary, dark: colors.primaryDark, contrastText: '#fff' },
    secondary: { main: colors.primaryAlt },
    text: { primary: colors.ink, secondary: colors.muted },
    background: { default: colors.surface, paper: colors.surface },
  },
  shape: { borderRadius: 0 },
  breakpoints: { values: { xs: 0, sm: 600, md: 900, lg: 1200, xl: 1600 } },
  typography: {
    fontFamily: fonts.body,
    button: { fontFamily: fonts.body, fontWeight: 700, textTransform: 'none' },
    h1: { fontFamily: fonts.heading, fontWeight: 700, textTransform: 'uppercase' },
    h2: { fontFamily: fonts.heading, fontWeight: 700, textTransform: 'uppercase' },
    h3: { fontFamily: fonts.heading, fontWeight: 500, textTransform: 'uppercase' },
    h4: { fontFamily: fonts.heading, fontWeight: 700, textTransform: 'uppercase' },
    h5: { fontFamily: fonts.heading, fontWeight: 700, textTransform: 'uppercase' },
    h6: { fontFamily: fonts.body },
  },
  components: {
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: {
          borderRadius: 0,
          minHeight: 48,
          padding: '14px 26px',
          fontSize: 'clamp(14px, 0.84vw, 16px)',
          lineHeight: '20px',
          transition: 'transform .35s cubic-bezier(.2,.8,.2,1), box-shadow .35s, background-color .35s',
        },
      },
      variants: [
        {
          props: { variant: 'contained', color: 'primary' },
          style: {
            border: '1px solid #fff',
            boxShadow: shadows.card,
            '&:hover': { transform: 'translateY(-2px)', boxShadow: '0 10px 24px rgba(0,74,173,.35)' },
          },
        },
      ],
    },
    MuiTextField: { defaultProps: { variant: 'outlined', fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: { borderRadius: 0 } } },
    MuiAccordion: { styleOverrides: { root: { borderRadius: 0, '&:before': { display: 'none' } } } },
  },
});

export default theme;
