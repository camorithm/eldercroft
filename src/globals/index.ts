import type { GlobalConfig } from 'payload'
import { safeRevalidate } from '../lib/revalidate'

const revalidateAll = () => safeRevalidate('/', 'layout')

export const Header: GlobalConfig = {
  slug: 'header',
  access: { read: () => true },
  hooks: { afterChange: [revalidateAll] },
  fields: [
    { name: 'logo', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'phone', type: 'text', admin: { width: '50%' } },
        { name: 'address', type: 'text', admin: { width: '50%' } },
      ],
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
    { name: 'siteName', type: 'text', defaultValue: 'Eldercroft' },
    { name: 'defaultDescription', type: 'textarea' },
    { name: 'favicon', type: 'upload', relationTo: 'media' },
    {
      name: 'notificationEmail',
      type: 'email',
      admin: {
        description:
          'Where new contact-form enquiries are emailed (needs an email adapter configured). Enquiries are always saved under "Enquiries".',
      },
    },
    {
      name: 'analytics',
      type: 'group',
      fields: [
        { name: 'gtmId', label: 'Google Tag Manager ID', type: 'text' },
        {
          name: 'gtagIds',
          label: 'Google tag IDs (GA4 / Ads)',
          type: 'text',
          hasMany: true,
        },
      ],
    },
  ],
}
