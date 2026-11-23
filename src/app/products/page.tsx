import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ProductsContent from '@/components/ProductsContent';
import { getCategories, getProducts, getPageSections, getPageSeo } from '@/lib/api';
import { generatePageMetadata } from '@/lib/seo';
import DynamicPageSeo from '@/components/DynamicPageSeo';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateMetadata(props: Props): Promise<Metadata> {
  return generatePageMetadata('products', props?.searchParams, {
    title_ar: 'كتالوج المنتجات والأنظمة الهندسية المعتمدة | HEX Industrial KSA',
    title_en: 'Certified Ventilation & Water Systems Catalog | HEX Industrial KSA',
    desc_ar: 'كتالوج أنظمة HEX المعتمدة: أنظمة المياه والصرف الذكية، أنظمة التهوية الداخلية، شفاطات المطابخ التوربينية، ومواد التشطيبات المتخصصة المطابقة للمواصفات السعودية.',
    desc_en: 'Browse certified HEX MEP systems: smart water filtration, quiet EC ceiling exhaust fans, luxury floor drains, acoustic soundproof pipes, and high-velocity kitchen hood extractors.',
    route_path: '/products',
    og_image: '/assets/hero.webp',
  });
}

export default async function ProductsPage(props: Props) {
  const resolvedSearchParams = props?.searchParams ? await props.searchParams : {};
  const categoryParam = resolvedSearchParams?.category;

  // SEO Redirection: redirect legacy /products?category=XYZ to clean /products/category/XYZ
  if (categoryParam && typeof categoryParam === 'string' && categoryParam !== 'all') {
    const subParam = resolvedSearchParams.subcategory || resolvedSearchParams.sub;
    const queryString = subParam ? `?sub=${encodeURIComponent(String(subParam))}` : '';
    redirect(`/products/category/${encodeURIComponent(categoryParam)}${queryString}`);
  }

  const [rawCategories, rawProductsRes, rawSections, seo] = await Promise.all([
    getCategories(),
    getProducts(),
    getPageSections('products'),
    getPageSeo('products').catch(() => null),
  ]);

  // Ensure 100% plain extensible objects across the RSC/Client boundary to prevent _debugInfo errors
  const categories = rawCategories ? JSON.parse(JSON.stringify(rawCategories)) : [];
  const products = rawProductsRes?.data ? JSON.parse(JSON.stringify(rawProductsRes.data)) : [];
  const sections = rawSections ? JSON.parse(JSON.stringify(rawSections)) : {};

  return (
    <>
      <DynamicPageSeo pageKey="products" initialSeo={seo} />
      <ProductsContent
        initialCategories={categories}
        initialProducts={products}
        initialSections={sections}
      />
    </>
  );
}
