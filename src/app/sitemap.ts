import type { MetadataRoute } from 'next';
import { getProducts, getArticles } from '@/lib/api';

export const dynamic = 'force-dynamic';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const base = process.env.NEXT_PUBLIC_SITE_URL || 'https://hex.sa';

  const [response, articleResponse] = await Promise.all([
    getProducts(),
    getArticles()
  ]);
  const articles = articleResponse.data || [];
  const products = response.data || [];

  const paths = [
    '',
    '/products',
    '/distributor',
    '/cfm-calculator',
    '/blog',
    '/contact',
    '/about',
    '/projects',
    '/privacy',
    '/offers',
    '/faq',
    '/warranty',
    ...products.map((p: any) => `/products/${p.slug}`),
    ...articles.map((a: any) => `/blog/${a.slug}`)
  ];

  return paths.map(p => ({
    url: base + p,
    changeFrequency: 'monthly' as const,
    priority: p === '' ? 1 : 0.6
  }));
}
