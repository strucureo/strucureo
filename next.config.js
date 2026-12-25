/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    optimizePackageImports: ['lucide-react']
  },
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: 'images.unsplash.com' }
    ]
  },
  async redirects() {
    const legacyLocales = ['en-US', 'en-AE', 'de-DE', 'ru-RU', 'en', 'de', 'ru'];
    // Exact root matches must come before :path+ wildcards so Next.js always
    // emits a valid non-empty Location header (e.g., /en-US -> /).
    return [
      ...legacyLocales.map((locale) => ({
        source: `/${locale}`,
        destination: '/',
        permanent: true,
      })),
      ...legacyLocales.map((locale) => ({
        source: `/${locale}/:path+`,
        destination: '/:path+',
        permanent: true,
      })),
    ];
  }
};

module.exports = nextConfig;
