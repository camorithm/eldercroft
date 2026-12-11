import type { Footer as FooterType } from '@/payload-types'
import { Icon } from './Icon'

const labels: Record<string, string> = {
  linkedin: 'LinkedIn',
  facebook: 'Facebook',
  instagram: 'Instagram',
  x: 'X',
}

export function Footer({ footer }: { footer: FooterType }) {
  const year = new Date().getFullYear()
  const copyright = (footer.copyright || '© Eldercroft {year}. All Rights Reserved.').replace(
    '{year}',
    String(year),
  )
  return (
    <footer className="site-footer">
      <div className="container site-footer__inner">
        <p>{copyright}</p>
        <div className="site-footer__socials">
          {footer.socials?.map((s) => (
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
      </div>
    </footer>
  )
}
