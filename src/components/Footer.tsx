import Link from 'next/link'
import type { Footer as FooterType, Header as HeaderType, SiteSetting } from '@/payload-types'
import { telHref } from '@/lib/text'
import { Icon } from './Icon'
import { Logo } from './Logo'

const labels: Record<string, string> = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  instagram: 'Instagram',
  x: 'X',
}

type Props = {
  footer: FooterType
  nav: HeaderType['navItems']
  business: SiteSetting['business']
}

export function Footer({ footer, nav, business }: Props) {
  const year = new Date().getFullYear()
  const copyright = (footer.copyright || '© Eldercroft {year}. All Rights Reserved.').replace(
    '{year}',
    String(year),
  )
  const addressLines = [
    business?.streetAddress,
    business?.locality,
    [business?.region, business?.postcode].filter(Boolean).join(' '),
  ].filter(Boolean)

  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div className="site-footer__brand">
          <Link href="/" aria-label="Eldercroft – home">
            <Logo light />
          </Link>
          {footer.about && <p>{footer.about}</p>}
          {footer.socials && footer.socials.length > 0 && (
            <div className="site-footer__socials">
              {footer.socials.map((s) => (
                <a
                  key={s.id ?? s.url}
                  href={s.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={labels[s.platform] ?? s.platform}
                >
                  <Icon name={s.platform} />
                </a>
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="site-footer__title">Explore</h2>
          <ul className="site-footer__links">
            <li>
              <Link href="/">Home</Link>
            </li>
            {nav?.map((item) => (
              <li key={item.id ?? item.url}>
                <Link href={item.url}>{item.label}</Link>
              </li>
            ))}
            <li>
              <Link href="/contact-us">Contact us</Link>
            </li>
          </ul>
        </div>

        <div>
          <h2 className="site-footer__title">Visit us</h2>
          {addressLines.length > 0 && (
            <address className="site-footer__address">
              {addressLines.map((line) => (
                <span key={line}>{line}</span>
              ))}
            </address>
          )}
          {business?.phone && (
            <a className="site-footer__contact" href={telHref(business.phone)}>
              <Icon name="phone" /> {business.phone}
            </a>
          )}
          {business?.email && (
            <a className="site-footer__contact" href={`mailto:${business.email}`}>
              <Icon name="mail" /> {business.email}
            </a>
          )}
        </div>

        {business?.cqcUrl && (
          <div>
            <h2 className="site-footer__title">Regulated care</h2>
            <p>Eldercroft is registered with and inspected by the Care Quality Commission.</p>
            <a
              href={business.cqcUrl}
              className="site-footer__cqc"
              target="_blank"
              rel="noopener noreferrer"
            >
              Read our CQC report <Icon name="arrow" />
            </a>
          </div>
        )}
      </div>
      <div className="site-footer__bar">
        <div className="container site-footer__bar-inner">
          <p>{copyright}</p>
          <p>
            <Link href="/admin">Staff login</Link>
          </p>
        </div>
      </div>
    </footer>
  )
}
