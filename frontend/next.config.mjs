// The backend URL is inlined at build time.
// NEXT_PUBLIC_API_URL is the Next.js name; VITE_API_URL is read too so the
// variable already set in the Vercel project for the old Vite build keeps
// working without touching the dashboard.
const apiUrl =
  process.env.NEXT_PUBLIC_API_URL ||
  process.env.VITE_API_URL ||
  (process.env.NODE_ENV === 'development'
    ? 'http://localhost:8000'
    : 'https://stockvision-pro-jbve.onrender.com');

// Blocks other sites from framing the app (clickjacking), stops MIME sniffing
// and trims Referer headers. The CSP only sets directives that cannot break
// Next.js scripts; a full script-src policy would need per-request nonces.
const securityHeaders = [
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=(), payment=()' },
  { key: 'Content-Security-Policy', value: "frame-ancestors 'none'; base-uri 'self'; object-src 'none'" },
];

/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  env: {
    NEXT_PUBLIC_API_URL: apiUrl.replace(/\/$/, ''),
  },
};

export default nextConfig;