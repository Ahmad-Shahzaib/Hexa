import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import MarketingPageContent from '@/components/MarketingPageContent';
import { getMarketingPage } from '@/lib/marketing';
import { getRequestLang } from '@/lib/serverLang';

export const dynamic = 'force-dynamic';

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = await getMarketingPage(decodeURIComponent((await params).slug));
  if (!page) return {};
  const isEn = (await getRequestLang()) === 'en';
  const title = (isEn ? page.title_en || page.title_ar : page.title_ar || page.title_en) || '';
  const description = (isEn ? page.summary_en || page.summary_ar : page.summary_ar || page.summary_en) || '';

  return { title, description, openGraph: { title, description, images: page.image ? [page.image] : [] } };
}

export default async function Page({ params }: Props) {
  const page = await getMarketingPage(decodeURIComponent((await params).slug));
  if (!page) notFound();

  return <MarketingPageContent page={page} />;
}
