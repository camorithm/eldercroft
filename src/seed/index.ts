/**
 * Seeds the CMS with the content from the original WordPress site (eldercroft.co.uk).
 * Safe to re-run: pages are upserted by slug and globals are overwritten.
 *
 *   pnpm seed
 *
 * Images are read from src/seed/images/.
 */
import fs from 'fs/promises'
import path from 'path'
import { fileURLToPath } from 'url'
import { getPayload, type Payload } from 'payload'
import config from '../payload.config'
import { paragraph, paras, richText } from './lexical'

const dirname = path.dirname(fileURLToPath(import.meta.url))

/**
 * Placeholder photography: CC0 images from StockSnap (see src/seed/images/CREDITS.md).
 * They are illustrative only — replace them with real photos of Eldercroft in the admin.
 */
const images = {
  hero: {
    file: 'hero-carer-holding-hands.jpg',
    alt: 'A carer kneeling to hold hands with a smiling older woman',
  },
  smiling: {
    file: 'resident-smiling-with-carer.jpg',
    alt: 'An older woman smiling while talking with a carer',
  },
  activity: {
    file: 'activity-hands.jpg',
    alt: 'An older person enjoying a hands-on activity with support',
  },
  garden: {
    file: 'garden-seating.jpg',
    alt: 'White garden chairs on a sunny lawn surrounded by hedges',
  },
  embrace: { file: 'warm-embrace.jpg', alt: 'An older woman sharing a warm embrace' },
} as const

