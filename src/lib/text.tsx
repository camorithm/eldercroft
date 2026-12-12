import { Fragment } from 'react'

/** Renders *text* in headings as an italic accent, e.g. "Dementia care *in Essex*". */
export function Accent({ text }: { text?: string | null }) {
  if (!text) return null
  const parts = text.split(/\*([^*]+)\*/g)
  return (
    <>
      {parts.map((part, i) =>
        i % 2 ? <em key={i}>{part}</em> : <Fragment key={i}>{part}</Fragment>,
      )}
    </>
  )
}

/** Strips the *accent* markers for plain-text uses (meta tags, aria labels). */
export const plain = (text?: string | null) => (text ?? '').replace(/\*/g, '')

export const telHref = (phone: string) => `tel:${phone.replace(/[^\d+]/g, '')}`
