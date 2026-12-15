import type { Product } from '@/data/products';
import { mapCmsProduct } from '@/lib/cmsProductMapper';

const HOME_LIMIT = 8;

/** "All" tab: a few products from each category in turn (the CMS order within each), so every category shows. */
function mixCategories(list: Product[], limit: number): Product[] {
  const groups = new Map<string, Product[]>();
  list.forEach((p) => {
    const key = String(p.mainCategory || 'other');
    if (!groups.has(key)) groups.set(key, []);
    groups.get(key)!.push(p);
  });

  const queues = [...groups.values()];
  const out: Product[] = [];
  while (out.length < limit && queues.some((q) => q.length > 0)) {
    for (const q of queues) {
      const next = q.shift();
      if (next) out.push(next);
      if (out.length >= limit) break;
    }
  }
  return out;
}

/**
 * Products for the home page list: live CMS products only, so edits, new products and deletions in
 * the CMS show on the home page. An empty CMS list gives an empty home list.
 */
export function homeProducts(cmsProducts: unknown, tab: string): Product[] {
  if (Array.isArray(cmsProducts) && cmsProducts.length > 0) {
    const list = cmsProducts.filter((p: any) => p && p.slug).map(mapCmsProduct);
    return tab === 'all' ? mixCategories(list, HOME_LIMIT) : list.filter((p) => p.mainCategory === tab);
  }

  return [];
}

/**
 * Up to three products to show under a product page: same subcategory first, then the same category,
 * in CMS order. Taken from the live CMS list so renamed, new and deleted products show correctly.
 */
export function relatedProducts(cmsProducts: unknown, current: Product): Product[] {
  const list: Product[] = Array.isArray(cmsProducts)
    ? cmsProducts.filter((p: any) => p && p.slug).map(mapCmsProduct)
    : [];

  // The CMS's own grouping of this product, when it is in the list
  const self = list.find((p) => p.slug === current.slug) || current;
  const others = list.filter((p) => p.slug !== current.slug);
  const sameSub = others.filter((p) => p.subcategory === self.subcategory);
  const sameMain = others.filter((p) => p.mainCategory === self.mainCategory && !sameSub.includes(p));

  return [...sameSub, ...sameMain].slice(0, 3);
}
