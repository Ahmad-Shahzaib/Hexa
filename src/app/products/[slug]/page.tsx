import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { asText } from '@/lib/text';
import { products, getProduct, resolveSlugAlias, slugAliases } from '@/data/products';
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
function mapCmsResources(list: any): any[] {
  if (!Array.isArray(list)) return [];
  return list.map((r: any) => ({
    id: r.id || r.file_type?.toLowerCase(),
    title: asText(r.title_en) || asText(r.title) || asText(r.title_ar),
    titleAr: asText(r.title_ar) || asText(r.title) || asText(r.title_en),
    fileUrl: r.file_url || r.fileUrl || '',
    fileType: r.file_type || 'PDF',
    fileSize: r.file_size || '',
    category: r.category || 'datasheet',
    badge: asText(r.badge_en) || asText(r.badge) || 'SBC 501 Compliant',
    badgeAr: asText(r.badge_ar) || asText(r.badge) || 'مطابق لكود SBC 501',
  }));
}

export async function generateStaticParams() {
  const official = products.map((p) => ({ slug: p.slug }));
  const aliases = Object.keys(slugAliases).map((slug) => ({ slug }));
  return [...official, ...aliases];
}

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
  const slug = resolveSlugAlias(rawSlug);

  let cmsProduct: any = null;
  try {
    cmsProduct = await getApiProduct(slug);
    if (!cmsProduct && slug !== rawSlug) {
      cmsProduct = await getApiProduct(rawSlug);
    }
  } catch (e) {}

  let p = getProduct(slug) || getProduct(rawSlug);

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
  const slug = resolveSlugAlias(rawSlug);
  let p = getProduct(slug) || getProduct(rawSlug);

  // Attempt to fetch from CMS backend to merge dynamic videos and resources
  let cmsProduct: any = null;
  try {
    cmsProduct = await getApiProduct(slug);
    if (!cmsProduct && slug !== rawSlug) {
      cmsProduct = await getApiProduct(rawSlug);
    }
    if (!cmsProduct) {
      const allProductsRes = await getProducts();
      const list = allProductsRes.data || [];
      const norm = rawSlug.toLowerCase().replace(/[^a-z0-9]/g, '');
      const matched = list.find((item: any) => {
        const s = (item.slug || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        const t = (item.tag || '').toLowerCase().replace(/[^a-z0-9]/g, '');
        return s === norm || t === norm || s.includes(norm) || norm.includes(s);
      });
      if (matched && matched.slug) {
        cmsProduct = (await getApiProduct(matched.slug)) || matched;
      }
    }

    if (cmsProduct) {
      if (!p) {
        p = {
          slug: cmsProduct.slug,
          name: cmsProduct.name_en || cmsProduct.name || slug,
          nameAr: cmsProduct.name_ar || cmsProduct.name || slug,
          mainCategory: (cmsProduct.category_slug as any) || 'indoor-ventilation',
          mainCategoryNameAr: cmsProduct.category_name_ar || cmsProduct.category_name || 'الأنظمة الهندسية',
          mainCategoryNameEn: cmsProduct.category_name_en || cmsProduct.category_name || 'Engineering Systems',
          subcategory: cmsProduct.category_slug || 'ventilation',
          subcategoryNameAr: cmsProduct.category_name_ar || cmsProduct.category_name || 'الأنظمة',
          subcategoryNameEn: cmsProduct.category_name_en || cmsProduct.category_name || 'Systems',
          tag: cmsProduct.tag || 'HEX-CERTIFIED',
          image: cmsProduct.image || '/assets/hero.webp',
          gallery: Array.isArray(cmsProduct.gallery) && cmsProduct.gallery.length > 0 ? cmsProduct.gallery : [],
          intro: asText(cmsProduct.intro_en) || asText(cmsProduct.intro),
          introAr: asText(cmsProduct.intro_ar) || asText(cmsProduct.intro),
          description: asText(cmsProduct.description_en) || asText(cmsProduct.description) || asText(cmsProduct.intro_en) || asText(cmsProduct.intro),
          descriptionAr: asText(cmsProduct.description_ar) || asText(cmsProduct.description) || asText(cmsProduct.intro_ar) || asText(cmsProduct.intro),
          features: Array.isArray(cmsProduct.features_en) && cmsProduct.features_en.length > 0
            ? cmsProduct.features_en
            : (Array.isArray(cmsProduct.features) ? cmsProduct.features.map((f: any) => (typeof f === 'string' ? f : f?.item || String(f))) : []),
          featuresAr: Array.isArray(cmsProduct.features_ar) && cmsProduct.features_ar.length > 0
            ? cmsProduct.features_ar
            : (Array.isArray(cmsProduct.features) ? cmsProduct.features.map((f: any) => (typeof f === 'string' ? f : f?.item || String(f))) : []),
          verified: cmsProduct.verified ?? true,
          specs: Array.isArray(cmsProduct.specs)
            ? cmsProduct.specs
            : (typeof cmsProduct.specs === 'object' && cmsProduct.specs
                ? Object.entries(cmsProduct.specs).map(([label, value]) => ({ label, value: String(value) }))
                : []),
          videoUrl: cmsProduct.video_url,
          videoTitle: cmsProduct.video_title_en || cmsProduct.video_title,
          videoTitleAr: cmsProduct.video_title_ar || cmsProduct.video_title,
          videos: cmsProduct.videos || [],
          downloadableResources: mapCmsResources(cmsProduct.downloadable_resources),
          models: Array.isArray(cmsProduct.models) && cmsProduct.models.length > 0 ? cmsProduct.models : [],
        };
      } else {
        p = {
          ...p,
          name: cmsProduct.name_en || p.name,
          nameAr: cmsProduct.name_ar || p.nameAr,
          intro: cmsProduct.intro_en || p.intro,
          introAr: cmsProduct.intro_ar || p.introAr,
          description: cmsProduct.description_en || (typeof cmsProduct.description === 'string' ? cmsProduct.description : p.description),
          descriptionAr: cmsProduct.description_ar || (typeof cmsProduct.description === 'string' ? cmsProduct.description : p.descriptionAr),
          image: cmsProduct.image || p.image,
          gallery: (cmsProduct.gallery && cmsProduct.gallery.length > 0) ? cmsProduct.gallery : p.gallery,
          features: Array.isArray(cmsProduct.features_en) && cmsProduct.features_en.length > 0
            ? cmsProduct.features_en
            : (Array.isArray(cmsProduct.features) ? cmsProduct.features.map((f: any) => (typeof f === 'string' ? f : f?.item || String(f))) : p.features),
          featuresAr: Array.isArray(cmsProduct.features_ar) && cmsProduct.features_ar.length > 0
            ? cmsProduct.features_ar
            : (Array.isArray(cmsProduct.features) ? cmsProduct.features.map((f: any) => (typeof f === 'string' ? f : f?.item || String(f))) : p.featuresAr),
          specs: cmsProduct.specs
            ? (Array.isArray(cmsProduct.specs)
                ? cmsProduct.specs
                : (typeof cmsProduct.specs === 'object'
                    ? Object.entries(cmsProduct.specs).map(([label, value]) => ({ label, value: String(value) }))
                    : p.specs))
            : p.specs,
          models: (cmsProduct.models && cmsProduct.models.length > 0) ? cmsProduct.models : p.models,
          // The CMS is the source of truth: no built-in placeholder video when the CMS has none
          videoUrl: cmsProduct.video_url || undefined,
          videoTitle: cmsProduct.video_title_en || cmsProduct.video_title || undefined,
          videoTitleAr: cmsProduct.video_title_ar || undefined,
          videos: (cmsProduct.videos && cmsProduct.videos.length > 0)
            ? cmsProduct.videos.map((v: any) => ({
                title: v.title_en || v.title,
                titleAr: v.title_ar || v.title,
                url: v.url,
                duration: v.duration,
                description: v.description_en || v.description,
                descriptionAr: v.description_ar || v.description,
              }))
            : [],
          downloadableResources: mapCmsResources(cmsProduct.downloadable_resources),
        };
      }
    }
  } catch {
    // Smooth fallback to local enriched products
  }

  if (!p) notFound();

  // Find related products: preferably from same subcategory, otherwise from same main category
  const sameSub = products.filter(
    (x) => x.subcategory === p.subcategory && x.slug !== p.slug
  );
  const sameMain = products.filter(
    (x) => x.mainCategory === p.mainCategory && x.slug !== p.slug && !sameSub.includes(x)
  );

  const related = [...sameSub, ...sameMain].slice(0, 3);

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
