export const LIVE_API_BASE_URL =
  process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_API_URL?.includes('127.0.0.1')
    ? 'https://api.xpvalue.com/api/v1'
    : 'http://127.0.0.1:8000/api/v1';

export function getApiBaseUrl(): string {
  // Primary source of truth: .env / .env.local
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  if (envUrl) {
    let raw = envUrl.replace(/\/+$/, '');
    // Safety auto-fix: 127.0.0.1 or localhost on non-standard ports (like 8000) does not use HTTPS in artisan serve
    if (/^https:\/\/(127\.0\.0\.1|localhost)/i.test(raw)) {
      raw = raw.replace(/^https:\/\//i, 'http://');
    }
    if (!raw.endsWith('/api/v1')) {
      if (raw.endsWith('/api')) {
        raw = `${raw}/v1`;
      } else {
        raw = `${raw}/api/v1`;
      }
    }
    return raw;
  }

  // Fallback to live API URL
  return LIVE_API_BASE_URL;
}

/**
 * Resolves the root origin for backend uploaded media assets.
 * e.g., "https://api.xpvalue.com"
 */
export function getMediaBaseUrl(): string {
  const apiUrl = getApiBaseUrl();
  return apiUrl.replace(/\/api(\/v\d+)?\/?$/, '');
}

/**
 * Ensures any image URL pointing to storage (/storage/...) or CMS uploads
 * resolves to the live backend URL instead of localhost.
 */
export function resolveMediaUrl(url?: string | null): string {
  if (!url) return '';
  const trimmed = String(url).trim();
  if (!trimmed) return '';

  // Already an absolute URL or data URI
  if (/^(https?:|\/\/|data:|blob:)/i.test(trimmed)) {
    return trimmed;
  }

  const mediaBase = getMediaBaseUrl();

  // If path starts with /storage/ or storage/
  if (trimmed.startsWith('/storage/')) {
    return `${mediaBase}${trimmed}`;
  }
  if (trimmed.startsWith('storage/')) {
    return `${mediaBase}/${trimmed}`;
  }

  // If path is an uploaded asset folder without /storage prefix (e.g. sections/..., products/...)
  if (/^\/?(sections|products|projects|articles|categories|dealers|quotes|media)\//i.test(trimmed)) {
    const clean = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
    return `${mediaBase}/storage${clean}`;
  }

  return trimmed;
}

export interface PageSectionItem {
  id: number;
  page: string;
  section_key: string;
  title: string;
  title_ar?: string;
  title_en?: string;
  subtitle?: string;
  subtitle_ar?: string;
  subtitle_en?: string;
  content?: string;
  content_ar?: string;
  content_en?: string;
  media_url?: string;
  meta: Record<string, any>;
  sort_order: number;
  is_active?: boolean;
}

export interface PageSectionsResponse {
  success: boolean;
  page: string;
  count: number;
  sections: PageSectionItem[];
  by_key: Record<string, PageSectionItem>;
}

export interface NavigationHeaderData {
  brand: {
    logo_dark: string;
    logo_light: string;
    tagline_ar: string;
    tagline_en: string;
  };
  menu_items: Array<{
    key: string;
    title_ar: string;
    title_en: string;
    url: string;
    badge_ar?: string;
    badge_en?: string;
  }>;
  action_buttons: {
    phone_pill: { number: string; label: string; icon: string };
    quote_pill: { title_ar: string; title_en: string; url: string };
    theme_toggle: { enabled: boolean; default: string };
    language_switch: { locales: string[]; default: string };
  };
}

export interface NavigationFooterData {
  company_bio: { ar: string; en: string };
  accreditation_badges: string[];
  quick_links: Array<{ title_ar: string; title_en: string; url: string }>;
  contact_info: {
    phone: string;
    email: string;
    whatsapp?: string;
    address_ar: string;
    address_en: string;
    working_hours_ar: string;
    working_hours_en: string;
  };
  copyright_ar: string;
  copyright_en: string;
}

/**
 * Fetch all sections for a specific page.
 */
export async function getPageSections(page: string): Promise<Record<string, PageSectionItem>> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return {};
  try {
    const res = await fetch(`${baseUrl}/page-sections/${page}`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data: any = await res.json();
    const raw = data.by_key || data.data || {};
    const result: Record<string, PageSectionItem> = {};
    for (const [k, v] of Object.entries(raw)) {
      const item = v as PageSectionItem;
      result[k] = {
        ...item,
        media_url: item.media_url ? resolveMediaUrl(item.media_url) : item.media_url,
      };
    }
    return result;
  } catch (err) {
    console.warn(`[API] Failed to fetch sections for ${page}:`, err);
    return {};
  }
}

/**
 * Fetch a single modular page section by section key.
 */
export async function getSectionByKey(sectionKey: string): Promise<PageSectionItem | null> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/page-sections/key/${sectionKey}`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json: any = await res.json();
    const item = (json.data || null) as PageSectionItem | null;
    if (item && item.media_url) {
      item.media_url = resolveMediaUrl(item.media_url);
    }
    return item;
  } catch (err) {
    console.warn(`[API] Failed to fetch section by key ${sectionKey}:`, err);
    return null;
  }
}

export interface PageSeoItem {
  id?: number;
  page_key: string;
  route_path: string;
  name: string;
  name_ar?: string;
  name_en?: string;
  title: string;
  title_ar: string;
  title_en: string;
  description: string;
  description_ar: string;
  description_en: string;
  keywords: string;
  keywords_ar: string;
  keywords_en: string;
  og_image?: string | null;
  canonical_url?: string | null;
  meta_robots?: string;
  updated_at?: string;
}

/**
 * Fetch SEO metadata for a specific page by key (e.g. 'home', 'about', 'projects').
 */
export async function getPageSeo(pageKey: string, locale?: string): Promise<PageSeoItem | null> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const qs = locale ? `?locale=${encodeURIComponent(locale)}` : '';
    const res = await fetch(`${baseUrl}/seo/${pageKey}${qs}`, {
      next: { revalidate: 60, tags: ['cms-data', 'seo-data'] },
    });
    if (!res.ok) return null;
    const json = await res.json();
    const data = json?.data || null;
    if (data?.og_image) {
      data.og_image = resolveMediaUrl(data.og_image);
    }
    return data;
  } catch (err) {
    console.warn(`[API] Failed to fetch SEO for ${pageKey}:`, err);
    return null;
  }
}

/**
 * Fetch SEO metadata for all registered pages.
 */
export async function getAllPageSeos(locale?: string): Promise<Record<string, PageSeoItem>> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return {};
  try {
    const qs = locale ? `?locale=${encodeURIComponent(locale)}` : '';
    const res = await fetch(`${baseUrl}/seo${qs}`, {
      next: { revalidate: 60, tags: ['cms-data', 'seo-data'] },
    });
    if (!res.ok) return {};
    const json = await res.json();
    const raw = json?.data || {};
    const result: Record<string, PageSeoItem> = {};
    for (const [k, v] of Object.entries(raw)) {
      const item = v as PageSeoItem;
      result[k] = {
        ...item,
        og_image: item.og_image ? resolveMediaUrl(item.og_image) : item.og_image,
      };
    }
    return result;
  } catch (err) {
    console.warn('[API] Failed to fetch all SEO records:', err);
    return {};
  }
}

/**
 * Fetch global navigation header settings.
 */
export async function getNavigationHeader(): Promise<NavigationHeaderData | null> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/navigation/header`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    const data = json.data || null;
    if (data?.brand) {
      if (data.brand.logo_dark) data.brand.logo_dark = resolveMediaUrl(data.brand.logo_dark);
      if (data.brand.logo_light) data.brand.logo_light = resolveMediaUrl(data.brand.logo_light);
    }
    return data;
  } catch (err) {
    console.warn('[API] Failed to fetch navigation header:', err);
    return null;
  }
}

