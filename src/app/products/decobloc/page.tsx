import type { Metadata } from 'next';
import DecoblocClient from './DecoblocClient';

export const metadata: Metadata = {
  title: 'DECOBLOC™ Original Glass Block for Crafting | First Impression Glass',
  description:
    'Explore Seves DECOBLOC™ crafting glass blocks in Wave and Clearview sizes (7.5"×7.5"×3", 5.75"×5.75"×3", 7.75"×3.75"×3") plus display stands.',
};

export default function DecoblocPage() {
  return <DecoblocClient />;
}
