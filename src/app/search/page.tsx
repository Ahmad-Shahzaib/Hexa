import type { Metadata } from 'next';
import SearchResultsContent from '@/components/SearchResultsContent';
import { searchSiteContent } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export const metadata: Metadata = {
  title: 'البحث في الموقع | Site Search | HEX Industrial KSA',
  description:
    'ابحث في منتجات HEX المعتمدة، حاسبة CFM، المشاريع الهندسية، والنشرة الهندسية.',
};

type Props = {
  searchParams?: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function SearchPage(props: Props) {
  const resolved = props?.searchParams ? await props.searchParams : {};
  const q = typeof resolved.q === 'string' ? resolved.q : '';

  const initialResults = await searchSiteContent(q, 50);

  return <SearchResultsContent initialQuery={q} initialResults={initialResults} />;
}
