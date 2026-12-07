import type { Metadata } from 'next';
import CompareContent from '@/components/CompareContent';

export const metadata: Metadata = {
  title: 'مقارنة المنتجات | Compare Products',
  robots: { index: false, follow: true },
};

export default function ComparePage() {
  return <CompareContent />;
}
