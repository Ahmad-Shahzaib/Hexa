import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ProductsContent from '@/components/ProductsContent';
import { getCategories, getProducts, getPageSections } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'المنتجات والأنظمة الهندسية المعتمدة | Certified Products & Systems | HEX Industrial KSA',
  description:
    'كتالوج أنظمة HEX المعتمدة: أنظمة المياه والصرف، أنظمة التهوية الداخلية وشفاطات المطابخ، ومواد التشطيبات المتخصصة المطابقة للكود السعودي SBC.',
  alternates: {
    canonical: '/products',
  },
  openGraph: {
    title: 'المنتجات والأنظمة الهندسية المعتمدة | Certified Products & Systems | HEX Industrial KSA',
    description:
      'كتالوج أنظمة HEX المعتمدة: أنظمة المياه والصرف، أنظمة التهوية الداخلية وشفاطات المطابخ.',
    images: ['/assets/hero.webp'],
  },
};

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function ProductsPage(props: Props) {
  const resolvedSearchParams = props?.searchParams ? await props.searchParams : {};
  const categoryParam = resolvedSearchParams?.category;

  // SEO Redirection: redirect legacy /products?category=XYZ to clean /products/category/XYZ
  if (categoryParam && typeof categoryParam === 'string' && categoryParam !== 'all') {
    const subParam = resolvedSearchParams.subcategory || resolvedSearchParams.sub;
    const queryString = subParam ? `?sub=${encodeURIComponent(String(subParam))}` : '';
    redirect(`/products/category/${encodeURIComponent(categoryParam)}${queryString}`);
  }

  const [rawCategories, rawProductsRes, rawSections] = await Promise.all([
    getCategories(),
    getProducts(),
    getPageSections('products'),
  ]);

  // Ensure 100% plain extensible objects across the RSC/Client boundary to prevent _debugInfo errors
  const categories = rawCategories ? JSON.parse(JSON.stringify(rawCategories)) : [];
  const products = rawProductsRes?.data ? JSON.parse(JSON.stringify(rawProductsRes.data)) : [];
  const sections = rawSections ? JSON.parse(JSON.stringify(rawSections)) : {};

  return (
    <ProductsContent
      initialCategories={categories}
      initialProducts={products}
      initialSections={sections}
    />
  );
}
