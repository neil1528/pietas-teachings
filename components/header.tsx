'use client'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useState, useRef, useEffect } from 'react'
import { ArrowUpRight, ChevronDown, Menu, X } from 'lucide-react'

import type { Content } from '@/lib/model'
export default function Header({ settings }: { settings: Content['settings'] }) {
  const links = settings.navigation
  const path = usePathname()
  const [open, setOpen] = useState('')
  const [mobile, setMobile] = useState(false)
  const root = useRef<HTMLElement>(null)
  function close() {
    setOpen('')
    setMobile(false)
  }
  useEffect(() => {
    function outside(e: Event) {
      if (!root.current?.contains(e.target as Node)) close()
    }
    document.addEventListener('pointerdown', outside)
    document.addEventListener('focusin', outside)
    const desktop = matchMedia('(min-width: 1020px)')
    desktop.addEventListener('change', close)
    return () => {
      document.removeEventListener('pointerdown', outside)
      document.removeEventListener('focusin', outside)
      desktop.removeEventListener('change', close)
    }
  }, [])
  return (
    <header
      ref={root}
      className="mast"
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          root.current
            ?.querySelector<HTMLButtonElement>(open ? '[aria-expanded="true"].drop' : '#hamburger')
            ?.focus()
          if (open) setOpen('')
          else close()
        }
      }}
    >
      <div className="topbar">
        <Link className="brand" href="/" onClick={close}>
          <Image src="/wordmark.webp" width={128} height={58} alt="PIETAS" unoptimized />
          Teachings
        </Link>
        <button
          id="hamburger"
          aria-label={mobile ? 'Close navigation' : 'Open navigation'}
          aria-expanded={mobile}
          aria-controls="nav"
          onClick={() => {
            setOpen('')
            setMobile(!mobile)
          }}
        >
          {mobile ? <X /> : <Menu />}
        </button>
        <nav aria-label="Main" id="nav" className={mobile ? 'expanded' : ''}>
          {links.map(({ label, path: to, items }, index) => {
            const active =
              path === to || path.startsWith(to + '/') || items.some(({ path: url }) => path === url)
            return items.length ? (
              <div
                key={label}
                className="dropdown"
                onBlur={(e) => {
                  if (!e.currentTarget.contains(e.relatedTarget)) setOpen('')
                }}
              >
                <button
                  className={'drop ' + (active ? 'active' : '')}
                  aria-controls={'submenu-' + index}
                  aria-expanded={open === label}
                  onClick={() => setOpen(open === label ? '' : label)}
                >
                  {label}
                  <ChevronDown size={15} />
                </button>
                <div id={'submenu-' + index} className="dropdown-list" hidden={open !== label}>
                  {items.map(({ label: name, path: url }) => (
                    <Link
                      key={name}
                      href={url}
                      onClick={close}
                      aria-current={path === url ? 'page' : undefined}
                    >
                      {name}
                    </Link>
                  ))}
                </div>
              </div>
            ) : (
              <Link
                key={label}
                href={to}
                onClick={close}
                className={active ? 'active' : ''}
                aria-current={path === to ? 'page' : undefined}
              >
                {label}
              </Link>
            )
          })}
        </nav>
        <Link className="btn involved" href={settings.action.path} onClick={close}>
          {settings.action.label} <ArrowUpRight size={17} />
        </Link>
      </div>
    </header>
  )
}