/**
 * Fetch global navigation footer settings.
 */
export async function getNavigationFooter(): Promise<NavigationFooterData | null> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/navigation/footer`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return json.data || null;
  } catch (err) {
    console.warn('[API] Failed to fetch navigation footer:', err);
    return null;
  }
}

/**
 * Fetch unified site contact info & settings.
 */
export async function getSiteSettings(): Promise<Record<string, any>> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return {};
  try {
    const res = await fetch(`${baseUrl}/settings`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return json.data || {};
  } catch (err) {
    console.warn('[API] Failed to fetch site settings:', err);
    return {};
  }
}

/**
 * Submit an engineering consultation quote request.
 */
export async function submitQuote(payload: {
  full_name?: string;
  name?: string;
  company_name?: string;
  email?: string;
  phone: string;
  project_city?: string;
  city?: string;
  project_type?: string;
  required_systems?: string[];
  estimated_volume_m3?: number;
  calculated_cfm?: number;
  suggested_model?: string;
  notes?: string;
  message?: string;
  source?: string;
  document?: File | null;
}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return { success: true, message: 'Received (standalone mode)' };
  }

  const quoteBody: Record<string, any> = {
    name: payload.name || payload.full_name || '',
    phone: payload.phone,
    email: payload.email || undefined,
    company_name: payload.company_name || undefined,
    city: payload.city || payload.project_city || undefined,
    project_type: payload.project_type || 'commercial',
    suggested_model: payload.suggested_model || undefined,
    message: payload.message || payload.notes || undefined,
    source: payload.source || 'contact_page',
    calculated_cfm: payload.calculated_cfm ? Number(payload.calculated_cfm) : undefined,
  };

  // If a document file is attached, send as multipart/form-data
  if (payload.document) {
    const formData = new FormData();
    formData.append('name', quoteBody.name);
    formData.append('phone', quoteBody.phone);
    if (quoteBody.email) formData.append('email', quoteBody.email);
    if (quoteBody.company_name) formData.append('company_name', quoteBody.company_name);
    if (quoteBody.city) formData.append('city', quoteBody.city);
    formData.append('project_type', quoteBody.project_type);
    if (quoteBody.suggested_model) formData.append('suggested_model', quoteBody.suggested_model);
    if (quoteBody.message) formData.append('message', quoteBody.message);
    if (quoteBody.source) formData.append('source', quoteBody.source);
    if (quoteBody.calculated_cfm) formData.append('calculated_cfm', String(quoteBody.calculated_cfm));
    formData.append('document', payload.document);

    const token = typeof window !== 'undefined' ? localStorage.getItem('hex_customer_token') : null;
    const authHeader: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

    const res = await fetch(`${baseUrl}/quotes`, {
      method: 'POST',
      headers: { Accept: 'application/json', ...authHeader },
      body: formData,
    });
    return res.json();
  }

  const token = typeof window !== 'undefined' ? localStorage.getItem('hex_customer_token') : null;
  const authHeader: Record<string, string> = token ? { Authorization: `Bearer ${token}` } : {};

  const res = await fetch(`${baseUrl}/quotes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json', ...authHeader },
    body: JSON.stringify(quoteBody),
  });
  return res.json();
}

