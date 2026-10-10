/**
 * Design tokens extracted 1:1 from the Figma CSS export (Frame 31, 1920px).
 * Never hard-code a colour or font in a component — import from here.
 */
export const colors = {
  primary: '#004AAD', // buttons, headings
  primaryAlt: '#215ABD', // section titles (Design / FAQ), selected size
  primaryDark: '#00347A',
  ink: '#000000',
  heading: '#041627', // product card titles
  body: '#44474C', // product card copy
  muted: '#868686', // section sub-copy
  footerText: '#4C4546',
  label: '#615C5C',
  surface: '#FFFFFF',
  surfaceAlt: '#F3F3F3', // grey section bands
  surfaceFaq: 'rgba(244,244,244,0.9)',
  panel: '#D3D0D0', // visualiser preview panel
  inputFill: '#D8D6D6',
  border: 'rgba(26,43,60,0.1)',
  star: '#FCBF02',
  divider: '#545454',
};

export const fonts = {
  heading: 'var(--font-jost), "Jost", sans-serif',
  body: 'var(--font-montserrat), "Montserrat", sans-serif',
  ui: 'var(--font-inter), "Inter", sans-serif',
  footer: 'var(--font-jakarta), "Plus Jakarta Sans", sans-serif',
};

export const shadows = {
  card: '0px 3px 11px rgba(0, 0, 0, 0.25)',
  preview: '0px 37.5px 75px -18px rgba(0, 0, 0, 0.25)',
  header: '0px 4px 4px rgba(0, 0, 0, 0.25)',
};

/** Figma frame gutter is 96px at 1920 — scales down fluidly. */
export const gutter = 'clamp(16px, 5vw, 96px)';
export const maxContent = 1728;

/** Fluid type helper: figma px at 1920 → clamp(min, vw, max). */
export const fluid = (minPx: number, maxPx: number) =>
  `clamp(${minPx}px, ${((maxPx / 1920) * 100).toFixed(3)}vw, ${maxPx}px)`;
