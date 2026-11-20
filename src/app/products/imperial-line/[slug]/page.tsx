import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getAllImperialSlugs, getImperialProductBySlug } from '@/data/imperialLine';
import SingleProductClient from './SingleProductClient';

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const slugs = getAllImperialSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const product = getImperialProductBySlug(slug);
  if (!product) return { title: 'Product Not Found | First Impression Glass' };

  return {
    title: `${product.name} - Seves Glass Block Imperial Line | First Impression Glass`,
    description: `${product.description} Available in ${product.sizes.join(', ')} with ${product.actualThickness} thickness. In stock in Red Oak, TX.`,
    openGraph: {
      title: `${product.name} | Seves Imperial Line`,
      description: product.description,
      images: [product.image],
    },
  };
}

export default async function SingleProductPage({ params }: Props) {
  const { slug } = await params;
  const product = getImperialProductBySlug(slug);
  if (!product) notFound();

  return <SingleProductClient product={product} />;
}

