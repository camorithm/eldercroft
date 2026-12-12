import type { MetadataRoute } from 'next'
import { getPublishedPages } from '@/lib/data'
import { absoluteUrl, pagePath } from '@/lib/site'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = await getPublishedPages()
  return pages.map((p) => ({
    url: absoluteUrl(pagePath(p.slug)),
    lastModified: p.updatedAt,
    changeFrequency: 'monthly',
    priority: p.slug === 'home' ? 1 : p.slug === 'contact-us' ? 0.8 : 0.7,
  }))
}
