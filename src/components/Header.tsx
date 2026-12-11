import Link from 'next/link'
import type { Header as HeaderType } from '@/payload-types'
import { Button } from './Button'
import { Icon } from './Icon'
import { Media } from './Media'
import { MobileMenu } from './MobileMenu'

export function Header({ header, siteName }: { header: HeaderType; siteName: string }) {
  const nav = header.navItems ?? []
  return (
    <header className="site-header">
      {(header.phone || header.address) && (
        <div className="topbar">
          <div className="container topbar__inner">
            {header.phone && (
              <a href={`tel:${header.phone.replace(/\s+/g, '')}`} className="topbar__item">
                <Icon name="phone" />
                <span>{header.phone}</span>
              </a>
            )}
            {header.address && (
              <span className="topbar__item">
                <Icon name="location" />
                <span>{header.address}</span>
              </span>
            )}
          </div>
        </div>
      )}
      <div className="container navbar">
        <Link href="/" className="navbar__logo" aria-label={`${siteName} home`}>
          {header.logo && typeof header.logo === 'object' ? (
            <Media resource={header.logo} priority />
          ) : (
            <span className="wordmark">{siteName}</span>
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
          <Button link={header.cta} />
        </div>
        <MobileMenu items={nav.map((i) => ({ label: i.label, url: i.url }))} cta={header.cta} />
      </div>
    </header>
  )
}