async function loadImage(payload: Payload, key: keyof typeof images): Promise<number | null> {
  const img = images[key]
  const existing = await payload.find({
    collection: 'media',
    where: { filename: { equals: img.file } },
    limit: 1,
  })
  if (existing.docs[0]) return existing.docs[0].id
  let data: Buffer
  try {
    data = await fs.readFile(path.join(dirname, 'images', img.file))
  } catch {
    payload.logger.warn(`Image "${img.file}" not found in src/seed/images — skipped.`)
    return null
  }
  const doc = await payload.create({
    collection: 'media',
    data: { alt: img.alt },
    file: { data, mimetype: 'image/jpeg', name: img.file, size: data.length },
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

  const img = {
    hero: await loadImage(payload, 'hero'),
    smiling: await loadImage(payload, 'smiling'),
    activity: await loadImage(payload, 'activity'),
    garden: await loadImage(payload, 'garden'),
    embrace: await loadImage(payload, 'embrace'),
  }

  const mainPhone = '01702 354744'

  await payload.updateGlobal({
    slug: 'header',
    data: {
      announcement: 'Specialist residential & dementia care in Westcliff-on-Sea',
      navItems: [
        { label: 'Amenities', url: '/amenities' },
        { label: 'Why choose Eldercroft?', url: '/why-choose-eldercroft' },
        { label: 'About us', url: '/about-us' },
      ],
      cta: { label: 'Arrange a visit', url: '/contact-us' },
    },
  })

  await payload.updateGlobal({
    slug: 'footer',
    data: {
      about:
        'Eldercroft is a specialist dementia care home in Westcliff-on-Sea, welcoming residents from across Essex and London.',
      copyright: '© Eldercroft {year}. All Rights Reserved.',
      socials: [{ platform: 'linkedin', url: 'https://www.linkedin.com/company/eldercroft/' }],
    },
  })

  await payload.updateGlobal({
    slug: 'site-settings',
    data: {
      siteName: 'Eldercroft',
      defaultDescription:
        'Eldercroft is a specialist dementia care home in Westcliff-on-Sea, Essex, offering residential, dementia and personal care to residents from across Essex and London.',
      business: {
        phone: mainPhone,
        streetAddress: '70 Canewdon Road',
        locality: 'Westcliff-on-Sea',
        region: 'Essex',
        cqcUrl: 'https://www.cqc.org.uk/provider/1-3278433308',
        areaServed: ['Westcliff-on-Sea', 'Essex', 'London'],
      },
      analytics: {
        gtmId: 'GTM-PM2CNMR',
        gtagIds: ['GT-P85JLQP', 'AW-11183424365'],
      },
    },
  })

  const contactBlock = {
    blockType: 'contact',
    heading: 'Get in contact with the *Eldercroft team*',
    content: paras(
      'Contact the Eldercroft team today, we strive to return all emails within the same day.',
    ),
    phone: '07599 592725',
    submitLabel: 'Send message',
    successMessage: 'Thank you for your message — the Eldercroft team will be in touch shortly.',
  }

  const faqs = [
    {
      question: 'Where is Eldercroft?',
      answer: paras(
        'Eldercroft is at 70 Canewdon Road in Westcliff-on-Sea, Essex. We welcome residents from across Essex and London.',
      ),
    },
    {
      question: 'What types of care do you provide?',
      answer: paras(
        'We provide residential care, specialist dementia care and personal care. We also offer residential support for adults with mental health conditions and learning difficulties.',
      ),
    },
    {
      question: 'Do you care for people at different stages of dementia?',
      answer: paras(
        'Yes. Our residential care services are suitable for people with differing levels of dementia, and each resident receives a tailored care approach.',
      ),
    },
    {
      question: 'Do you accept privately funded and publicly funded residents?',
      answer: paras('Yes — we offer our services to private clients and public residents.'),
    },
    {
      question: 'Is Eldercroft regulated?',
      answer: richText(
        paragraph(
          'Yes. Eldercroft is registered with and inspected by the Care Quality Commission. You can ',
          { link: 'https://www.cqc.org.uk/provider/1-3278433308', text: 'read our CQC report' },
          ' online.',
        ),
      ),
    },
    {
      question: 'How can I arrange a visit or ask a question?',
      answer: paras(
        `Call us on ${mainPhone} or send a message using the contact form — we strive to return all emails within the same day.`,
      ),
    },
  ]

  await upsertPage(
    payload,
    {
      title: 'Home',
      slug: 'home',
      meta: {
        title: 'Eldercroft – Specialist Dementia Care Home In Essex',
        description:
          'Eldercroft is a specialist dementia care home in Westcliff-on-Sea, Essex. Compassionate residential, dementia and personal care for residents from across Essex and London.',
      },
      layout: [
        {
          blockType: 'hero',
          eyebrow: 'Westcliff-on-Sea · Essex',
          heading: 'Specialist dementia care home *in Essex*',
          text: 'Essex dementia care home, located in Westcliff on Sea – welcoming residents from across Essex and London.',
          button: { label: 'Arrange a visit', url: '#contact' },
          secondaryButton: { label: `Call ${mainPhone}`, url: 'tel:01702354744' },
          image: img.hero,
          highlights: [
            { text: 'Registered with the CQC' },
            { text: 'Residents from Essex & London' },
            { text: 'Private & publicly funded' },
          ],
          quote: {
            text: "We're really happy and we recommend the home to others too.",
            author: "Resident's family",
          },
        },
        {
          blockType: 'intro',
          heading: 'Welcome to Eldercroft *care home*',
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
              title: 'Serving Essex',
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
          heading: 'High quality care, *with dignity*',
          content: paras(
            'At Eldercroft we put the care of our residents first. You can rest assured that your loved one is in safe hands in our care home.',
            'The Eldercroft team work hard to ensure that each and every resident has everything they need in order to feel comfortable and dignified.',
          ),
          points: [
            { text: 'A tailored care approach for every resident' },
            { text: 'Suitable for people with differing levels of dementia' },
            { text: 'Compassionate, experienced carers' },
          ],
          button: { label: 'Why choose Eldercroft', url: '/why-choose-eldercroft' },
          image: img.smiling,
          imagePosition: 'right',
        },
        {
          blockType: 'mediaContent',
          eyebrow: 'Not just dementia care',
          heading: 'A stable, *enriching* home',
          content: paras(
            'At Eldercroft, we provide comprehensive residential support for adults with mental health conditions and learning difficulties.',
            'Our experienced team of professionals is committed to creating a stable, structured, and enriching environment.',
          ),
          button: { label: 'About us', url: '/about-us' },
          image: img.activity,
          imagePosition: 'left',
        },
        {
          blockType: 'services',
          heading: 'Residential dementia *home services*',
          text: 'We offer our services to private clients and public residents.',
          cards: [
            {
              icon: 'home',
              title: 'Residential care',
              description:
                'Our care home offers companionship, comfort and home-from-home living to residents.',
            },
            {
              icon: 'heart',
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
          eyebrow: 'Our location',
          heading: 'Dementia care in *Westcliff, Essex*',
          content: paras(
            'Eldercroft is located in Westcliff, and services residents from all across Essex.',
            'We understand that dementia changes lives, not only for the person with it, but also their family and loved ones. In our home, the primary focus is enabling independence for our residents and delivering a high quality of support.',
          ),
          button: { label: 'Get in touch', url: '/contact-us' },
          image: img.garden,
          imagePosition: 'right',
        },
        {
          blockType: 'testimonials',
          heading: 'What people say *about Eldercroft*',
          items: [
            {
              quote:
                "The atmosphere is good and don't have to raise any concern. But if there was any concern, I would speak to the managers",
              author: "Resident's family",
            },
            {
              quote: "We're really happy and we recommend the home to others too",
              author: "Resident's family",
            },
            {
              quote:
                'I worked with learning disabilities and mental health and some with challenging behaviours but I enjoyed working there. There was good staff and good management.',
              author: 'Care home staff',
            },
          ],
        },
        {
          blockType: 'quote',
          heading: 'A message from the manager',
          quote:
            'The outstanding continuity of care and support given by staff ensures the protection and observance of the rights and dignity of all service users.\n\nAll staff are supported by management every day, ensuring the best possible dementia care service.',
          author: 'Shenda Whitelock',
          role: 'Manager, Eldercroft',
          image: img.embrace,
        },
        {
          blockType: 'cta',
          heading: 'Come and see Eldercroft *for yourself*',
          text: "We'd be glad to show you around and answer any questions about care for your loved one.",
          button: { label: 'Arrange a visit', url: '/contact-us' },
          showPhone: true,
        },
        { blockType: 'faq', heading: 'Frequently asked *questions*', items: faqs },
        contactBlock,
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
        title: 'Contact Eldercroft – Dementia Care Home in Westcliff-on-Sea',
        description:
          'Contact the Eldercroft team at 70 Canewdon Road, Westcliff-on-Sea. Call 01702 354744 — we strive to return all emails within the same day.',
      },
      layout: [
        {
          blockType: 'hero',
          eyebrow: 'Contact us',
          heading: "We'd love to *hear from you*",
          text: 'Whether you are exploring care for a loved one or would like to arrange a visit, the Eldercroft team is here to help.',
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