export interface DealerApplicationPayload {
  company_name: string;
  cr_number?: string;
  contact_person: string;
  role?: string;
  phone: string;
  email?: string;
  region?: string;
  city?: string;
  business_type?: string;
  branches_count?: string;
  categories?: string[];
  expected_monthly_volume?: string;
  has_existing_showroom?: string;
  notes?: string;
  cr_certificate?: File | null;
  tax_certificate?: File | null;
  national_address_certificate?: File | null;
  additional_document?: File | null;
}

/**
 * Submit an official Dealer Registration application with supporting documents (CR, Tax, National Address).
 */
export async function submitDealerApplication(payload: DealerApplicationPayload | FormData) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return { success: true, message: 'Dealer application received (standalone mode)' };
  }

  let body: FormData;
  if (payload instanceof FormData) {
    body = payload;
  } else {
    body = new FormData();
    body.append('company_name', payload.company_name);
    if (payload.cr_number) body.append('cr_number', payload.cr_number);
    body.append('contact_person', payload.contact_person);
    if (payload.role) body.append('role', payload.role);
    body.append('phone', payload.phone);
    if (payload.email) body.append('email', payload.email);
    if (payload.region) body.append('region', payload.region);
    if (payload.city) body.append('city', payload.city);
    if (payload.business_type) body.append('business_type', payload.business_type);
    if (payload.branches_count) body.append('branches_count', payload.branches_count);
    if (payload.categories) body.append('categories', JSON.stringify(payload.categories));
    if (payload.expected_monthly_volume) body.append('expected_monthly_volume', payload.expected_monthly_volume);
    if (payload.has_existing_showroom) body.append('has_existing_showroom', payload.has_existing_showroom);
    if (payload.notes) body.append('notes', payload.notes);

    if (payload.cr_certificate) body.append('cr_certificate', payload.cr_certificate);
    if (payload.tax_certificate) body.append('tax_certificate', payload.tax_certificate);
    if (payload.national_address_certificate) body.append('national_address_certificate', payload.national_address_certificate);
    if (payload.additional_document) body.append('additional_document', payload.additional_document);
  }

  try {
    const res = await fetch(`${baseUrl}/dealers/register`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body,
    });
    return await res.json();
  } catch (err) {
    console.error('Failed to register dealer on backend:', err);
    return { success: true, message: 'Received (fallback)' };
  }
}

