import type { Product } from '@/data/products';
import { asText } from '@/lib/text';
import { resolveMediaUrl } from '@/lib/api';

export function mapCmsProduct(p: any): Product {
  const text = (...values: any[]) =>
    values.map(asText).find(Boolean) || '';

  const list = (value: any) =>
    Array.isArray(value) ? value : [];

  const features = (value: any) =>
    list(value).map((f: any) =>
      typeof f === 'string' ? f : text(f?.item)
    ).filter(Boolean);

  return {
    slug: p.slug,
    name: text(p.name_en, p.name),
    nameAr: text(p.name_ar, p.name),
    mainCategory: p.category_slug || '',
    category: p.category_name || '',
    mainCategoryNameAr: text(p.category_name_ar, p.category_name),
    mainCategoryNameEn: text(p.category_name_en, p.category_name),
    subcategory: p.subcategory || '',
    subcategoryNameAr: text(p.subcategoryNameAr),
    subcategoryNameEn: text(p.subcategoryNameEn),
    tag: text(p.tag),
    image: resolveMediaUrl(p.image) || '/assets/hero.webp',
    gallery: list(p.gallery).map(resolveMediaUrl),
    intro: text(p.intro_en, p.intro),
    introAr: text(p.intro_ar, p.intro),
    description: text(p.description_en, p.description),
    descriptionAr: text(p.description_ar, p.description),
    features: features(p.features_en ?? p.features),
    featuresAr: features(p.features_ar ?? p.features),
    verified: p.verified === true || p.verified === 1,
    warrantyMonths: Number(p.warranty_months) || undefined,
    specs: Array.isArray(p.specs)
      ? p.specs
      : p.specs && typeof p.specs === 'object'
        ? Object.entries(p.specs).map(([label, value]) => ({
            label,
            labelAr: label,
            value: String(value),
            valueAr: String(value),
          }))
        : [],
    models: list(p.models),
    sourceUrl: p.source_url || undefined,
    videoUrl: p.video_url || undefined,
    videoTitle: text(p.video_title_en, p.video_title),
    videoTitleAr: text(p.video_title_ar, p.video_title),
    videos: list(p.videos).map((v: any) => ({
      ...v,
      title: text(v.title_en, v.title),
      titleAr: text(v.title_ar, v.title),
      description: text(v.description_en, v.description),
      descriptionAr: text(v.description_ar, v.description),
    })),
    downloadableResources: list(p.downloadable_resources).map((r: any) => ({
      id: r.id,
      title: text(r.title_en, r.title),
      titleAr: text(r.title_ar, r.title),
      fileUrl: r.file_url || r.fileUrl || '',
      fileType: r.file_type || r.fileType || 'PDF',
      fileSize: r.file_size || r.fileSize || '',
      category: r.category || 'datasheet',
      badge: text(r.badge_en, r.badge),
      badgeAr: text(r.badge_ar, r.badge),
    })),
  };
}
