import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // SEO Redirection: /products?category=XYZ -> 308 Permanent Redirect to /products/category/XYZ
  if (pathname === '/products') {
    const category = searchParams.get('category');
    if (category && category !== 'all') {
      const url = request.nextUrl.clone();
      url.pathname = `/products/category/${encodeURIComponent(category)}`;
      url.searchParams.delete('category');
      return NextResponse.redirect(url, 308);
    }
  }

  // SEO Redirection: /products/category/all -> 308 Permanent Redirect to /products
  if (pathname === '/products/category/all') {
    const url = request.nextUrl.clone();
    url.pathname = '/products';
    return NextResponse.redirect(url, 308);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/products', '/products/category/all'],
};
