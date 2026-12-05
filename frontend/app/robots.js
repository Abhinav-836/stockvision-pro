const SITE = 'https://stockvision-pro-sigma.vercel.app';

export default function robots() {
  return {
    rules: { userAgent: '*', allow: '/', disallow: ['/watchlist'] },
    sitemap: `${SITE}/sitemap.xml`,
  };
}
