import type { Metadata } from 'next';
import ProductsContent from '@/components/ProductsContent';

export const metadata: Metadata = {
  title: 'المنتجات والأنظمة الهندسية المعتمدة | Certified Products & Systems | HEX Industrial KSA',
  description:
    'كتالوج أنظمة HEX المعتمدة: أنظمة المياه والصرف، أنظمة التهوية الداخلية وشفاطات المطابخ، ومواد التشطيبات المتخصصة المطابقة للكود السعودي SBC.',
  openGraph: {
    title: 'المنتجات والأنظمة الهندسية المعتمدة | Certified Products & Systems | HEX Industrial KSA',
    description:
      'كتالوج أنظمة HEX المعتمدة: أنظمة المياه والصرف، أنظمة التهوية الداخلية وشفاطات المطابخ.',
    images: ['/assets/hero.webp'],
  },
};

export default function ProductsPage() {
  return <ProductsContent />;
}
