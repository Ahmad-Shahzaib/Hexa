import { getRequestLang } from '@/lib/serverLang';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getArticle as getLocalArticle, articles as localArticles } from '@/data/blog';
import { getArticle, getArticles } from '@/lib/api';
import ArticleDetailContent from '@/components/ArticleDetailContent';

type Props = {
  params: Promise<{ slug: string }>;
  searchParams?: Promise<{ cms_preview?: string; lang?: string }>;
};

export const dynamic = 'force-dynamic';

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { slug } = await params;
  const sp = searchParams ? await searchParams : {};
  const reqLang = sp?.lang;
  const isEn = reqLang === 'en' || reqLang === 'ar' ? reqLang === 'en' : (await getRequestLang()) === 'en';
  const cmsArticle: any = await getArticle(slug);
  const article: any = cmsArticle || getLocalArticle(slug);

  if (!article) {
    return { title: 'Article Preview | HEX Engineering Bulletin' };
  }

  // Search-engine fields from the CMS (Article SEO), with the article itself as the fallback
  const title =
    (isEn ? article.meta_title_en : article.meta_title_ar) ||
    `${(isEn ? article.title_en : article.title_ar) || article.title_en || article.title_ar || article.title} | HEX Engineering Bulletin`;
  const description =
    (isEn ? article.meta_description_en : article.meta_description_ar) ||
    (isEn ? article.excerpt_en : article.excerpt_ar) ||
    article.excerpt_en || article.excerpt_ar || article.excerpt || '';
  const keywordsRaw = (isEn ? article.meta_keywords_en : article.meta_keywords_ar) || '';
  const keywords = typeof keywordsRaw === 'string' ? keywordsRaw.split(',').map((k: string) => k.trim()).filter(Boolean) : [];
  const image = article.og_image || article.image;
  const canonical = article.canonical_url || `/blog/${slug}`;

  return {
    title,
    description,
    keywords,
    alternates: { canonical },
    robots: article.meta_robots || 'index, follow',
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'article',
      images: image ? [{ url: image, width: 1200, height: 630, alt: title }] : [],
    },
    twitter: { card: 'summary_large_image', title, description, images: image ? [image] : [] },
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
