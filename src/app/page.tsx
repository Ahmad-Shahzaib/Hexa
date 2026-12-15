import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { getPageSections, getArticles, getPageSeo, getProducts } from '@/lib/api';
import { generatePageMetadata } from '@/lib/seo';
import DynamicPageSeo from '@/components/DynamicPageSeo';

export const dynamic = 'force-dynamic';

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return generatePageMetadata('home', props?.searchParams, {
    title_ar: 'HEX Industrial KSA — علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات',
    title_en: 'HEX Industrial KSA — Leading Saudi Brand in Building Materials & Finishes',
    desc_ar: 'علامة تجارية سعودية رائدة في المواد الإنشائية والتشطيبات، أنظمة التهوية الميكانيكية وتدفق المياه وحلول شفاطات المطابخ ومراوح الأسطح.',
    desc_en: 'Pioneering integrated mechanical ventilation and hydraulic water systems built to the highest Saudi and international building codes for luxury residential and mega commercial projects.',
    route_path: '/',
    og_image: '/assets/hero.webp',
  });
}

export default async function Home() {
  const [sections, articlesRes, seo, productsRes] = await Promise.all([
    getPageSections('home').catch(() => ({})),
    getArticles().catch(() => ({ data: [] })),
    getPageSeo('home').catch(() => null),
    getProducts().catch(() => null),
  ]);
  const initialArticles = Array.isArray(articlesRes?.data) ? articlesRes.data : [];
  // Live products for the home product list. Only what the cards draw is sent to the browser:
  // the full records (descriptions, specs, documents) made the home page much heavier.
  const initialProducts = Array.isArray(productsRes?.data)
    ? productsRes.data.map((p: any) => ({
        slug: p.slug,
        name: p.name,
        name_ar: p.name_ar,
        name_en: p.name_en,
        intro_ar: String(p.intro_ar || '').slice(0, 200),
        intro_en: String(p.intro_en || '').slice(0, 200),
        intro: typeof p.intro === 'string' ? p.intro.slice(0, 200) : '',
        image: p.image,
        tag: p.tag,
        category_slug: p.category_slug,
        category_name_ar: p.category_name_ar,
        category_name_en: p.category_name_en,
        subcategoryNameAr: p.subcategoryNameAr,
        subcategoryNameEn: p.subcategoryNameEn,
        models: Array.isArray(p.models) ? p.models.map((m: any) => ({ id: m.id, modelCode: m.modelCode })) : [],
      }))
    : [];

  return (
    <>
      <DynamicPageSeo pageKey="home" initialSeo={seo} />
      <HomeClient initialSections={sections} initialArticles={initialArticles} initialProducts={initialProducts} />
    </>
  );
}
