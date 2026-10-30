export const LIVE_API_BASE_URL =
  process.env.NODE_ENV === 'production' && !process.env.NEXT_PUBLIC_API_URL?.includes('127.0.0.1')
    ? 'https://api.xpvalue.com/api/v1'
    : 'http://127.0.0.1:8000/api/v1';

export function getApiBaseUrl(): string {
  // Primary source of truth: .env / .env.local
  const envUrl = process.env.NEXT_PUBLIC_API_URL;
  if (envUrl) {
    let raw = envUrl.replace(/\/+$/, '');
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
    const res = await fetch(`${baseUrl}/page-sections/${page}?t=${Date.now()}`, {
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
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
    const res = await fetch(`${baseUrl}/page-sections/key/${sectionKey}?t=${Date.now()}`, {
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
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

/**
 * Fetch global navigation header settings.
 */
export async function getNavigationHeader(): Promise<NavigationHeaderData | null> {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) return null;
  try {
    const res = await fetch(`${baseUrl}/navigation/header?t=${Date.now()}`, {
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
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
    const res = await fetch(`${baseUrl}/navigation/footer?t=${Date.now()}`, {
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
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
    const res = await fetch(`${baseUrl}/settings?t=${Date.now()}`, {
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: {
        'Cache-Control': 'no-cache, no-store, must-revalidate',
        Pragma: 'no-cache',
      },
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

    const res = await fetch(`${baseUrl}/quotes`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: formData,
    });
    return res.json();
  }

  const res = await fetch(`${baseUrl}/quotes`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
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
    const res = await fetch(`${baseUrl}/categories?t=${Date.now()}`, {
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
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
      next: { revalidate: 0 },
      cache: 'no-store',
      headers: { 'Cache-Control': 'no-cache', Pragma: 'no-cache' },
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
    const res = await fetch(`${baseUrl}/products/${encoded}`, { next: { revalidate: 60 } });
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
    const res = await fetch(url, { next: { revalidate: 60 } });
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
    const res = await fetch(url, { next: { revalidate: 60 } });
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
    const res = await fetch(`${baseUrl}/articles/${slug}`, { next: { revalidate: 60 } });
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
