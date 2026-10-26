export function getApiBaseUrl(): string {
  // Primary source of truth: .env / .env.local
  if (process.env.NEXT_PUBLIC_API_URL) {
    return process.env.NEXT_PUBLIC_API_URL.replace(/\/$/, '');
  }

  // Fallback for development if .env is missing
  if (typeof window !== 'undefined') {
    const hostname = window.location.hostname;
    const isLocalhost =
      hostname === 'localhost' ||
      hostname === '127.0.0.1' ||
      hostname === '0.0.0.0';
    if (isLocalhost) {
      return 'http://127.0.0.1:8000/api/v1';
    }
  }

  return 'http://127.0.0.1:8000/api/v1';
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
      next: { revalidate: 0 },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const data: any = await res.json();
    return data.by_key || data.data || {};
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
      next: { revalidate: 0 },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json: any = await res.json();
    return json.data || null;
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
    const res = await fetch(`${baseUrl}/navigation/header`, {
      next: { revalidate: 0 },
      cache: 'no-store',
    });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return json.data || null;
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
      next: { revalidate: 0 },
      cache: 'no-store',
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
 * Submit an engineering consultation quote request.
 */
export async function submitQuote(payload: {
  full_name: string;
  company_name?: string;
  email: string;
  phone: string;
  project_city?: string;
  project_type?: string;
  required_systems?: string[];
  estimated_volume_m3?: number;
  calculated_cfm?: number;
  notes?: string;
  source?: string;
  document?: File | null;
}) {
  const baseUrl = getApiBaseUrl();
  if (!baseUrl) {
    return { success: true, message: 'Received (standalone mode)' };
  }

  // If a document file is attached, send as multipart/form-data
  if (payload.document) {
    const formData = new FormData();
    formData.append('name', payload.full_name);
    formData.append('phone', payload.phone);
    if (payload.email) formData.append('email', payload.email);
    if (payload.company_name) formData.append('company_name', payload.company_name);
    if (payload.project_city) formData.append('city', payload.project_city);
    if (payload.project_type) formData.append('project_type', payload.project_type);
    if (payload.notes) formData.append('message', payload.notes);
    if (payload.source) formData.append('source', payload.source);
    if (payload.calculated_cfm) formData.append('calculated_cfm', String(payload.calculated_cfm));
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
    body: JSON.stringify(payload),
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
    const res = await fetch(`${baseUrl}/categories`, { next: { revalidate: 60 } });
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
    if (params?.category && params.category !== 'All products') query.append('category', params.category);
    if (params?.search) query.append('search', params.search);
    if (params?.page) query.append('page', String(params.page));

    const res = await fetch(`${baseUrl}/products?${query.toString()}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    return await res.json();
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
    const res = await fetch(`${baseUrl}/products/${slug}`, { next: { revalidate: 60 } });
    if (!res.ok) throw new Error(`HTTP error ${res.status}`);
    const json = await res.json();
    return json.data || null;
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
    return json.data || {};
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
    return await res.json();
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
    return json.data || null;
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
