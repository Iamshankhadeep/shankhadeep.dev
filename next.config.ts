import type { NextConfig } from "next";

// Import the bundle analyzer plugin using ES module syntax
import bundleAnalyzer from '@next/bundle-analyzer';

const withBundleAnalyzer = bundleAnalyzer({
  enabled: process.env.ANALYZE === 'true',
});

const nextConfig: NextConfig = {
  /* config options here */
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'picsum.photos',
        port: '',
        pathname: '/**',
      },
    ],
  },
  // Standalone static sites in public/ (The Carrying City is a Vite build; 100-films is a gallery of
  // one hundred live HTML films): serve each one's index for the bare path.
  async headers() {
    return [{ source: '/stillwave/sw.js', headers: [{ key: 'Service-Worker-Allowed', value: '/stillwave' }] }];
  },
  async rewrites() {
    return [
      { source: '/stillwave', destination: '/stillwave/index.html' },
      { source: '/carrying-city', destination: '/carrying-city/index.html' },
      { source: '/100-films', destination: '/100-films/index.html' },
      { source: '/mayura', destination: '/mayura/index.html' },
      { source: '/dwarka', destination: '/dwarka/index.html' },
    ];
  },
};

// Wrap the config with the bundle analyzer
export default withBundleAnalyzer(nextConfig);
