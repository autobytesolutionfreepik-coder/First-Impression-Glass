import type { Metadata } from 'next';
import MyMiniGlassClient from './MyMiniGlassClient';

export const metadata: Metadata = {
  title: 'MYMINIGLASS™ Collection (7 Types & KWIK’N-EZ®) | First Impression Glass',
  description:
    'Explore Seves MYMINIGLASS™ 6"×6"×3" decorative glass blocks across Classic, Very Natural, Sophisticated, Romantic, Futuristic, Daredevil, and Vegan types.',
};

export default function MyMiniGlassPage() {
  return <MyMiniGlassClient />;
}
