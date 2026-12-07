import type { Metadata } from 'next';
import WarrantyContent from '@/components/WarrantyContent';
import { getProducts } from '@/lib/api';

export const revalidate = 60;

export const metadata: Metadata = {
  title: 'الضمان وخدمة ما بعد البيع | Warranty & After-Sales',
};

export default async function WarrantyPage() {
  const res = await getProducts().catch(() => null);
  const products = (Array.isArray(res?.data) ? res.data : []).map((p: any) => ({
    slug: String(p.slug),
    name: String(p.name_en || p.name || p.slug),
    nameAr: String(p.name_ar || p.name || p.slug),
  }));

  return <WarrantyContent products={products} />;
}
