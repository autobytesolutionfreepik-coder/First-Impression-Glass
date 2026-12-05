import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import FloatingActions from '@/components/layout/FloatingActions';
import MotionController from '@/components/ui/MotionController';
import ProductDetail from '@/components/products/ProductDetail';
import { categoryById, findProduct, products } from '@/data/products';

type Params = { slug: string };

/** /product/[slug] — pre-renders one page per glass block (268 pages). Kept outside /products/* so it never clashes with hand-built category pages. */
export function generateStaticParams(): Params[] {
  return products.map((p) => ({ slug: p.slug }));
}
export const dynamicParams = false;

export async function generateMetadata({ params }: { params: Promise<Params> }): Promise<Metadata> {
  const { slug } = await params;
  const p = findProduct(slug);
  if (!p) return {};
  const cat = categoryById[p.category];
  const title = `${p.name} | ${cat.shortTitle} Glass Block | First Impression Glass`;
  const description = (p.description ?? `${p.name} from the Seves ${cat.title}.`).slice(0, 158);
  return { title, description, openGraph: { title, description, images: [p.image] } };
}

export default async function ProductPage({ params }: { params: Promise<Params> }) {
  const { slug } = await params;
  const p = findProduct(slug);
  if (!p) notFound();
  return (
    <>
      <Header />
      <main>
        <ProductDetail product={p} />
      </main>
      <Footer />
      <FloatingActions />
      <MotionController />
    </>
  );
}
