import { getRequestLang } from '@/lib/serverLang';
import type { Metadata } from 'next';
import { getPageSeo, resolveMediaUrl, PageSeoItem } from '@/lib/api';

export interface SeoFallback {
  title_en: string;
  title_ar: string;
  desc_en: string;
  desc_ar: string;
  keywords_en?: string;
  keywords_ar?: string;
  og_image?: string;
  route_path?: string;
}

export async function generatePageMetadata(
  pageKey: string,
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }> | { [key: string]: string | string[] | undefined },
  fallback?: SeoFallback
): Promise<Metadata> {
  const resolvedParams = searchParams ? (searchParams instanceof Promise ? await searchParams : searchParams) : {};
  const requested = resolvedParams?.lang;
  const isEn = requested === 'en' || requested === 'ar' ? requested === 'en' : (await getRequestLang()) === 'en';

  let seo: PageSeoItem | null = null;
  try {
    seo = await getPageSeo(pageKey);
  } catch {
    // ignore
  }

  const title = isEn
    ? (seo?.title_en || fallback?.title_en || seo?.title || 'HEX Industrial KSA')
    : (seo?.title_ar || fallback?.title_ar || seo?.title || 'HEX Industrial KSA');

  const description = isEn
    ? (seo?.description_en || fallback?.desc_en || seo?.description || '')
    : (seo?.description_ar || fallback?.desc_ar || seo?.description || '');

  const keywordsRaw = isEn
    ? (seo?.keywords_en || fallback?.keywords_en || seo?.keywords || '')
    : (seo?.keywords_ar || fallback?.keywords_ar || seo?.keywords || '');

  const keywords = Array.isArray(keywordsRaw)
    ? keywordsRaw
    : (typeof keywordsRaw === 'string' ? keywordsRaw.split(',').map((s) => s.trim()).filter(Boolean) : []);

  const ogImage = resolveMediaUrl(seo?.og_image || fallback?.og_image || '/assets/hero.webp');
  const canonical = seo?.canonical_url || fallback?.route_path || (pageKey === 'home' ? '/' : `/${pageKey}`);

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: seo?.meta_robots || 'index, follow',
    openGraph: {
      title,
      description,
      url: canonical,
      siteName: isEn ? 'HEX Industrial KSA' : 'HEX للصناعات الدولية',
      images: ogImage ? [{ url: ogImage, width: 1200, height: 630, alt: title }] : [],
      locale: isEn ? 'en_US' : 'ar_SA',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: ogImage ? [ogImage] : [],
    },
  };
}
