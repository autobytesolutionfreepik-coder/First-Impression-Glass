import { products } from './catalog';
import { categories, categoryById, frameColors } from './categories';
import type { CategoryId, Product } from './types';

export type { Product, Category, CategoryId, VizData, VizSize } from './types';
export { products, categories, categoryById, frameColors };

export function productsByCategory(id: CategoryId): Product[] {
  return products.filter((p) => p.category === id);
}

/** Sub-collections of a category, in catalog order (used for the filter chips). */
export function groupsOf(id: CategoryId): string[] {
  return [...new Set(productsByCategory(id).map((p) => p.group))];
}

export function findProduct(slug: string): Product | undefined {
  return products.find((p) => p.slug === slug);
}

/** Up to `n` other products from the same group, then the same category. */
export function relatedProducts(p: Product, n = 4): Product[] {
  const same = products.filter((o) => o.id !== p.id && o.category === p.category);
  return [...same.filter((o) => o.group === p.group), ...same.filter((o) => o.group !== p.group)].slice(0, n);
}

export function productHref(p: Product): string {
  return `/product/${p.slug}`;
}

/** Open this block in the 3D visualizer on the home page. */
export function visualizerHref(p: Product): string {
  return `/?product=${p.slug}#visualizer`;
}
