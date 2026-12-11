import type { Field } from 'payload'

/** A simple button/link: label + URL (internal path like /about-us, #anchor, or full URL). */
export const linkGroup = (name = 'link', label = 'Button'): Field => ({
  name,
  label,
  type: 'group',
  fields: [
    {
      type: 'row',
      fields: [
        { name: 'label', type: 'text', admin: { width: '50%' } },
        {
          name: 'url',
          type: 'text',
          admin: { width: '50%', description: 'e.g. /contact-us, #contact or https://…' },
        },
      ],
    },
  ],
})

export const iconOptions = [
  { label: 'Star', value: 'star' },
  { label: 'Location pin', value: 'location' },
  { label: 'Caring hands', value: 'hands' },
  { label: 'Heart', value: 'heart' },
  { label: 'Home', value: 'home' },
  { label: 'People', value: 'people' },
  { label: 'Shield', value: 'shield' },
  { label: 'Check', value: 'check' },
  { label: 'Phone', value: 'phone' },
  { label: 'Leaf', value: 'leaf' },
]

export const iconField = (name = 'icon'): Field => ({
  name,
  type: 'select',
  options: iconOptions,
  defaultValue: 'star',
})

export const cardsField: Field = {
  name: 'cards',
  type: 'array',
  labels: { singular: 'Card', plural: 'Cards' },
  admin: { initCollapsed: true },
  fields: [
    iconField(),
    { name: 'title', type: 'text', required: true },
    { name: 'description', type: 'textarea' },
  ],
}
