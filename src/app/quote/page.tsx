import type { Metadata } from 'next';
import QuoteRequestContent from '@/components/QuoteRequestContent';

export const metadata: Metadata = {
  title: 'طلب عرض سعر | Request a Quotation',
};

export default function QuotePage() {
  return <QuoteRequestContent />;
}
