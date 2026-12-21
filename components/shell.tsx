import Image from 'next/image'
import Link from 'next/link'
import Header from '@/components/header'
import { Address } from '@/components/shared'
import type { Content } from '@/lib/model'
export function Shell({ data, children }: { data: Content; children: React.ReactNode }) {
  const { settings, contact } = data
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header settings={settings} />
      <main id="main">{children}</main>
      <footer>
        <div className="wrap">
          <div className="foot">
            <div>
              <Link href="/">
                <Image
                  className="footer-logo"
                  src="/logo.webp"
                  alt="PIETAS · Duty, Devotion, Loyalty"
                  width={142}
                  height={107}
                />
              </Link>
              <p>{settings.footer}</p>
            </div>
            {[true, false].map((grouped) => (
              <div key={String(grouped)}>
                <h2>{grouped ? 'Explore' : 'Connect'}</h2>
                {settings.navigation
                  .filter((n) => Boolean(n.items.length) === grouped)
                  .flatMap((n) => (grouped ? n.items : [n]))
                  .map((l) => (
                    <Link key={l.label} href={l.path}>
                      {l.label}
                    </Link>
                  ))}
              </div>
            ))}
            <div>
              <h2>
                <Link href="/headquarters">Headquarters</Link>
              </h2>
              <Address contact={contact} />
            </div>
          </div>
          <div className="copyright flex gap-4 flex-wrap justify-between">
            <span>© {new Date().getFullYear()} PIETAS Teachings</span>
            <Link href="/privacy">Privacy Policy</Link>
          </div>
        </div>
      </footer>
    </>
  )
}
