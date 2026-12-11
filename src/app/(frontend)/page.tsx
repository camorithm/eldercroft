import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Blocks } from '@/components/blocks'
import { getPageBySlug } from '@/lib/data'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const page = await getPageBySlug('home')
  if (!page) return {}
  const image = page.meta?.image && typeof page.meta.image === 'object' ? page.meta.image.url : null
  return {
    // Homepage uses its full SEO title without the site-name suffix.
    title: { absolute: page.meta?.title || page.title },
    description: page.meta?.description || undefined,
    alternates: { canonical: '/' },
    openGraph: image ? { images: [image] } : undefined,
  }
}

export default async function HomePage() {
  const page = await getPageBySlug('home')
  if (!page) notFound()
  return <Blocks blocks={page.layout} />
}