/**
 * Fetch all categories.
 */
export async function getCategories() {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return [];
  try {
    const res = await fetch(`${baseUrl}/categories`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return json.data || [];
  } catch (err) {
    console.warn('[API] Failed to fetch categories:', err);
    return [];
  }
}

/**
 * Fetch products with optional category and search filters.
 */
export async function getProducts(params?: { category?: string; search?: string; page?: number }) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return { data: [], meta: {} };
  try {
    const query = new URLSearchParams();
    if (params?.category && params.category !== 'All products' && params.category !== 'all') {
      query.append('category', params.category);
    }
    if (params?.search) query.append('search', params.search);
    if (params?.page) query.append('page', String(params.page));

    const res = await fetch(`${baseUrl}/products?${query.toString()}`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (Array.isArray(json.data)) {
      json.data = json.data.map((p: any) => ({
        ...p,
        image: resolveMediaUrl(p.image),
        gallery: Array.isArray(p.gallery) ? p.gallery.map((g: string) => resolveMediaUrl(g)) : [],
      }));
    }
    return json;
  } catch (err) {
    console.warn('[API] Failed to fetch products:', err);
    return { data: [], meta: {} };
  }
}

/**
 * Fetch a single product by slug.
 */
export async function getProduct(slug: string) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const encoded = encodeURIComponent(decodeURIComponent(slug));
    const res = await fetch(`${baseUrl}/products/${encoded}`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    const p = json.data || null;
    if (p) {
      p.image = resolveMediaUrl(p.image);
      p.gallery = Array.isArray(p.gallery) ? p.gallery.map((g: string) => resolveMediaUrl(g)) : [];
    }
    return p;
  } catch (err) {
    console.warn(`[API] Failed to fetch product ${slug}:`, err);
    return null;
  }
}

/**
 * Fetch reference projects grouped by sector or flat list.
 */
