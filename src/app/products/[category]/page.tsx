import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import ProductCatalog from '@/components/products/ProductCatalog';
import { categories, categoryById, type CategoryId } from '@/data/products';

type Params = { category: string };

/**
 * Generic page for any category that does not have its own hand-built page.
 * Static folders (e.g. /products/imperial-line) always win over this route.
 */
export function generateStaticParams(): Params[] {
  return categories.map((c) => ({ category: c.id }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { category } = await params;
  const c = categoryById[category as CategoryId];
  return c ? { title: `${c.title} | First Impression Glass`, description: c.intro.slice(0, 158) } : {};
}

export default async function CategoryPage({ params }: { params: Promise<Params> }) {
  const { category } = await params;
  if (!categoryById[category as CategoryId]) notFound();
  return (
    <>
      <Header />
      <main>
        <ProductCatalog category={category as CategoryId} />
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
    </>
  );
}
