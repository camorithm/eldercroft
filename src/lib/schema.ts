import type { Footer, Header, Page, SiteSetting } from '@/payload-types'
import { plain } from './text'
import { absoluteUrl, pagePath, SITE_URL } from './site'

type Globals = { header: Header; footer: Footer; settings: SiteSetting }

const ORG_ID = `${SITE_URL}/#organization`
const WEBSITE_ID = `${SITE_URL}/#website`

const mediaUrl = (m: unknown): string | undefined =>
  m && typeof m === 'object' && 'url' in m && typeof m.url === 'string'
    ? absoluteUrl(m.url)
    : undefined

/** Flattens Lexical rich text to plain text (for FAQ answers in structured data). */
export function lexicalToText(node: unknown): string {
  if (!node || typeof node !== 'object') return ''
  const n = node as { text?: string; children?: unknown[]; root?: unknown; type?: string }
  if (n.root) return lexicalToText(n.root).trim()
  if (typeof n.text === 'string') return n.text
  const inner = (n.children ?? []).map(lexicalToText).join('')
  return n.type === 'paragraph' || n.type === 'heading' || n.type === 'listitem'
    ? `${inner}\n`
    : inner
}

const firstHeroImage = (page?: Page | null) => {
  const hero = page?.layout?.find((b) => b.blockType === 'hero')
  return hero && 'image' in hero ? mediaUrl(hero.image) : undefined
}

/** schema.org NursingHome (a LocalBusiness / MedicalOrganization) for Eldercroft. */
export function organizationSchema({ header, footer, settings }: Globals, home?: Page | null) {
  const b = settings.business ?? {}
  const sameAs = [...(footer.socials?.map((s) => s.url) ?? []), b.cqcUrl].filter(Boolean)
  const image = mediaUrl(settings.defaultImage) ?? firstHeroImage(home)
  return {
    '@type': 'NursingHome',
    '@id': ORG_ID,
    name: settings.siteName || 'Eldercroft',
    ...(b.legalName ? { legalName: b.legalName } : {}),
    description: settings.defaultDescription || undefined,
    url: `${SITE_URL}/`,
    logo: mediaUrl(header.logo) ?? absoluteUrl('/logo.png'),
    ...(image ? { image } : {}),
    ...(b.phone ? { telephone: b.phone } : {}),
    ...(b.email ? { email: b.email } : {}),
    ...(b.streetAddress
      ? {
          address: {
            '@type': 'PostalAddress',
            streetAddress: b.streetAddress,
            addressLocality: b.locality || undefined,
            addressRegion: b.region || undefined,
            postalCode: b.postcode || undefined,
            addressCountry: 'GB',
          },
        }
      : {}),
    ...(b.latitude && b.longitude
      ? { geo: { '@type': 'GeoCoordinates', latitude: b.latitude, longitude: b.longitude } }
      : {}),
    ...(b.areaServed?.length
      ? { areaServed: b.areaServed.map((name) => ({ '@type': 'AdministrativeArea', name })) }
      : {}),
    ...(b.openingHours ? { openingHours: b.openingHours } : {}),
    ...(sameAs.length ? { sameAs } : {}),
    knowsAbout: ['Dementia care', 'Residential care', 'Personal care'],
  }
}

export function websiteSchema(settings: SiteSetting) {
  return {
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    url: `${SITE_URL}/`,
    name: settings.siteName || 'Eldercroft',
    inLanguage: 'en-GB',
    publisher: { '@id': ORG_ID },
  }
}

/** WebPage + BreadcrumbList + FAQPage (when the page has FAQs) for one CMS page. */
export function pageSchema(page: Page, description?: string) {
  const url = absoluteUrl(pagePath(page.slug))
  const name = plain(page.meta?.title || page.title)
  const graph: Record<string, unknown>[] = [
    {
      '@type': 'WebPage',
      '@id': `${url}#webpage`,
      url,
      name,
      ...(description ? { description } : {}),
      isPartOf: { '@id': WEBSITE_ID },
      about: { '@id': ORG_ID },
      inLanguage: 'en-GB',
      ...(firstHeroImage(page) ? { primaryImageOfPage: firstHeroImage(page) } : {}),
      dateModified: page.updatedAt,
      ...(page.slug !== 'home' ? { breadcrumb: { '@id': `${url}#breadcrumb` } } : {}),
    },
  ]
  if (page.slug !== 'home') {
    graph.push({
      '@type': 'BreadcrumbList',
      '@id': `${url}#breadcrumb`,
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
        { '@type': 'ListItem', position: 2, name: plain(page.title), item: url },
      ],
    })
  }
  const faqs = (page.layout ?? []).flatMap((b) => (b.blockType === 'faq' ? (b.items ?? []) : []))
  if (faqs.length) {
    graph.push({
      '@type': 'FAQPage',
      '@id': `${url}#faq`,
      mainEntity: faqs.map((f) => ({
        '@type': 'Question',
        name: f.question,
        acceptedAnswer: { '@type': 'Answer', text: lexicalToText(f.answer).trim() },
      })),
    })
  }
  return graph
}
