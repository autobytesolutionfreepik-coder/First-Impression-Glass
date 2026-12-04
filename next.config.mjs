/**
 * Old Imperial Line product URLs → the per-block product pages (/product/<slug>).
 * Keeps links shared before the catalog rebuild working.
 */
const imperialMap = {
  alpha: 'thinline-alpha', nubio: 'thinline-nubio', aktis: 'thinline-aktis', clarity: 'thinline-clarity', ice: 'thinline-ice',
  diamond: 'thinline-diamond-dm', bronze: 'thinline-nubio-bronze', 'nubio-4': 'premiere-nubio', 'clarity-4': 'premiere-clarity',
  cortina: 'premiere-cortina', 'cross-ribbed': 'premiere-cross-ribbed', 'light-diffusing': 'premiere-light-diffusing',
  tartan: 'premiere-tartan', arctic: 'premiere-arctic', 'alpha-4': 'premiere-alpha', icescapes: 'premiere-icescapes',
  'cross-large': 'premiere-cross-large', argus: 'premiere-argus', allbend: 'premiere-allbend', 'corner-90': 'premiere-90-radius-corner',
  'end-block': 'premiere-endblock', 'double-end': 'premiere-double-end', 'sharp-corner-90': 'premiere-90-sharp-corner-4-premiere',
  tridron: 'premiere-tridron', 'radial-tartan': 'premiere-radial-tartan', 'fire-rated-nubio': 'nubio-thickset-60',
  'fire-rated-clarity': 'clarity-thickset-60', 'fire-rated-clarity-6x6': 'clarity-thickset-90', 'fire-rated-spray': 'spray-thickset-60',
  'fire-rated-endura': 'endura-thickset-90',
};

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  images: { formats: ['image/avif', 'image/webp'], qualities: [75, 90, 92] },
  experimental: { optimizePackageImports: ['@mui/material', '@mui/icons-material'] },
  async redirects() {
    return [
      ...Object.entries(imperialMap).map(([from, to]) => ({ source: `/products/imperial-line/${from}`, destination: `/product/${to}`, permanent: true })),
      { source: '/products/imperial-line/:slug', destination: '/products/imperial-line#premiere', permanent: false },
    ];
  },
};
export default nextConfig;
