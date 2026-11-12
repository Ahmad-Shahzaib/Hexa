import type { Metadata } from 'next';
import { redirect } from 'next/navigation';
import ProductsContent from '@/components/ProductsContent';
import { getCategories, getProducts } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

type Props = {
  params: Promise<{ categorySlug: string }>;
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export async function generateStaticParams() {
  try {
    const categories = await getCategories();
    return (categories || []).map((c: any) => ({
      categorySlug: c.slug || String(c.id),
    }));
  } catch (err) {
    return [];
  }
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { categorySlug } = await params;
  const decodedSlug = decodeURIComponent(categorySlug);

  if (decodedSlug === 'all') {
    return {
      title: 'جميع المنتجات والأنظمة الهندسية المعتمدة | HEX Industrial KSA',
    };
  }

  const rawCategories = await getCategories();
  const categories = rawCategories ? JSON.parse(JSON.stringify(rawCategories)) : [];
  const currentCat = (categories || []).find(
    (c: any) => c.slug === decodedSlug || String(c.id) === decodedSlug || c.slug === categorySlug
  );

  const titleAr = currentCat?.name_ar || currentCat?.name || decodedSlug;
  const titleEn = currentCat?.name_en || currentCat?.name || decodedSlug;

  return {
    title: `${titleAr} (${titleEn}) — كتالوج الأنظمة المعتمدة | HEX Industrial KSA`,
    description: `استكشف أنظمة ومعدات ${titleAr} المعتمدة من HEX وفق كود البناء السعودي SBC 501 والمواصفات القياسية SASO مع ضمان 5 سنوات استبدال فوري.`,
    alternates: {
      canonical: `/products/category/${encodeURIComponent(decodedSlug)}`,
    },
    openGraph: {
      title: `${titleAr} (${titleEn}) | HEX Industrial KSA`,
      description: `حلول ومعدات ${titleAr} المعتمدة للمشاريع السكنية والتجارية بالمملكة.`,
      images: ['/assets/hero.webp'],
    },
  };
}

export default async function CategoryProductsPage({ params }: Props) {
  const { categorySlug } = await params;
  const decodedSlug = decodeURIComponent(categorySlug);

  if (decodedSlug === 'all') {
    redirect('/products');
  }

  const [rawCategories, rawProductsRes] = await Promise.all([
    getCategories(),
    getProducts(),
  ]);

  // Ensure 100% plain extensible objects across the RSC/Client boundary to prevent _debugInfo errors
  const categories = rawCategories ? JSON.parse(JSON.stringify(rawCategories)) : [];
  const products = rawProductsRes?.data ? JSON.parse(JSON.stringify(rawProductsRes.data)) : [];

  const currentCat = categories.find(
    (c: any) => c.slug === decodedSlug || String(c.id) === decodedSlug || c.slug === categorySlug
  ) || null;

  return (
    <ProductsContent
      initialCategories={categories}
      initialProducts={products}
      initialCategorySlug={currentCat?.slug || decodedSlug}
      categoryData={currentCat}
    />
  );
}
