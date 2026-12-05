import type { Metadata } from 'next';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import ProductsIndex from '@/components/products/ProductsIndex';

export const metadata: Metadata = {
  title: 'Glass Block Products | First Impression Glass',
  description: 'All 12 Seves glass block collections — Thinline®, Premiere™, High Performance, Vetropieno™, Basic Line, Pegasus, Doric, MYMINIGLASS™, pavers, LightWise® systems, pre-assembled windows and DECOBLOC™.',
};

export default function ProductsPage() {
  return (
    <>
      <Header />
      <main>
        <ProductsIndex />
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
    </>
  );
}
