import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

const LANG_COOKIE = 'hex-language';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Which language does this visitor use? ?lang= wins, then the saved cookie, default Arabic.
  const queryLang = searchParams.get('lang');
  const cookieLang = request.cookies.get(LANG_COOKIE)?.value;
  const lang = queryLang === 'en' || queryLang === 'ar' ? queryLang : cookieLang === 'en' ? 'en' : 'ar';
  const requestHeaders = new Headers(request.headers);
  requestHeaders.set('x-hex-lang', lang);
  const withLang = (res: NextResponse) => {
    if ((queryLang === 'en' || queryLang === 'ar') && queryLang !== cookieLang) {
      res.cookies.set(LANG_COOKIE, queryLang, { path: '/', maxAge: 60 * 60 * 24 * 365, sameSite: 'lax' });
    }
    return res;
  };

  // SEO Redirection: /products?category=XYZ -> 308 Permanent Redirect to /products/category/XYZ
  if (pathname === '/products') {
    const category = searchParams.get('category');
    if (category && category !== 'all') {
      const url = request.nextUrl.clone();
      url.pathname = `/products/category/${encodeURIComponent(category)}`;
      url.searchParams.delete('category');
      return withLang(NextResponse.redirect(url, 308));
    }
  }

  // SEO Redirection: /products/category/all -> 308 Permanent Redirect to /products
  if (pathname === '/products/category/all') {
    const url = request.nextUrl.clone();
    url.pathname = '/products';
    return withLang(NextResponse.redirect(url, 308));
  }

  return withLang(NextResponse.next({ request: { headers: requestHeaders } }));
}

export const config = {
  // every page (not files, images or API calls)
  matcher: ['/((?!_next/|api/|assets/|storage/|favicon.ico|robots.txt|sitemap.xml|.*\\..*).*)'],
};
