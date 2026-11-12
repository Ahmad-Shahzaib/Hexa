import ArabicHome from '@/components/ArabicHome';
import EnglishHome from '@/components/EnglishHome';
import { getPageSections, getArticles } from '@/lib/api';

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export default async function Home() {
  const [sections, articlesRes] = await Promise.all([
    getPageSections('home'),
    getArticles(),
  ]);
  const initialArticles = Array.isArray(articlesRes?.data) ? articlesRes.data : [];

  return (
    <>
      <div className="ar-layout-only">
        <ArabicHome initialSections={sections} initialArticles={initialArticles} />
      </div>
      <div className="en-layout-only">
        <EnglishHome initialSections={sections} initialArticles={initialArticles} />
      </div>
    </>
  );
}
