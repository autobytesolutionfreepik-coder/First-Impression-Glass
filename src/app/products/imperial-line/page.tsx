import type { Metadata } from 'next';
import ImperialLineClient from './ImperialLineClient';

export const metadata: Metadata = {
  title: 'Seves Glass Block Imperial Line | Patterns, Sizes & 3D Visualizer | First Impression Glass',
  description:
    'Complete Seves Glass Block Imperial Line for North America. Browse 3" Thinline® and 4" Premiere® series, Premiere shapes (End Block, Allbend, Tridron, Corner), fire-rated blocks, size matrices, and interactive 3D layout visualizer.',
  openGraph: {
    title: 'Seves Glass Block Imperial Line | First Impression Glass',
    description: 'Explore 3" Thinline & 4" Premiere series, shapes, fire-rated blocks & 3D Visualizer.',
    images: ['/images/products/thinline/thinline-nubio.webp'],
  },
};

export default function ImperialLinePage() {
  return <ImperialLineClient />;
}

