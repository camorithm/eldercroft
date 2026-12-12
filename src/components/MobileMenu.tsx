'use client'

import Link from 'next/link'
import { useState } from 'react'

type Item = { label: string; url: string }

export function MobileMenu({
  items,
  cta,
  phone,
}: {
  items: Item[]
  cta?: { label?: string | null; url?: string | null } | null
  phone?: string | null
}) {
  const [open, setOpen] = useState(false)
  const close = () => setOpen(false)

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className={`mobile-menu__toggle${open ? ' is-open' : ''}`}
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
      </button>
      {open && (
        <nav id="mobile-menu-panel" className="mobile-menu__panel" aria-label="Mobile">
          <ul>
            <li>
              <Link href="/" onClick={close}>
                Home
              </Link>
            </li>
            {items.map((item) => (
              <li key={item.url}>
                <Link href={item.url} onClick={close}>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <div className="mobile-menu__actions">
            {cta?.label && cta.url && (
              <Link href={cta.url} className="btn btn--primary btn--block" onClick={close}>
                {cta.label}
              </Link>
            )}
            {phone && (
              <a
                href={`tel:${phone.replace(/[^\d+]/g, '')}`}
                className="btn btn--outline btn--block"
              >
                Call {phone}
              </a>
            )}
          </div>
        </nav>
      )}
    </div>
  )
}
