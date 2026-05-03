import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  transpilePackages: ['@multi-zones-nextjs/ui'],
  // Multi-zone configuration - defines which zones exist and their URLs
  // The host app routes to different zones based on these rewrites
  async rewrites() {
    return [
      // Dashboard zone routes - proxy to dashboard zone
      {
        source: '/dashboard/:path*',
        destination: 'http://localhost:3001/dashboard/:path*',
      },
      // Settings zone routes - proxy to settings zone
      {
        source: '/settings/:path*',
        destination: 'http://localhost:3002/settings/:path*',
      },
      // Maintenance Schedule zone routes - proxy to maintenance zone
      {
        source: '/maintenance/:path*',
        destination: 'http://localhost:3003/maintenance/:path*',
      },
    ];
  },
};

export default nextConfig;