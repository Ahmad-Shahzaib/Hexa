import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle as getLocalArticle, articles as localArticles } from '@/data/blog';
import { getArticle, getArticles } from '@/lib/api';
import ArticleDetailContent from '@/components/ArticleDetailContent';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ cms_preview?: string }>;
};

export const dynamic = 'force-dynamic';
export const fetchCache = 'force-no-store';
export const revalidate = 0;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const cmsArticle = await getArticle(slug);
  const article = cmsArticle || getLocalArticle(slug);

  if (!article) {
    return { title: 'Article Preview | HEX Engineering Bulletin' };
  }

  return {
    title: `${article.title_en || article.title_ar || article.title} | HEX Engineering Bulletin`,
    description: article.excerpt_en || article.excerpt_ar || article.excerpt || '',
  };
}

export default async function ArticlePage({ params, searchParams }: Props) {
  const { slug } = await params;
  const resolvedSearch = searchParams ? await searchParams : {};
  const isPreview = resolvedSearch?.cms_preview === '1';

  const [cmsArticle, listRes] = await Promise.all([
    getArticle(slug),
    getArticles(),
  ]);

  let article = cmsArticle || getLocalArticle(slug);
  if (!article && isPreview) {
    article = {
      id: 0,
      slug,
      category: 'Preview Draft',
      title_ar: 'معاينة مسودة المقال الهندسي...',
      title_en: 'Loading Draft Engineering Bulletin Preview...',
      excerpt_ar: '',
      excerpt_en: '',
      content_ar: '',
      content_en: '',
      image: '/assets/about-engineering.webp',
      published_at: new Date().toISOString().slice(0, 10),
    };
  }
  if (!article) notFound();

  const relatedSource = Array.isArray(listRes?.data) && listRes.data.length > 0
    ? listRes.data
    : localArticles;
  const related = relatedSource.filter((item: any) => item.slug !== slug).slice(0, 3);

  return (
    <ArticleDetailContent
      slug={slug}
      initialArticle={article}
      initialRelated={related}
    />
  );
}
