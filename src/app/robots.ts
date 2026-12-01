import type { MetadataRoute } from 'next'

// Tells search engines what they may read. The private dashboard and the
// API are kept out; everything public is open.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: '*',
        allow: '/',
        disallow: ['/dashboard', '/api/'],
      },
    ],
    sitemap: 'https://sdd.ie/sitemap.xml',
    host: 'https://sdd.ie',
  }
}
