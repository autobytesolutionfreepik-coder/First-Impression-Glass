import type { Metadata } from 'next';
import HighPerformanceClient from './HighPerformanceClient';

export const metadata: Metadata = {
  title: 'High Performance Products (THICKSET®, VISTABRIK®) & Solid Glass Brick (VETROPIENO™) | First Impression Glass',
  description:
    'Explore Seves High Performance Glass Block: THICKSET® 60 & 90-minute fire-rated & hurricane-resistant blocks, VISTABRIK® ballistic solid glass blocks, and VETROPIENO™ Solid Glass Brick with full Physical & Design Data.',
};

export default function HighPerformancePage() {
  return <HighPerformanceClient />;
}
