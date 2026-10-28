/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  async rewrites() {
    return [
      {
        source: '/storage/:path*',
        destination: 'https://api.xpvalue.com/storage/:path*',
      },
      {
        source: '/api/v1/:path*',
        destination: 'https://api.xpvalue.com/api/v1/:path*',
      },
    ];
  },
};

export default nextConfig;
