import { headers } from 'next/headers';

export type SiteLanguage = 'ar' | 'en';

/**
 * The visitor's language as decided by middleware (?lang= first, then the saved cookie, default Arabic).
 * Lets the server render the right language straight away instead of Arabic first.
 */
export async function getRequestLang(): Promise<SiteLanguage> {
  try {
    const h = await headers();
    return h.get('x-hex-lang') === 'en' ? 'en' : 'ar';
  } catch {
    return 'ar';
  }
}
