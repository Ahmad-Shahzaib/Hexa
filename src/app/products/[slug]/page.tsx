import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { products, getProduct } from '@/data/products';
import { getProduct as getApiProduct } from '@/lib/api';
import ProductDetailView from '@/components/ProductDetailView';

type Props = { params: Promise<{ slug: string }> };

const legacyAliases = [
  'floor-drain-304',
  'hexdrainer',
  'drain',
  'multi-stage-filtration',
  'hextank',
  'water-filtration',
  'filtration',
  'filter',
  'smart-lifting-pumps',
  'hexpumps',
  'pumps',
  'pump',
  'instant-water-heaters',
  'heaters',
  'heater',
  'hood-premium',
  'hood-tshape',
  'hood-compact',
  'hex-hood',
  'hoods',
  'silent-inline-fan',
  'hexfan',
  'ceiling-fans',
  'tornado-roof-extractor',
  'raptor-heavy-duty',
  'raptor',
  'tornado',
  'hexflex',
  'hexbond',
  'hexbond2',
  'hexpro',
];

export async function generateStaticParams() {
  const official = products.map((p) => ({ slug: p.slug }));
  const aliases = legacyAliases.map((slug) => ({ slug }));
  return [...official, ...aliases];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const p = getProduct(resolvedParams.slug);
  if (!p) {
    return {
      title: 'Product Not Found | HEX Industrial KSA',
    };
  }

  const titleAr = p.nameAr || p.name;
  const titleEn = p.name;
  const description = p.introAr || p.intro;

  return {
    title: `${titleAr} (${titleEn}) | منتجات HEX الهندسية المعتمدة بالسعودية`,
    description,
    openGraph: {
      title: `${titleAr} | HEX Saudi Arabia`,
      description,
      images: p.image ? [{ url: p.image }] : undefined,
    },
  };
}

export default async function ProductDetailPage({ params }: Props) {
  const resolvedParams = await params;
  let p = getProduct(resolvedParams.slug);

  // Attempt to fetch from CMS backend to merge dynamic videos and resources
  try {
    const cmsProduct = await getApiProduct(resolvedParams.slug);
    if (cmsProduct) {
      if (!p) {
        p = {
          slug: cmsProduct.slug,
          name: cmsProduct.name_en || cmsProduct.name || resolvedParams.slug,
          nameAr: cmsProduct.name_ar || cmsProduct.name || resolvedParams.slug,
          mainCategory: (cmsProduct.category_slug as any) || 'indoor-ventilation',
          mainCategoryNameAr: cmsProduct.category_name || 'الأنظمة الهندسية',
          mainCategoryNameEn: cmsProduct.category_name || 'Engineering Systems',
          subcategory: cmsProduct.category_slug || 'ventilation',
          subcategoryNameAr: cmsProduct.category_name || 'الأنظمة',
          subcategoryNameEn: cmsProduct.category_name || 'Systems',
          tag: cmsProduct.tag || 'HEX-CERTIFIED',
          image: cmsProduct.image || '/assets/ventilation.webp',
          intro: cmsProduct.intro_en || cmsProduct.intro || '',
          introAr: cmsProduct.intro_ar || cmsProduct.intro || '',
          features: Array.isArray(cmsProduct.features_en) ? cmsProduct.features_en : (Array.isArray(cmsProduct.features) ? cmsProduct.features : []),
          featuresAr: Array.isArray(cmsProduct.features_ar) ? cmsProduct.features_ar : [],
          verified: cmsProduct.verified ?? true,
          specs: Array.isArray(cmsProduct.specs) ? cmsProduct.specs : [],
          videoUrl: cmsProduct.video_url,
          videoTitle: cmsProduct.video_title_en,
          videoTitleAr: cmsProduct.video_title_ar,
          videos: cmsProduct.videos,
          downloadableResources: cmsProduct.downloadable_resources,
        };
      } else {
        p = {
          ...p,
          videoUrl: cmsProduct.video_url || p.videoUrl,
          videoTitle: cmsProduct.video_title_en || cmsProduct.video_title || p.videoTitle,
          videoTitleAr: cmsProduct.video_title_ar || p.videoTitleAr,
          videos: (cmsProduct.videos && cmsProduct.videos.length > 0)
            ? cmsProduct.videos.map((v: any) => ({
                title: v.title_en || v.title,
                titleAr: v.title_ar || v.title,
                url: v.url,
                duration: v.duration,
              }))
            : p.videos,
          downloadableResources: (cmsProduct.downloadable_resources && cmsProduct.downloadable_resources.length > 0)
            ? cmsProduct.downloadable_resources.map((r: any) => ({
                id: r.id || r.file_type?.toLowerCase(),
                title: r.title_en || r.title,
                titleAr: r.title_ar || r.title,
                fileUrl: r.file_url,
                fileType: r.file_type || 'PDF',
                fileSize: r.file_size || '2.8 MB',
                category: r.category || 'datasheet',
              }))
            : p.downloadableResources,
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

  return <ProductDetailView product={p} relatedProducts={related} />;
}
