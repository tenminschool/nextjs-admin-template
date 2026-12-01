import type { NextConfig } from 'next';

// prod  → NEXT_PUBLIC_API_PREFIX=,        NEXT_PUBLIC_DOMAIN=.com
// stage → NEXT_PUBLIC_API_PREFIX=stage-,  NEXT_PUBLIC_DOMAIN=.net
// local → NEXT_PUBLIC_API_PREFIX=local-,  NEXT_PUBLIC_DOMAIN=.net
// API_BASE is constructed in src/lib/api.ts from these two NEXT_PUBLIC_ vars.

// Any other site could frame the app and hand it a `tenms_token` of its own,
// signing the user into the wrong account; only HQ may embed it.
const FRAME_ANCESTORS = [
  "'self'",
  'https://hq.10minuteschool.net',
  'https://local-hq.10minuteschool.net',
  ...(process.env.NODE_ENV === 'development' ? ['http://localhost:*'] : []),
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  async headers() {
    return [
      {
        source: '/:path*',
        headers: [
          {
            key: 'Content-Security-Policy',
            value: `frame-ancestors ${FRAME_ANCESTORS.join(' ')}`,
          },
        ],
      },
    ];
  },
};

export default nextConfig;
