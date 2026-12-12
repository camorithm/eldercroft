import type { Metadata } from 'next'
import type { Page, SiteSetting } from '@/payload-types'
import { ogImageUrl, pagePath } from './site'
import { plain } from './text'

export function pageDescription(page: Page, settings: SiteSetting) {
  if (page.meta?.description) return page.meta.description
  const hero = page.layout?.find((b) => b.blockType === 'hero')
  return (hero && 'text' in hero && hero.text) || settings.defaultDescription || undefined
}

export function buildPageMetadata(page: Page, settings: SiteSetting): Metadata {
  const siteName = settings.siteName || 'Eldercroft'
  const path = pagePath(page.slug)
  const title =
    plain(page.meta?.title) ||
    (page.slug === 'home' ? siteName : `${plain(page.title)} – ${siteName}`)
  const description = pageDescription(page, settings)
  const metaImage = page.meta?.image && typeof page.meta.image === 'object' ? page.meta.image : null
  const defaultImage =
    settings.defaultImage && typeof settings.defaultImage === 'object'
      ? settings.defaultImage
      : null
  const hero = page.layout?.find((b) => b.blockType === 'hero')
  const heroImage =
    hero && 'image' in hero && hero.image && typeof hero.image === 'object' ? hero.image : null
  const heroHeading = hero && 'heading' in hero ? plain(hero.heading) : ''
  const fromMedia = (m: {
    url?: string | null
    width?: number | null
    height?: number | null
    alt: string
  }) => ({
    url: m.url as string,
    width: m.width ?? undefined,
    height: m.height ?? undefined,
    alt: m.alt,
  })
  const image = metaImage?.url
    ? fromMedia(metaImage)
    : heroImage?.url
      ? fromMedia(heroImage)
      : defaultImage?.url
        ? fromMedia(defaultImage)
        : {
            url: ogImageUrl(heroHeading || plain(page.title)),
            width: 1200,
            height: 630,
            alt: title,
          }

  return {
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: 'website',
      siteName,
      locale: 'en_GB',
      url: path,
      title,
      description,
      images: [image],
    },
    twitter: { card: 'summary_large_image', title, description, images: [image.url] },
  }
}
