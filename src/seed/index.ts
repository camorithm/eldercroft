/**
 * Seeds the CMS with the content from the original WordPress site (eldercroft.co.uk).
 * Safe to re-run: pages are upserted by slug and globals are overwritten.
 *
 *   pnpm seed
 *
 * Images: put files in src/seed/images/ with the names below, or the script will
 * try to download them from the old WordPress site. Missing images are skipped.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'
import { paragraph, paras, richText } from './lexical'

const dirname = path.dirname(fileURLToPath(import.meta.url))
const WP = 'https://eldercroft.co.uk/wp-content/uploads'

const images = {
  logo: { file: 'eldercroft.png', url: `${WP}/2023/03/eldercroft.png`, alt: 'Eldercroft' },
  icon: { file: 'icon.png', url: `${WP}/2023/03/icon.png`, alt: 'Eldercroft icon' },
  care: {
    file: 'high-quality-care.png',
    url: `${WP}/2023/06/2.png`,
    alt: 'Carer supporting a resident at Eldercroft',
  },
  dementia: {
    file: 'dementia-care.png',
    url: `${WP}/2025/03/image-1-1.png`,
    alt: 'Resident enjoying an activity at Eldercroft',
  },
} as const

async function loadImage(payload: Payload, key: keyof typeof images): Promise<number | null> {
  const img = images[key]
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: img.file } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0].id

  let data: Buffer | null = null
  try {
    data = await fs.readFile(path.join(dirname, 'images', img.file))
  } catch {
    try {
      const res = await fetch(img.url)
      if (res.ok) data = Buffer.from(await res.arrayBuffer())
    } catch {
      /* fall through */
    }
  }
  if (!data) {
    payload.logger.warn(`Image "${img.file}" not found locally or at ${img.url} — skipped.`)
    return null
  }
  const doc = await payload.create({
    collection: 'media',
    data: { alt: img.alt },
    file: { data, mimetype: 'image/png', name: img.file, size: data.length },
  })
  return doc.id
}

async function upsertPage(
  payload: Payload,
  data: Record<string, unknown> & { slug: string; title: string },
  status: 'published' | 'draft',
) {
  const existing = await payload.find({
    collection: 'pages',
    where: { slug: { equals: data.slug } },
    limit: 1,
    draft: true,
  })
  const doc = { ...data, _status: status }
  if (existing.docs[0]) {
    await payload.update({
      collection: 'pages',
      id: existing.docs[0].id,
      data: doc,
      draft: status === 'draft',
    })
    payload.logger.info(`Updated page /${data.slug}`)
  } else {
    await payload.create({ collection: 'pages', data: doc, draft: status === 'draft' })
    payload.logger.info(`Created page /${data.slug}`)
  }
}

