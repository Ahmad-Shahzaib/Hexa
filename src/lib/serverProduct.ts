import { cache } from 'react';
import { getApiBaseUrl, resolveMediaUrl } from '@/lib/api';

async function fetchCmsProduct(slug: string) {
  const baseUrl = getApiBaseUrl();

  if (!baseUrl) {
    throw new Error('CMS API URL is missing');
  }

  const res = await fetch(
    `${baseUrl}/products/${encodeURIComponent(slug)}`,
    { cache: 'no-store' }
  );

  if (res.status === 404) return null;

  if (!res.ok) {
    throw new Error(`CMS API error: ${res.status}`);
  }

  const json = await res.json();
  const p = json.data || null;

  if (p) {
    p.image = resolveMediaUrl(p.image);
    p.gallery = Array.isArray(p.gallery)
      ? p.gallery.map((g: string) => resolveMediaUrl(g))
      : [];
  }

  return p;
}

export const getCachedCmsProduct = cache(fetchCmsProduct);
