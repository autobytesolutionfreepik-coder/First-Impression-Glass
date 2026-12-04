import type { Metadata } from 'next';
import DesignLineClient from './DesignLineClient';

export const metadata: Metadata = {
  title: 'Design Line (Pegasus Q19/R09, Metalized, New Color & Mendini) | First Impression Glass',
  description:
    'Explore Seves Design Line Pegasus glass blocks: Pegasus Q19, R09, Pegasus Metalized, Special Shapes, New Color Collection (16 colors), and Mendini Collection (16 colors).',
};

export default function DesignLinePage() {
  return <DesignLineClient />;
}
