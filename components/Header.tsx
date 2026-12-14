'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'

const links = [
  ['Home', '/'],
  ['About', '/about'],
  ['Programmes', '/programs'],
  ['Impact', '/impact'],
  ['Insights', '/insights'],
  ['Labs', '/labs'],
  ['Contact', '/contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open])

  return (
    <header>
      <div className="nav">
        <Link href="/" className="logo">
          <Image
            src="/images/ecolara-logo.png"
            alt="Ecolara"
            width={40}
            height={40}
            priority
          />
        </Link>

        <nav id="site-nav" aria-label="Main" className={'nav-links' + (open ? ' open' : '')}>
          {links.map(([t, h]) => (
            <Link
              key={h}
              href={h}
              onClick={() => setOpen(false)}
            >
              {t}
            </Link>
          ))}
        </nav>

        <div
          style={{
            display: 'flex',
            gap: 10,
            alignItems: 'center',
          }}
        >
          <Link href="/get-involved" className="btn btn-primary">
            Get Involved
          </Link>

          <button
            className="menu-toggle"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="site-nav"
            onClick={() => setOpen(!open)}
          >
            {open ? 'Close' : 'Menu'}
          </button>
        </div>
      </div>
    </header>
  )
}