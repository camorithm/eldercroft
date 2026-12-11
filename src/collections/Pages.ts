import type { CollectionConfig } from 'payload'
import { pageBlocks } from '../blocks'
import { safeRevalidate } from '../lib/revalidate'

export const Pages: CollectionConfig = {
  slug: 'pages',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'slug', '_status', 'updatedAt'],
    preview: (doc) => `/${doc?.slug === 'home' ? '' : (doc?.slug ?? '')}`,
  },
  access: {
    // Public can read published pages; logged-in editors can read drafts too.
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  versions: {
    drafts: true,
    maxPerDoc: 25,
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    {
      name: 'slug',
      type: 'text',
      required: true,
      unique: true,
      index: true,
      admin: {
        position: 'sidebar',
        description: 'URL path, e.g. "about-us". Use "home" for the homepage.',
      },
    },
    {
      type: 'tabs',
      tabs: [
        {
          label: 'Content',
          fields: [
            {
              name: 'layout',
              type: 'blocks',
              blocks: pageBlocks,
            },
          ],
        },
        {
          label: 'SEO',
          name: 'meta',
          fields: [
            { name: 'title', type: 'text', admin: { description: 'Browser tab / Google title.' } },
            { name: 'description', type: 'textarea' },
            { name: 'image', type: 'upload', relationTo: 'media' },
          ],
        },
      ],
    },
  ],
  hooks: {
    afterChange: [
      ({ doc }) => {
        safeRevalidate(doc.slug === 'home' ? '/' : `/${doc.slug}`)
      },
    ],
    afterDelete: [
      ({ doc }) => {
        safeRevalidate(doc.slug === 'home' ? '/' : `/${doc.slug}`)
      },
    ],
  },
}
