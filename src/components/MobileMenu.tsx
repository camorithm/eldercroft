'use client'

import Link from 'next/link'
import { useState } from 'react'

type Item = { label: string; url: string }

export function MobileMenu({
  items,
  cta,
}: {
  items: Item[]
  cta?: { label?: string | null; url?: string | null } | null
}) {
  const [open, setOpen] = useState(false)

  return (
    <div className="mobile-menu">
      <button
        type="button"
        className="mobile-menu__toggle"
        aria-expanded={open}
        aria-controls="mobile-menu-panel"
        aria-label={open ? 'Close menu' : 'Open menu'}
        onClick={() => setOpen((o) => !o)}
      >
        <span />
        <span />
        <span />
      </button>
      {open && (
        <nav id="mobile-menu-panel" className="mobile-menu__panel" aria-label="Mobile">
          <ul>
            {items.map((item) => (
              <li key={item.url}>
                <Link href={item.url} onClick={() => setOpen(false)}>
                  {item.label}
                </Link>
              </li>
            ))}
            {cta?.label && cta.url && (
              <li>
                <Link href={cta.url} className="btn btn--primary" onClick={() => setOpen(false)}>
                  {cta.label}
                </Link>
              </li>
            )}
          </ul>
        </nav>
      )}
    </div>
  )
}
