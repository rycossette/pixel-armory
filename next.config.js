// Report-only CSP: Next's inline scripts make an enforced strict policy risky, so this logs
// violations without blocking. Third parties: Google Fonts, Alpine.js on unpkg, YouTube thumbnails.
const csp = [
  "default-src 'self'",
  "base-uri 'self'",
  "object-src 'none'",
  "frame-ancestors 'none'",
  "form-action 'self'",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://unpkg.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "font-src 'self' data: https://fonts.gstatic.com",
  "img-src 'self' data: blob: https://img.youtube.com https://i.ytimg.com",
  "media-src 'self'",
  "connect-src 'self'",
  "frame-src 'self' https://www.youtube.com https://www.youtube-nocookie.com",
].join('; ');

const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=(), usb=()' },
  { key: 'Strict-Transport-Security', value: 'max-age=63072000; includeSubDomains' },
  { key: 'Content-Security-Policy-Report-Only', value: csp },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  poweredByHeader: false,
  async headers() {
    return [{ source: '/(.*)', headers: securityHeaders }];
  },
  webpack: (config) => {
    config.resolve.modules.push(__dirname);
    return config;
  },
  pageExtensions: ['js', 'jsx'], // Optional: if you want Next.js to recognize custom extensions like JSX
  trailingSlash: true, // Optional: to ensure URLs end with a slash (e.g., /about/)
  reactStrictMode: true, // Optional: enables React's Strict Mode in development for catching potential issues
  swcMinify: true, // Optional: enables SWC for faster builds and smaller bundles
};

module.exports = nextConfig;
