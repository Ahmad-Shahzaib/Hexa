import type { Metadata } from 'next';
import FaqContent from '@/components/FaqContent';
import { getFaqs } from '@/lib/marketing';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: 'الأسئلة الشائعة | FAQ',
};

export default async function FaqPage() {
  return <FaqContent faqs={await getFaqs()} />;
}
