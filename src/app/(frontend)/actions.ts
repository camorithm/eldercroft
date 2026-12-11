'use server'

import config from '@payload-config'
import { getPayload } from 'payload'

export type ContactState = { status: 'idle' | 'success' | 'error'; message?: string }

const clean = (v: FormDataEntryValue | null, max: number) =>
  typeof v === 'string' ? v.trim().slice(0, max) : ''

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  // Honeypot: real visitors never see or fill this field.
  if (clean(formData.get('company'), 200)) return { status: 'success' }

  const email = clean(formData.get('email'), 254)
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }

  try {
    const payload = await getPayload({ config })
    await payload.create({
      collection: 'contact-submissions',
      overrideAccess: true,
      data: {
        name: clean(formData.get('name'), 200),
        email,
        phone: clean(formData.get('phone'), 50),
        message: clean(formData.get('message'), 5000),
        page: clean(formData.get('page'), 300),
      },
    })
    return { status: 'success' }
  } catch (err) {
    console.error(err)
    return {
      status: 'error',
      message: 'Sorry, something went wrong sending your message. Please call us instead.',
    }
  }
}
