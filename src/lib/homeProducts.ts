import { products as builtInProducts, type Product } from '@/data/products';
import { asText } from '@/lib/text';

/** The list the home page showed before it read the CMS; used only when the CMS cannot be reached. */
const BUILT_IN_FEATURED = [
  'hexdrainer-dual-face',
  'hextank-water-filtration',
  'hex-water-pumps',
  'hex-instant-water-heaters',
  'hexfan-ceiling-fans',
  'hex-hood-kitchen-canopies',
  'hex-raptor-1300',
  'hexflex-2004',
];

const HOME_LIMIT = 8;

/** A product from the CMS API, shaped like the website's own product type (built-in data fills gaps). */
export function fromCms(p: any): Product {
  const builtIn = builtInProducts.find((x) => x.slug === p.slug);
  const name = asText(p.name_en) || asText(p.name) || builtIn?.name || '';
  const nameAr = asText(p.name_ar) || asText(p.name) || builtIn?.nameAr || name;

  return {
    ...(builtIn || {}),
    slug: p.slug,
    name,
    nameAr,
    intro: asText(p.intro_en) || asText(p.intro) || builtIn?.intro || '',
    introAr: asText(p.intro_ar) || asText(p.intro) || builtIn?.introAr || '',
    image: p.image || builtIn?.image || '/assets/hero.webp',
    tag: asText(p.tag).trim() || builtIn?.tag || '',
    models: Array.isArray(p.models) && p.models.length > 0 ? p.models : builtIn?.models || [],
    mainCategory: (p.category_slug || builtIn?.mainCategory) as Product['mainCategory'],
    subcategory: p.subcategory || builtIn?.subcategory || p.category_slug,
    subcategoryNameAr: p.subcategoryNameAr || p.category_name_ar || builtIn?.subcategoryNameAr || '',
    subcategoryNameEn: p.subcategoryNameEn || p.category_name_en || builtIn?.subcategoryNameEn || '',
  } as Product;
}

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
 * Products for the home page list. Live CMS products when available, so edits, new products and
 * deletions in the CMS show on the home page; the built-in list only when the CMS gave nothing.
 */
export function homeProducts(cmsProducts: unknown, tab: string): Product[] {
  if (Array.isArray(cmsProducts) && cmsProducts.length > 0) {
    const list = cmsProducts.filter((p: any) => p && p.slug).map(fromCms);
    return tab === 'all' ? mixCategories(list, HOME_LIMIT) : list.filter((p) => p.mainCategory === tab);
  }

  return tab === 'all'
    ? BUILT_IN_FEATURED.map((slug) => builtInProducts.find((p) => p.slug === slug)).filter((p): p is Product => Boolean(p))
    : builtInProducts.filter((p) => p.mainCategory === tab);
}

/**
 * Up to three products to show under a product page: same subcategory first, then the same category,
 * in CMS order. Taken from the CMS so renamed, new and deleted products show correctly; the built-in
 * list is used only when the CMS gave nothing.
 */
export function relatedProducts(cmsProducts: unknown, current: Product): Product[] {
  const list: Product[] =
    Array.isArray(cmsProducts) && cmsProducts.length > 0
      ? cmsProducts.filter((p: any) => p && p.slug).map(fromCms)
      : builtInProducts;

  // The CMS's own grouping of this product, when it is in the list
  const self = list.find((p) => p.slug === current.slug) || current;
  const others = list.filter((p) => p.slug !== current.slug);
  const sameSub = others.filter((p) => p.subcategory === self.subcategory);
  const sameMain = others.filter((p) => p.mainCategory === self.mainCategory && !sameSub.includes(p));

  return [...sameSub, ...sameMain].slice(0, 3);
}
