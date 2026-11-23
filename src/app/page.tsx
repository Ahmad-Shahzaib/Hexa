import HomeClient from '@/components/HomeClient';
import { getPageSections, getArticles } from '@/lib/api';

export const revalidate = 60;

export default async function Home() {
  const [sections, articlesRes] = await Promise.all([
    getPageSections('home').catch(() => ({})),
    getArticles().catch(() => ({ data: [] })),
  ]);
  const initialArticles = Array.isArray(articlesRes?.data) ? articlesRes.data : [];

  return <HomeClient initialSections={sections} initialArticles={initialArticles} />;
}
