declare module 'next-pwa' {
  import { NextConfig } from 'next';

  interface PWAOptions {
    dest: string;
    register?: boolean;
    skipWaiting?: boolean;
    disable?: boolean;
    scope?: string;
    sw?: string;
    cacheOnFrontEndNav?: boolean;
    aggressiveFrontEndNavCache?: boolean;
    reloadOnOnline?: boolean;
    swMinify?: boolean;
    mode?: 'production' | 'development' | 'lightweight';
    fallbacks?: {
      [key: string]: string;
    };
    cache?: {
      [key: string]: string[];
    };
    dynamic?: {
      [key: string]: string[];
    };
  }

  function withPWA(config: PWAOptions): (nextConfig: NextConfig) => NextConfig;
  export default withPWA;
}