/**
 * Images hosted on assets.zyrosite.com are already optimized by their CDN, and the production
 * server's image proxy (/_next/image) cannot fetch them (HTTP 500). Those are loaded directly
 * by the visitor's browser instead (`unoptimized`).
 */
export function isDirectImage(src: unknown): boolean {
  return typeof src === 'string' && /^https?:\/\/assets\.zyrosite\.com\//i.test(src);
}
