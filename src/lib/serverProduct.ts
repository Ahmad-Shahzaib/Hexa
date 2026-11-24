import { unstable_cache } from 'next/cache';
import { getApiBaseUrl, resolveMediaUrl } from '@/lib/api';

/**
 * Fetch one product straight from the CMS (no second cache layer inside).
 * The only cache is unstable_cache below, so a CMS save refreshes it at once via the cms-data tag.
 */
async function fetchCmsProduct(slug: string) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/products/${encodeURIComponent(decodeURIComponent(slug))}`, { cache: 'no-store' });
    if (!res.ok) return null; // not in the CMS: the website's built-in data is used
    const json = await res.json();
    const p = json.data || null;
    if (p) {
      p.image = resolveMediaUrl(p.image);
      p.gallery = Array.isArray(p.gallery) ? p.gallery.map((g: string) => resolveMediaUrl(g)) : [];
    }
    return p;
  } catch {
    return null;
  }
}

/**
 * Cached product lookup (also remembers "not found"). Refreshed instantly when the CMS saves
 * (cms-data tag) and at most every 30 seconds otherwise.
 */
export const getCachedCmsProduct = unstable_cache(
  async (slug: string) => fetchCmsProduct(slug),
  ['cms-product'],
  { revalidate: 30, tags: ['cms-data'] }
);
