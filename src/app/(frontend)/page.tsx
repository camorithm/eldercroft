import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import { Blocks } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { getGlobals, getPageBySlug } from '@/lib/data'
import { buildPageMetadata, pageDescription } from '@/lib/metadata'
import { pageSchema } from '@/lib/schema'

export const revalidate = 300

export async function generateMetadata(): Promise<Metadata> {
  const [page, { settings }] = await Promise.all([getPageBySlug('home'), getGlobals()])
  return page ? buildPageMetadata(page, settings) : {}
}

export default async function HomePage() {
  const [page, { settings }] = await Promise.all([getPageBySlug('home'), getGlobals()])
  if (!page) notFound()
  return (
    <>
      <JsonLd graph={pageSchema(page, pageDescription(page, settings))} />
      <Blocks blocks={page.layout} business={settings.business} />
    </>
  )
}
