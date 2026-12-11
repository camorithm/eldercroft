import type { CollectionConfig } from 'payload'

export const ContactSubmissions: CollectionConfig = {
  slug: 'contact-submissions',
  labels: { singular: 'Enquiry', plural: 'Enquiries' },
  admin: {
    useAsTitle: 'email',
    defaultColumns: ['name', 'email', 'createdAt'],
    description: 'Messages sent through the website contact form.',
  },
  access: {
    // Created server-side by the contact form action; only editors can read/manage.
    create: ({ req }) => Boolean(req.user),
    read: ({ req }) => Boolean(req.user),
    update: ({ req }) => Boolean(req.user),
    delete: ({ req }) => Boolean(req.user),
  },
  fields: [
    { name: 'name', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text' },
    { name: 'message', type: 'textarea' },
    { name: 'page', type: 'text', admin: { readOnly: true } },
  ],
  hooks: {
    afterChange: [
      async ({ doc, operation, req }) => {
        if (operation !== 'create' || !process.env.RESEND_API_KEY) return
        try {
          const settings = await req.payload.findGlobal({ slug: 'site-settings', req })
          const to = settings?.notificationEmail
          if (!to) return
          const esc = (v?: string | null) =>
            String(v ?? '').replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`)
          await req.payload.sendEmail({
            to,
            replyTo: doc.email,
            subject: `New website enquiry from ${doc.name || doc.email}`,
            html: `<p><strong>Name:</strong> ${esc(doc.name)}</p>
<p><strong>Email:</strong> ${esc(doc.email)}</p>
<p><strong>Phone:</strong> ${esc(doc.phone)}</p>
<p><strong>Message:</strong><br/>${esc(doc.message).replace(/\n/g, '<br/>')}</p>
<p><small>Sent from ${esc(doc.page)}</small></p>`,
          })
        } catch (err) {
          req.payload.logger.error({ err, msg: 'Failed to send enquiry notification email' })
        }
      },
    ],
  },
}
