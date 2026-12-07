import { getApiBaseUrl, resolveMediaUrl } from '@/lib/api';

export interface MarketingPage {
  slug: string;
  type: 'offer' | 'campaign' | 'landing';
  title_en: string | null;
  title_ar: string | null;
  summary_en: string | null;
  summary_ar: string | null;
  image: string | null;
  ends_at: string | null;
  body_en?: string | null;
  body_ar?: string | null;
  button_label_en?: string | null;
  button_label_ar?: string | null;
  button_url?: string | null;
  show_form?: boolean;
}

export interface Faq {
  id: number;
  topic_en: string | null;
  topic_ar: string | null;
  question_en: string | null;
  question_ar: string | null;
  answer_en: string | null;
  answer_ar: string | null;
}

async function read(path: string): Promise<any> {
  try {
    const res = await fetch(`${getApiBaseUrl()}${path}`, { next: { revalidate: 60, tags: ['cms-data'] } });
    return res.ok ? (await res.json()).data : null;
  } catch {
    return null;
  }
}

const withImage = (p: MarketingPage): MarketingPage => ({ ...p, image: p.image ? resolveMediaUrl(p.image) : null });

export async function getOffers(): Promise<MarketingPage[]> {
  const data = await read('/offers');
  return Array.isArray(data) ? data.map(withImage) : [];
}

export async function getMarketingPage(slug: string): Promise<MarketingPage | null> {
  const data = await read(`/marketing-pages/${encodeURIComponent(slug)}`);
  return data ? withImage(data) : null;
}

export async function getFaqs(): Promise<Faq[]> {
  const data = await read('/faqs');
  return Array.isArray(data) ? data : [];
}