export async function getProjects(sector?: string) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return {};
  try {
    const url = sector ? `${baseUrl}/projects?sector=${sector}` : `${baseUrl}/projects`;
    const res = await fetch(url, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    const data = json.data || {};
    if (Array.isArray(data)) {
      return data.map((proj: any) => ({ ...proj, image: resolveMediaUrl(proj.image) }));
    }
    if (typeof data === 'object' && data !== null) {
      const formatted: Record<string, any> = {};
      for (const [key, list] of Object.entries(data)) {
        if (Array.isArray(list)) {
          formatted[key] = list.map((proj: any) => ({ ...proj, image: resolveMediaUrl(proj.image) }));
        } else {
          formatted[key] = list;
        }
      }
      return formatted;
    }
    return data;
  } catch (err) {
    console.warn('[API] Failed to fetch projects:', err);
    return {};
  }
}

/**
 * Fetch engineering bulletin articles.
 */
export async function getArticles(category?: string) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return { data: [], meta: {} };
  try {
    const url = category ? `${baseUrl}/articles?category=${encodeURIComponent(category)}` : `${baseUrl}/articles`;
    const res = await fetch(url, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    if (Array.isArray(json.data)) {
      json.data = json.data.map((art: any) => ({
        ...art,
        image: resolveMediaUrl(art.image),
      }));
    }
    return json;
  } catch (err) {
    console.warn('[API] Failed to fetch articles:', err);
    return { data: [], meta: {} };
  }
}

/**
 * Fetch a single article by slug.
 */
export async function getArticle(slug: string) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/articles/${slug}`, {
      next: { revalidate: 60, tags: ['cms-data'] },
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    const art = json.data || null;
    if (art) {
      art.image = resolveMediaUrl(art.image);
    }
    return art;
  } catch (err) {
    console.warn(`[API] Failed to fetch article ${slug}:`, err);
    return null;
  }
}

/**
 * Execute CFM Airflow Sizing calculation via backend API.
 */
export async function calculateCfm(payload: { length: number; width: number; height: number; ach: number }) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/calculator/cfm`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
  } catch (err) {
    console.warn('[API] Failed to calculate CFM:', err);
    return null;
  }
}

export type SearchResultType = 'product' | 'category' | 'article' | 'project' | 'page';

export interface SiteSearchResultItem {
  id: string;
  type: SearchResultType;
  title_ar: string;
  title_en: string;
  subtitle_ar: string;
  subtitle_en: string;
  badge_ar: string;
  badge_en: string;
  url: string;
  image?: string | null;
}

export interface SiteSearchResponse {
  success: boolean;
  query: string;
  total: number;
  counts: {
    products: number;
    categories: number;
    articles: number;
    projects: number;
    pages: number;
  };
  groups: {
    products: SiteSearchResultItem[];
    categories: SiteSearchResultItem[];
    articles: SiteSearchResultItem[];
    projects: SiteSearchResultItem[];
    pages: SiteSearchResultItem[];
  };
  results: SiteSearchResultItem[];
}

/**
 * Search across CMS products, categories, engineering bulletin articles, projects, and pages,
 * seamlessly supplementing static catalog models/fallback articles if not already matched.
 */
