import type { Block } from 'payload'
import { cardsField, linkGroup } from '../fields/link'

export const HeroBlock: Block = {
  slug: 'hero',
  interfaceName: 'HeroBlock',
  labels: { singular: 'Hero', plural: 'Heroes' },
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'Small label above the heading.' } },
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    {
      type: 'row',
      fields: [linkGroup('button', 'Main button'), linkGroup('secondaryButton', 'Second button')],
    },
    {
      name: 'image',
      type: 'upload',
      relationTo: 'media',
      admin: {
        description:
          'With an image the hero is a large two-column layout (homepage); without, a compact page banner.',
      },
    },
    {
      name: 'highlights',
      type: 'array',
      labels: { singular: 'Highlight', plural: 'Highlights' },
      admin: { description: 'Short trust points shown under the buttons.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    {
      name: 'quote',
      type: 'group',
      admin: { description: 'Optional testimonial card shown over the image.' },
      fields: [
        { name: 'text', type: 'textarea' },
        { name: 'author', type: 'text' },
      ],
    },
  ],
}

export const IntroBlock: Block = {
  slug: 'intro',
  interfaceName: 'IntroBlock',
  labels: { singular: 'Intro with cards', plural: 'Intros with cards' },
  fields: [
    { name: 'heading', type: 'text', admin: { description: 'Shown between two lines, centred.' } },
    { name: 'content', type: 'richText' },
    cardsField,
  ],
}

export const MediaContentBlock: Block = {
  slug: 'mediaContent',
  interfaceName: 'MediaContentBlock',
  labels: { singular: 'Image + text', plural: 'Image + text' },
  fields: [
    { name: 'eyebrow', type: 'text', admin: { description: 'Small label above the heading.' } },
    { name: 'heading', type: 'text', required: true },
    { name: 'content', type: 'richText' },
    {
      name: 'points',
      type: 'array',
      labels: { singular: 'Point', plural: 'Points' },
      admin: { description: 'Optional checklist under the text.' },
      fields: [{ name: 'text', type: 'text', required: true }],
    },
    linkGroup('button'),
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'imagePosition',
      type: 'radio',
      defaultValue: 'right',
      options: [
        { label: 'Image on the right', value: 'right' },
        { label: 'Image on the left', value: 'left' },
      ],
    },
  ],
}

export const ServicesBlock: Block = {
  slug: 'services',
  interfaceName: 'ServicesBlock',
  labels: { singular: 'Services grid', plural: 'Services grids' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    cardsField,
  ],
}

export const TestimonialsBlock: Block = {
  slug: 'testimonials',
  interfaceName: 'TestimonialsBlock',
  labels: { singular: 'Testimonials', plural: 'Testimonials' },
  fields: [
    { name: 'heading', type: 'text' },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Testimonial', plural: 'Testimonials' },
      fields: [
        { name: 'quote', type: 'textarea', required: true },
        { name: 'author', type: 'text' },
      ],
    },
  ],
}

export const ContactBlock: Block = {
  slug: 'contact',
  interfaceName: 'ContactBlock',
  labels: { singular: 'Contact form', plural: 'Contact forms' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'content', type: 'richText' },
    { name: 'phone', type: 'text' },
    {
      name: 'submitLabel',
      type: 'text',
      defaultValue: 'Send',
    },
    {
      name: 'successMessage',
      type: 'text',
      defaultValue: 'Thank you — we will be in touch shortly.',
    },
  ],
}

export const QuoteBlock: Block = {
  slug: 'quote',
  interfaceName: 'QuoteBlock',
  labels: { singular: 'Quote', plural: 'Quotes' },
  fields: [
    { name: 'heading', type: 'text' },
    { name: 'quote', type: 'textarea', required: true },
    { name: 'author', type: 'text' },
    { name: 'role', type: 'text', admin: { description: 'e.g. Registered Manager' } },
    { name: 'image', type: 'upload', relationTo: 'media' },
  ],
}

export const CTABlock: Block = {
  slug: 'cta',
  interfaceName: 'CTABlock',
  labels: { singular: 'Call to action', plural: 'Calls to action' },
  fields: [
    { name: 'heading', type: 'text', required: true },
    { name: 'text', type: 'textarea' },
    linkGroup('button'),
    {
      name: 'showPhone',
      type: 'checkbox',
      defaultValue: true,
      admin: { description: 'Show the phone number from Site settings next to the button.' },
    },
  ],
}

export const FAQBlock: Block = {
  slug: 'faq',
  interfaceName: 'FAQBlock',
  labels: { singular: 'FAQs', plural: 'FAQs' },
  fields: [
    { name: 'heading', type: 'text', defaultValue: "FAQ's" },
    {
      name: 'items',
      type: 'array',
      labels: { singular: 'Question', plural: 'Questions' },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'richText' },
      ],
    },
  ],
}

export const ContentBlock: Block = {
  slug: 'content',
  interfaceName: 'ContentBlock',
  labels: { singular: 'Rich text', plural: 'Rich text' },
  fields: [{ name: 'content', type: 'richText', required: true }],
}

export const pageBlocks = [
  HeroBlock,
  IntroBlock,
  MediaContentBlock,
  ServicesBlock,
  TestimonialsBlock,
  ContactBlock,
  QuoteBlock,
  CTABlock,
  FAQBlock,
  ContentBlock,
]
