import type { Metadata } from 'next';
import HomeClient from '@/components/HomeClient';
import { getPageSections, getArticles, getPageSeo, getProducts } from '@/lib/api';
import { generatePageMetadata } from '@/lib/seo';
import DynamicPageSeo from '@/components/DynamicPageSeo';

export const revalidate = 60;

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
  // Live products for the home product list (plain objects across the server/client boundary)
  const initialProducts = Array.isArray(productsRes?.data) ? JSON.parse(JSON.stringify(productsRes.data)) : [];

  return (
    <>
      <DynamicPageSeo pageKey="home" initialSeo={seo} />
      <HomeClient initialSections={sections} initialArticles={initialArticles} initialProducts={initialProducts} />
    </>
  );
}
