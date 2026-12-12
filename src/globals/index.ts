import type { GlobalConfig } from 'payload'
import { safeRevalidate } from '../lib/revalidate'

const revalidateAll = () => safeRevalidate('/', 'layout')

export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: () => true },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    {
      name: 'logo',
      type: 'upload',
      relationTo: 'media',
      admin: { description: 'Optional. Without one, the built-in Eldercroft wordmark is used.' },
    },
    {
      name: 'announcement',
      type: 'text',
      admin: {
        description:
          'Optional short message in the top bar (phone/address come from Site settings).',
      },
    },
    {
      name: 'navItems',
      type: 'array',
      labels: { singular: 'Menu item', plural: 'Menu items' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true, admin: { width: '50%' } },
            { name: 'url', type: 'text', required: true, admin: { width: '50%' } },
          ],
        },
      ],
    },
    {
      name: 'cta',
      label: 'Header button',
      type: 'group',
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', admin: { width: '50%' } },
            { name: 'url', type: 'text', admin: { width: '50%' } },
          ],
        },
      ],
    },
  ],
}

export const Footer: GlobalConfig = {
  slug: 'footer',
  access: { read: () => true },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'about', type: 'textarea', admin: { description: 'Short paragraph under the logo.' } },
    {
      name: 'copyright',
      type: 'text',
      admin: { description: 'Use {year} for the current year.' },
    },
    {
      name: 'socials',
      type: 'array',
      fields: [
        {
          name: 'platform',
          type: 'select',
          required: true,
          options: [
            { label: 'LinkedIn', value: 'linkedin' },
            { label: 'Facebook', value: 'facebook' },
            { label: 'Instagram', value: 'instagram' },
            { label: 'X / Twitter', value: 'x' },
          ],
        },
        { name: 'url', type: 'text', required: true },
      ],
    },
  ],
}

export const SiteSettings: GlobalConfig = {
  slug: 'site-settings',
  label: 'Site settings',
  access: { read: () => true },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    {
      type: 'tabs',
      tabs: [
        {
          label: 'General',
          fields: [
            { name: 'siteName', type: 'text', defaultValue: 'Eldercroft' },
            {
              name: 'defaultDescription',
              type: 'textarea',
              admin: { description: 'Used for pages without their own SEO description.' },
            },
            {
              name: 'defaultImage',
              label: 'Default social share image',
              type: 'upload',
              relationTo: 'media',
              admin: {
                description:
                  'Shown when pages are shared on social media. If empty, a branded image is generated.',
              },
            },
            { name: 'favicon', type: 'upload', relationTo: 'media' },
            {
              name: 'notificationEmail',
              type: 'email',
              admin: {
                description:
                  'Where new contact-form enquiries are emailed (needs RESEND_API_KEY). Enquiries are always saved under "Enquiries".',
              },
            },
          ],
        },
        {
          label: 'Business details',
          name: 'business',
          description:
            'Used for contact details and the structured data (schema.org) that helps Google show Eldercroft in search and Maps.',
          fields: [
            {
              name: 'legalName',
              type: 'text',
              admin: { description: 'Registered company name, if different.' },
            },
            {
              type: 'row',
              fields: [
                { name: 'phone', type: 'text', admin: { width: '50%' } },
                { name: 'email', type: 'email', admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'streetAddress', type: 'text', admin: { width: '50%' } },
                { name: 'locality', label: 'Town', type: 'text', admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'region', label: 'County', type: 'text', admin: { width: '50%' } },
                { name: 'postcode', type: 'text', admin: { width: '50%' } },
              ],
            },
            {
              type: 'row',
              fields: [
                { name: 'latitude', type: 'number', admin: { width: '50%', step: 0.000001 } },
                { name: 'longitude', type: 'number', admin: { width: '50%', step: 0.000001 } },
              ],
            },
            { name: 'cqcUrl', label: 'CQC profile URL', type: 'text' },
            {
              name: 'areaServed',
              type: 'text',
              hasMany: true,
              admin: { description: 'Towns/counties you take residents from.' },
            },
            {
              name: 'openingHours',
              type: 'text',
              admin: {
                description: 'Visiting hours, e.g. "Mo-Su 10:00-19:00" (schema.org format).',
              },
            },
          ],
        },
        {
          label: 'Analytics',
          name: 'analytics',
          fields: [
            { name: 'gtmId', label: 'Google Tag Manager ID', type: 'text' },
            {
              name: 'gtagIds',
              label: 'Google tag IDs (GA4 / Ads)',
              type: 'text',
              hasMany: true,
            },
            {
              name: 'googleSiteVerification',
              type: 'text',
              admin: {
                description: 'Google Search Console verification code (content="…" value).',
              },
            },
          ],
        },
      ],
    },
  ],
}
