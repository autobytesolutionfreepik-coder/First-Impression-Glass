import type { Metadata } from 'next';
import BasicLineClient from './BasicLineClient';

export const metadata: Metadata = {
  title: 'Basic Line (Clear Glass, Colors, Janus & Shapes) | First Impression Glass',
  description:
    'Explore Seves Basic Line glass blocks: 25+ clear patterns, additional metric sizes, Special Shapes, Janus Collection, Soft Shades, and Brilly colors with Physical & Design Data.',
};

export default function BasicLinePage() {
  return <BasicLineClient />;
}
