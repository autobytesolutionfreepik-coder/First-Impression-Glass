import type { Metadata } from 'next';
import LightWiseClient from './LightWiseClient';

export const metadata: Metadata = {
  title: 'LightWise® Hurricane, Tornado & Blast-Resistant Glass Block Systems | First Impression Glass',
  description:
    'Code-approved Seves LightWise® Architectural Systems: Hurricane-Resistant (Miami/Dade & Florida), Tornado-Resistant (250 MPH / FEMA 361), and Blast-Resistant (GSA / DOD UFC) glass block panels.',
};

export default function LightWisePage() {
  return <LightWiseClient />;
}