async function seed() {
  const payload = await getPayload({ config })

  const logo = await loadImage(payload, 'logo')
  const icon = await loadImage(payload, 'icon')
  const careImg = await loadImage(payload, 'care')
  const dementiaImg = await loadImage(payload, 'dementia')

  await payload.updateGlobal({
    slug: 'header',
    data: {
      logo,
      phone: '01702354744',
      address: '70 Canewdon Rd',
      navItems: [
        { label: 'Amenities', url: '/amenities' },
        { label: 'Why choose Eldercroft?', url: '/why-choose-eldercroft' },
        { label: 'About us', url: '/about-us' },
      ],
      cta: { label: 'Contact us', url: '/contact-us' },
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      copyright: '© Eldercroft {year}. All Rights Reserved.',
      socials: [{ platform: 'linkedin', url: 'https://www.linkedin.com/company/eldercroft/' }],
    },
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Eldercroft',
      defaultDescription:
        'Essex dementia care home, located in Westcliff on Sea – welcoming residents from across Essex and London.',
      favicon: icon,
      analytics: {
        gtmId: 'GTM-PM2CNMR',
        gtagIds: ['GT-P85JLQP', 'AW-11183424365'],
      },
    },
  })

  const contactBlock = {
    blockType: 'contact',
    heading: 'Get in contact with the Eldercroft team',
    content: paras(
      'Contact the Eldercroft team today, we strive to return all emails within the same day.',
    ),
    phone: '07599592725',
    submitLabel: 'Send',
    successMessage: 'Thank you for your message — the Eldercroft team will be in touch shortly.',
  }

  await upsertPage(
    payload,
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'Eldercroft – Specialist Dementia Care Home In Essex',
        description:
          'Essex dementia care home, located in Westcliff on Sea – welcoming residents from across Essex and London.',
      },
      layout: [
        {
          blockType: 'hero',
          heading: 'Specialist dementia care home in Essex',
          text: 'Essex dementia care home, located in Westcliff on Sea – welcoming residents from across Essex and London.',
          button: { label: 'Contact us', url: '#contact' },
        },
        {
          blockType: 'intro',
          heading: 'Welcome to Eldercroft care home',
          content: richText(
            paragraph(
              { text: 'Eldercroft', bold: true },
              ' is a specialist ',
              { text: 'dementia care home', bold: true },
              ' located in Westcliff-on-Sea. Our team consists of compassionate carers that are focused on delivering a tailored care approach for each and every resident. Take a look at our ',
              { link: 'https://www.cqc.org.uk/provider/1-3278433308', text: 'CQC report' },
              '.',
            ),
          ),
          cards: [
            {
              icon: 'star',
              title: 'New management',
              description:
                'Eldercroft has recently taken on new management, with Shenda Whitelock.',
            },
            {
              icon: 'location',
              title: 'Servicing Essex',
              description: 'Located in Westcliff, Eldercroft takes on residents from around Essex.',
            },
            {
              icon: 'hands',
              title: 'Professional care',
              description: 'We put care first, ensuring that residents experience quality.',
            },
          ],
        },
        {
          blockType: 'mediaContent',
          eyebrow: 'Unrivalled care',
          heading: 'High quality care',
          content: paras(
            'At Eldercroft we put the care of our residents first. You can rest assured that your loved one is in safe hands in our care home.',
            'The Eldercroft team work hard to ensure that each and every resident has everything they need in order to feel comfortable and dignified.',
            'Our residential care services are suitable for people with differing levels of dementia.',
          ),
          button: { label: 'Find out more', url: '/why-choose-eldercroft' },
          image: careImg,
          imagePosition: 'right',
        },
        {
          blockType: 'mediaContent',
          eyebrow: 'Not just dementia care',
          heading: 'Dementia care home',
          content: paras(
            'At Eldercroft, we provide comprehensive residential support for adults with mental health conditions and learning difficulties.',
            'Our experienced team of professionals is committed to creating a stable, structured, and enriching environment.',
          ),
          button: { label: 'Find out more', url: '/about-us' },
          image: dementiaImg,
          imagePosition: 'left',
        },
        {
          blockType: 'services',
          heading: 'Residential dementia home services',
          text: 'We offer our services to private clients and public residents.',
          cards: [
            {
              icon: 'star',
              title: 'Residential care',
              description:
                'Our care home offers companionship, comfort and home-from-home living to residents.',
            },
            {
              icon: 'location',
              title: 'Dementia care',
              description:
                'For those experiencing differing levels of memory-loss, we offer specialist dementia care.',
            },
            {
              icon: 'hands',
              title: 'Personal care',
              description:
                'We take care in the high quality of personal care that we provide to our residents.',
            },
          ],
        },
        {
          blockType: 'mediaContent',
          eyebrow: 'Unrivalled care',
          heading: 'Dementia care in Westcliff, Essex',
          content: paras(
            'Eldercroft is located in Westcliff, and services residents from all across Essex.',
            'We understand that dementia changes lives, not only for the person with it, but also their family and loved ones. In our home, the primary focus is enabling independence for our residents and delivering a high quality of support.',
          ),
          image: careImg,
          imagePosition: 'right',
        },
        {
          blockType: 'testimonials',
          heading: 'What people say about Eldercroft',
          items: [
            {
              quote:
                "The atmosphere is good and don't have to raise any concern. But if there was any concern, I would speak to the managers",
              author: 'Residents family',
            },
            {
              quote: "We're really happy and we recommend the home to others too",
              author: 'Residents family',
            },
            {
              quote:
                'I worked with learning disabilities and mental health and some with challenging behaviours but I enjoyed working there. There was good staff and good management.',
              author: 'Care home staff',
            },
          ],
        },
        contactBlock,
        {
          blockType: 'quote',
          heading: 'A message from the manager',
          quote:
            'The outstanding continuity of care and support given by staff ensures the protection and observance of the rights and dignity of all service users.\n\nAll staff are supported by management every day, ensuring the best possible dementia care service.',
          author: 'Shenda Whitelock',
        },
      ],
    },
    'published',
  )

  await upsertPage(
    payload,
    {
      title: 'Contact us',
      slug: 'contact-us',
      meta: {
        title: 'Contact us – Eldercroft',
        description:
          'Contact the Eldercroft team in Westcliff-on-Sea. We strive to return all emails within the same day.',
      },
      layout: [
        {
          blockType: 'hero',
          heading: 'Contact us',
          text: '70 Canewdon Rd, Westcliff-on-Sea · 01702354744',
        },
        contactBlock,
      ],
    },
    'published',
  )

  // The original content of these pages wasn't available when the site was migrated.
  // They're created as drafts so editors can fill them in and publish from the admin.
  for (const [slug, title] of [
    ['amenities', 'Amenities'],
    ['why-choose-eldercroft', 'Why choose Eldercroft?'],
    ['about-us', 'About us'],
  ] as const) {
    const existing = await payload.find({
      collection: 'pages',
      where: { slug: { equals: slug } },
      limit: 1,
      draft: true,
    })
    if (existing.docs[0]) continue // never overwrite pages an editor has started on
    await upsertPage(
      payload,
      { title, slug, layout: [{ blockType: 'hero', heading: title }] },
      'draft',
    )
  }

  payload.logger.info('Seed complete.')
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
