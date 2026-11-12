import type { NextConfig } from 'next';

const config: NextConfig = {
  // Separate preview builds avoid overwriting a running production server.
  distDir: process.env.LMS_BUILD_DIR || '.next',
  turbopack: { root: process.cwd() },
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: [
      { key: 'X-Content-Type-Options', value: 'nosniff' },
      { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
      { key: 'X-Frame-Options', value: 'DENY' },
    ] }];
  },
};

export default config;
