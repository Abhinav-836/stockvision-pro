const SITE = 'https://stockvision-pro-sigma.vercel.app';

// A few popular tickers give search engines a way into the stock pages.
const POPULAR = ['AAPL', 'MSFT', 'NVDA', 'GOOGL', 'AMZN', 'TSLA', 'RELIANCE.NS', 'TCS.NS', 'INFY.NS', 'HDFCBANK.NS'];

export default function sitemap() {
  return [
    { url: SITE, changeFrequency: 'daily', priority: 1 },
    { url: `${SITE}/compare`, changeFrequency: 'weekly', priority: 0.6 },
    ...POPULAR.map((s) => ({ url: `${SITE}/stock/${encodeURIComponent(s)}`, changeFrequency: 'daily', priority: 0.5 })),
    { url: `${SITE}/terms`, changeFrequency: 'yearly', priority: 0.2 },
  ];
}
