import type { Metadata } from 'next'
import { notFound, permanentRedirect } from 'next/navigation'
import { Blocks } from '@/components/blocks'
import { getPageBySlug } from '@/lib/data'

export const revalidate = 300

// Render on first request, then cache (revalidated when the page is edited in the CMS).
export async function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const page = await getPageBySlug(slug)
  if (!page) return {}
  const image = page.meta?.image && typeof page.meta.image === 'object' ? page.meta.image.url : null
  return {
    title: page.meta?.title ? { absolute: page.meta.title } : page.title,
    description: page.meta?.description || undefined,
    alternates: { canonical: `/${slug}` },
    openGraph: image ? { images: [image] } : undefined,
  }
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (slug === 'home') permanentRedirect('/')
  const page = await getPageBySlug(slug)
  if (!page) notFound()
  return <Blocks blocks={page.layout} />
}