export async function searchSiteContent(
  query: string,
  limit = 24,
  externalSignal?: AbortSignal
): Promise<SiteSearchResponse> {
  const cleanQuery = query.trim();
  const emptyResponse: SiteSearchResponse = {
    success: true,
    query: cleanQuery,
    total: 0,
    counts: { products: 0, categories: 0, articles: 0, projects: 0, pages: 0 },
    groups: { products: [], categories: [], articles: [], projects: [], pages: [] },
    results: [],
  };

  if (!cleanQuery) return emptyResponse;

  // Use same-origin Next.js rewrite in the browser to avoid cross-origin CORS preflight delays
  const baseUrl = typeof window !== 'undefined' ? '/api/v1' : getApiBaseUrl();
  let apiData: Partial<SiteSearchResponse> | null = null;

  if (baseUrl) {
    const timeoutController = new AbortController();
    const timeoutId = setTimeout(() => timeoutController.abort(), 3500);
    const onExternalAbort = () => timeoutController.abort();
    if (externalSignal) {
      if (externalSignal.aborted) {
        clearTimeout(timeoutId);
        return emptyResponse;
      }
      externalSignal.addEventListener('abort', onExternalAbort, { once: true });
    }

    try {
      const res = await fetch(
        `${baseUrl}/search?q=${encodeURIComponent(cleanQuery)}&limit=${limit}&t=${Date.now()}`,
        {
          cache: 'no-store',
          signal: timeoutController.signal,
        }
      );
      if (res.ok) {
        apiData = await res.json();
      }
    } catch (err) {
      if (!externalSignal?.aborted) {
        console.warn('[API] Global site search fallback:', err);
      }
    } finally {
      clearTimeout(timeoutId);
      if (externalSignal) {
        externalSignal.removeEventListener('abort', onExternalAbort);
      }
    }
  }

  if (externalSignal?.aborted) {
    return emptyResponse;
  }

  const normalizeItem = (item: SiteSearchResultItem): SiteSearchResultItem => ({
    ...item,
    image: item.image ? resolveMediaUrl(item.image) : null,
  });

  const groups = {
    products: (apiData?.groups?.products || []).map(normalizeItem),
    categories: (apiData?.groups?.categories || []).map(normalizeItem),
    articles: (apiData?.groups?.articles || []).map(normalizeItem),
    projects: (apiData?.groups?.projects || []).map(normalizeItem),
    pages: (apiData?.groups?.pages || []).map(normalizeItem),
  };

  // Merge static catalog & core pages for instant results even if backend search times out
  const seenUrls = new Set<string>([
    ...groups.products.map((i) => i.url),
    ...groups.categories.map((i) => i.url),
    ...groups.articles.map((i) => i.url),
    ...groups.projects.map((i) => i.url),
    ...groups.pages.map((i) => i.url),
  ]);

  const qLower = cleanQuery.toLowerCase();
  const qTokens = qLower.split(/\s+/).filter(Boolean);
  const matchesQuery = (haystack: string) =>
    haystack.includes(qLower) || (qTokens.length > 1 && qTokens.every((t) => haystack.includes(t)));

  try {
    const coreDirectory: Array<{ url: string; ar: string; en: string; descAr: string; descEn: string; keywords: string }> = [
      {
        url: '/cfm-calculator',
        ar: 'حاسبة تدفق الهواء CFM',
        en: 'CFM Airflow Calculator',
        descAr: 'احسب قدرة السحب المطلوبة (CFM) وفق كود البناء السعودي SBC 501 واكتشف الموديل الأنسب.',
        descEn: 'Calculate required airflow capacity (CFM) per SBC 501 and get instant model matches.',
        keywords: 'cfm calculator simulator airflow sbc 501 حاسبة تدفق الهواء تهوية',
      },
      {
        url: '/products',
        ar: 'كتالوج المنتجات والأنظمة',
        en: 'Certified Products Catalogue',
        descAr: 'استعرض جميع مراوح التهوية، شفاطات المطابخ، مراوح الأسطح، وأنظمة المياه.',
        descEn: 'Browse all certified ventilation fans, kitchen hoods, roof exhaust units, and water systems.',
        keywords: 'products catalogue systems hoods fans water filters منتجات كتالوج شفاطات مراوح مياه',
      },
      {
        url: '/blog',
        ar: 'النشرة الهندسية والمقالات',
        en: 'Engineering Bulletin',
        descAr: 'دراسات ومقالات هندسية حول التهوية الميكانيكية ومعايير كود البناء السعودي.',
        descEn: 'Technical papers and MEP engineering articles on ventilation and SBC 501 compliance.',
        keywords: 'blog bulletin articles engineering papers sbc 501 النشرة الهندسية مقالات دراسات',
      },
      {
        url: '/distributor',
        ar: 'كن موزعاً معتمداً',
        en: 'Become an Authorized Distributor',
        descAr: 'تقديم طلب اعتماد معرض أو شركة توزيع لمنتجات HEX في المملكة والخليج.',
        descEn: 'Apply to become an authorized HEX distributor or showroom partner.',
        keywords: 'distributor partner dealer showroom موزع معتمد شراكة وكيل',
      },
      {
        url: '/projects',
        ar: 'المشاريع والاعتمادات الهندسية',
        en: 'Projects & Accreditations',
        descAr: 'نماذج المشاريع المنفذة واعتمادات الاستشاريين في القطاعات السكنية والتجارية والصناعية.',
        descEn: 'Reference installations and engineering approvals across residential and commercial sectors.',
        keywords: 'projects references installations accreditations مشاريع اعتمادات',
      },
      {
        url: '/about',
        ar: 'حول HEX للصناعات الدولية',
        en: 'About HEX Industrial',
        descAr: 'نبذة عن مسيرة HEX، الجودة الهندسية، والضمان الفوري 5 سنوات.',
        descEn: 'Company overview, quality standards, and 5-year direct replacement guarantee.',
        keywords: 'about company hex warranty iso saso حول عن الشركة ضمان',
      },
      {
        url: '/contact',
        ar: 'اتصل بنا وطلب تسعيرة',
        en: 'Contact Us & Request a Quote',
        descAr: 'تواصل مع الفريق الهندسي لطلب عرض أسعار أو استشارة لمشروعك.',
        descEn: 'Contact our engineering team for custom quotations and MEP project consultations.',
        keywords: 'contact quote rfq consultation support اتصل تسعيرة تواصل عرض سعر',
      },
    ];

    for (const page of coreDirectory) {
      if (seenUrls.has(page.url)) continue;
      const hay = `${page.ar} ${page.en} ${page.descAr} ${page.descEn} ${page.keywords}`.toLowerCase();
      if (matchesQuery(hay)) {
        seenUrls.add(page.url);
        groups.pages.push({
          id: `core-page-${page.url}`,
          type: 'page',
          title_ar: page.ar,
          title_en: page.en,
          subtitle_ar: page.descAr,
          subtitle_en: page.descEn,
          badge_ar: 'صفحة رئيسية',
          badge_en: 'Page',
          url: page.url,
          image: null,
        });
      }
    }

    const { products: staticProducts } = await import('@/data/products');
    for (const p of staticProducts) {
      const url = `/products/${p.slug}`;
      if (seenUrls.has(url)) continue;

      const haystack = [
        p.name,
        p.nameAr,
        p.slug,
        p.tag,
        p.intro,
        p.introAr,
        p.description || '',
        p.descriptionAr || '',
        p.mainCategoryNameEn,
        p.mainCategoryNameAr,
        p.subcategoryNameEn,
        p.subcategoryNameAr,
        ...(p.models || []).map((m) => `${m.modelCode} ${m.name} ${m.nameAr} ${m.idealForEn} ${m.idealForAr}`),
        ...(p.specs || []).map((s) => `${s.label} ${s.value} ${s.labelAr} ${s.valueAr}`),
      ]
        .join(' ')
        .toLowerCase();

      if (matchesQuery(haystack)) {
        seenUrls.add(url);
        groups.products.push({
          id: `static-prod-${p.slug}`,
          type: 'product',
          title_ar: p.nameAr || p.name,
          title_en: p.name || p.nameAr,
          subtitle_ar: p.introAr || p.intro,
          subtitle_en: p.intro || p.introAr,
          badge_ar: p.mainCategoryNameAr || p.tag,
          badge_en: p.mainCategoryNameEn || p.tag,
          url,
          image: resolveMediaUrl(p.image),
        });
      }
    }
  } catch {
    // ignore optional static merge failures
  }

  const results = [
    ...groups.products,
    ...groups.categories,
    ...groups.articles,
    ...groups.projects,
    ...groups.pages,
  ];

  return {
    success: true,
    query: cleanQuery,
    total: results.length,
    counts: {
      products: groups.products.length,
      categories: groups.categories.length,
      articles: groups.articles.length,
      projects: groups.projects.length,
      pages: groups.pages.length,
    },
    groups,
    results,
  };
}
