import Link from 'next/link'
import type { Header as HeaderType, SiteSetting } from '@/payload-types'
import { telHref } from '@/lib/text'
import { Button } from './Button'
import { Icon } from './Icon'
import { Logo } from './Logo'
import { Media } from './Media'
import { MobileMenu } from './MobileMenu'

type Props = {
  header: HeaderType
  business: SiteSetting['business']
  siteName: string
}

export function Header({ header, business, siteName }: Props) {
  const nav = header.navItems ?? []
  const phone = business?.phone
  const address = [business?.streetAddress, business?.locality].filter(Boolean).join(', ')
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="container topbar__inner">
          <span className="topbar__note">
            {header.announcement || 'Specialist residential & dementia care in Westcliff-on-Sea'}
          </span>
          <div className="topbar__contact">
            {address && (
              <span className="topbar__item">
                <Icon name="location" />
                <span>{address}</span>
              </span>
            )}
            {phone && (
              <a href={telHref(phone)} className="topbar__item">
                <Icon name="phone" />
                <span>{phone}</span>
              </a>
            )}
          </div>
        </div>
      </div>
      <div className="container navbar">
        <Link href="/" className="navbar__logo" aria-label={`${siteName} – home`}>
          {header.logo && typeof header.logo === 'object' ? (
            <Media resource={header.logo} priority />
          ) : (
            <Logo />
          )}
        </Link>
        <nav aria-label="Main" className="navbar__nav">
          <ul>
            {nav.map((item) => (
              <li key={item.id ?? item.url}>
                <Link href={item.url}>{item.label}</Link>
              </li>
            ))}
          </ul>
        </nav>
        <div className="navbar__cta">
          {phone && (
            <a href={telHref(phone)} className="navbar__phone">
              <span className="navbar__phone-label">Call us</span>
              <span>{phone}</span>
            </a>
          )}
          <Button link={header.cta} />
        </div>
        <MobileMenu
          items={nav.map((i) => ({ label: i.label, url: i.url }))}
          cta={header.cta}
          phone={phone}
        />
      </div>
    </header>
  )
}
