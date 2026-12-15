import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { mapCmsProduct } from '@/lib/cmsProductMapper';
import { relatedProducts } from '@/lib/homeProducts';
import { getProducts, resolveMediaUrl } from '@/lib/api';
import { getCachedCmsProduct as getApiProduct } from '@/lib/serverProduct';
import { getRequestLang } from '@/lib/serverLang';
import ProductDetailView from '@/components/ProductDetailView';
import DynamicPageSeo from '@/components/DynamicPageSeo';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

/**
 * The CMS sends documents as { file_url, file_type, title_en, ... }; the page works with
 * { fileUrl, fileType, title, titleAr, ... }. Without this mapping the buttons get no link.
 */
export const dynamic = 'force-dynamic';
export const dynamicParams = true;

export async function generateMetadata(props: Props): Promise<Metadata> {
  const [resolvedParams, resolvedSearchParams] = await Promise.all([
    props.params,
    props.searchParams ? props.searchParams : Promise.resolve({} as Record<string, string | string[] | undefined>),
  ]);
  const searchParamsRecord = (resolvedSearchParams || {}) as Record<string, string | string[] | undefined>;
  const reqLang = searchParamsRecord?.lang;
  const isEn = reqLang === 'en' || reqLang === 'ar' ? reqLang === 'en' : (await getRequestLang()) === 'en';
  const rawSlug = decodeURIComponent(resolvedParams.slug);
  const slug = rawSlug;

  let cmsProduct: any = null;
  try {
    cmsProduct = await getApiProduct(slug);
    if (!cmsProduct && slug !== rawSlug) {
      cmsProduct = await getApiProduct(rawSlug);
    }
  } catch (e) {}

  if (!cmsProduct) {
    return {
      title: 'Product Not Found',
      robots: { index: false, follow: false },
    };
  }

  const p = mapCmsProduct(cmsProduct);

  const titleAr = cmsProduct?.meta_title_ar || `${cmsProduct?.name_ar || p?.nameAr || p?.name || slug} | منتجات HEX الهندسية المعتمدة بالسعودية`;
  const titleEn = cmsProduct?.meta_title_en || `${cmsProduct?.name_en || p?.name || slug} | Certified HEX Engineering Systems KSA`;

  const descriptionAr = cmsProduct?.meta_description_ar || cmsProduct?.intro_ar || p?.introAr || p?.intro || '';
  const descriptionEn = cmsProduct?.meta_description_en || cmsProduct?.intro_en || p?.intro || '';

  const keywordsRaw = isEn ? (cmsProduct?.meta_keywords_en || '') : (cmsProduct?.meta_keywords_ar || '');
  const keywords = typeof keywordsRaw === 'string' && keywordsRaw
    ? keywordsRaw.split(',').map((s: string) => s.trim()).filter(Boolean)
    : [];

  const title = isEn ? titleEn : titleAr;
  const description = isEn ? descriptionEn : descriptionAr;
  const ogImage = resolveMediaUrl(cmsProduct?.og_image || cmsProduct?.image || p?.image || '/assets/hero.webp');
  const canonical = cmsProduct?.canonical_url || `/products/${encodeURIComponent(slug)}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical,
    },
    robots: cmsProduct?.meta_robots || 'index, follow',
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

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  const rawSlug = decodeURIComponent(resolvedParams.slug);
  const slug = rawSlug;
  const cmsProduct = await getApiProduct(slug);

  if (!cmsProduct) notFound();

  const p = mapCmsProduct(cmsProduct);

  // Related products come from the live CMS list only (same subcategory first, then the same category)
  const liveProducts = await getProducts().catch(() => null);
  const related = relatedProducts(liveProducts?.data, p);

  return (
    <>
      <DynamicPageSeo
        pageKey={`product_${p.slug}`}
        initialSeo={{
          page_key: `product_${p.slug}`,
          route_path: `/products/${p.slug}`,
          name: p.name,
          title: p.name,
          title_ar: cmsProduct?.meta_title_ar || `${p.nameAr || p.name} | منتجات HEX الهندسية`,
          title_en: cmsProduct?.meta_title_en || `${p.name} | Certified HEX Systems`,
          description: p.intro,
          description_ar: cmsProduct?.meta_description_ar || p.introAr || p.intro,
          description_en: cmsProduct?.meta_description_en || p.intro || p.introAr,
          keywords: cmsProduct?.meta_keywords_ar || '',
          keywords_ar: cmsProduct?.meta_keywords_ar || '',
          keywords_en: cmsProduct?.meta_keywords_en || '',
        }}
      />
      <ProductDetailView product={p} relatedProducts={related} />
    </>
  );
}
