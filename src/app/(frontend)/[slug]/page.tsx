import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound, permanentRedirect } from 'next/navigation'
import { Blocks } from '@/components/blocks'
import { JsonLd } from '@/components/JsonLd'
import { getGlobals, getPageBySlug } from '@/lib/data'
import { buildPageMetadata, pageDescription } from '@/lib/metadata'
import { pageSchema } from '@/lib/schema'

export const revalidate = 300

// Render on first request, then cache (revalidated when the page is edited in the CMS).
export async function generateStaticParams() {
  return []
}

type Props = { params: Promise<{ slug: string }> }

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const [page, { settings }] = await Promise.all([getPageBySlug(slug), getGlobals()])
  return page ? buildPageMetadata(page, settings) : {}
}

export default async function Page({ params }: Props) {
  const { slug } = await params
  if (slug === 'home') permanentRedirect('/')
  const [page, { settings }] = await Promise.all([getPageBySlug(slug), getGlobals()])
  if (!page) notFound()
  return (
    <>
      <JsonLd graph={pageSchema(page, pageDescription(page, settings))} />
      <nav aria-label="Breadcrumb" className="breadcrumb">
        <div className="container">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li aria-current="page">{page.title}</li>
          </ol>
        </div>
      </nav>
      <Blocks blocks={page.layout} business={settings.business} />
    </>
  )
}
