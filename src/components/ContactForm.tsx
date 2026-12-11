'use client'

import { usePathname } from 'next/navigation'
import { useActionState } from 'react'
import { submitContact, type ContactState } from '@/app/(frontend)/actions'

export function ContactForm({
  submitLabel,
  successMessage,
}: {
  submitLabel: string
  successMessage: string
}) {
  const pathname = usePathname()
  const [state, action, pending] = useActionState<ContactState, FormData>(submitContact, {
    status: 'idle',
  })

  if (state.status === 'success') {
    return (
      <p className="form__success" role="status">
        {successMessage}
      </p>
    )
  }

  return (
    <form action={action} className="form">
      <input type="hidden" name="page" value={pathname} />
      <div className="form__hp" aria-hidden="true">
        <label>
          Company
          <input type="text" name="company" tabIndex={-1} autoComplete="off" />
        </label>
      </div>
      <label className="sr-only" htmlFor="cf-name">
        Name
      </label>
      <input id="cf-name" name="name" type="text" placeholder="Name" autoComplete="name" />
      <label className="sr-only" htmlFor="cf-email">
        Email
      </label>
      <input
        id="cf-email"
        name="email"
        type="email"
        placeholder="Email"
        autoComplete="email"
        required
      />
      <label className="sr-only" htmlFor="cf-message">
        Message
      </label>
      <textarea id="cf-message" name="message" rows={4} placeholder="Message" />
      {state.status === 'error' && (
        <p className="form__error" role="alert">
          {state.message}
        </p>
      )}
      <button type="submit" className="btn btn--primary btn--block" disabled={pending}>
        {pending ? 'Sending…' : submitLabel}
      </button>
    </form>
  )
}
