import type { Metadata } from 'next';
import DoricClient from './DoricClient';

export const metadata: Metadata = {
  title: 'Doric Collection (Q19 & Q30 Metalized, Frosted, Transparent) | First Impression Glass',
  description:
    'Explore Seves Doric Q19 and Q30 glass blocks in Metalized, Frosted, and Transparent finishes, plus the Q19 Doric Silicone Spacer.',
};

export default function DoricPage() {
  return <DoricClient />;
}
