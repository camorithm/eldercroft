import Link from 'next/link'
import { Icon } from './Icon'

type Props = {
  link?: { label?: string | null; url?: string | null } | null
  variant?: 'primary' | 'light' | 'outline' | 'text'
  arrow?: boolean
}

export function Button({ link, variant = 'primary', arrow }: Props) {
  if (!link?.label || !link.url) return null
  const external = /^https?:\/\//.test(link.url)
  const className = `btn btn--${variant}`
  const content = (
    <>
      <span>{link.label}</span>
      {arrow && <Icon name="arrow" className="btn__icon" />}
    </>
  )
  return external ? (
    <a href={link.url} className={className} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  ) : (
    <Link href={link.url} className={className}>
      {content}
    </Link>
  )
}
