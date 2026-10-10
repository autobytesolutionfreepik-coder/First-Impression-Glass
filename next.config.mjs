/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  transpilePackages: ['three'],
  images: { formats: ['image/avif', 'image/webp'] },
  experimental: { optimizePackageImports: ['@mui/material', '@mui/icons-material'] },
};
export default nextConfig;
