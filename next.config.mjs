/** @type {import('next').NextConfig} */
const rawApi = process.env.NEXT_PUBLIC_API_URL || 'http://127.0.0.1:8000/api/v1';
const backendOrigin = rawApi.replace(/\/api(\/v\d+)?\/?$/, '');

const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/storage/:path*',
        destination: `${backendOrigin}/storage/:path*`,
      },
      {
        source: '/api/v1/:path*',
        destination: `${backendOrigin}/api/v1/:path*`,
      },
    ];
  },
};

export default nextConfig;
