import type { Metadata } from 'next';
import PreAssembledClient from './PreAssembledClient';

export const metadata: Metadata = {
  title: 'Pre-Assembled Glass Block For Windows (LightWise® Residential) | First Impression Glass',
  description:
    'Full 3" real glass block windows pre-assembled in powder-coated thermally enhanced aluminum frames with 8 standard two-color options and 5 block patterns.',
};

export default function PreAssembledPage() {
  return <PreAssembledClient />;
}
