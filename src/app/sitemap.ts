import type { MetadataRoute } from 'next'

// The list of public pages, so search engines find them without guessing.
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    {
      url: 'https://sdd.ie',
      lastModified: new Date(),
      changeFrequency: 'monthly',
      priority: 1,
    },
  ]
}
