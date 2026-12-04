import type { Metadata } from 'next';
import PaversOrbisClient from './PaversOrbisClient';

export const metadata: Metadata = {
  title: 'Horizontal Block, Pavers & Orbis Collection | First Impression Glass',
  description:
    'Explore Seves Horizontal Glass Block & Pavers, circular Orbis units, EU Fire-Resistant Pavers, and Historical Pavers.',
};

export default function PaversOrbisPage() {
  return <PaversOrbisClient />;
}
