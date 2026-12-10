import Link from 'next/link'
import type React from 'react'

import { JsonLd } from '@/core/seo/JsonLd'
import { websiteJsonLd } from '@/core/seo/jsonLd'
import { pageMetadata } from '@/core/seo/metadata'
import { siteConfig } from '@/site.config'

import './styles.css'

export const metadata = {
  ...pageMetadata({ path: '/' }),
  metadataBase: new URL(siteConfig.url),
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
}

const themeVars = {
  '--accent': siteConfig.theme.accent,
  '--bg': siteConfig.theme.background,
  '--text': siteConfig.theme.text,
  '--muted': siteConfig.theme.muted,
} as React.CSSProperties

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" style={themeVars}>
      <body>
        <JsonLd data={[websiteJsonLd()]} />
        <header className="site-header">
          <Link href="/" className="brand">
            {siteConfig.name}
          </Link>
          <nav aria-label="Main">
            {siteConfig.nav.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </header>
        <main className="container">{children}</main>
        <footer className="site-footer">
          <p>{siteConfig.tagline}</p>
          <nav aria-label="Legal">
            <Link href="/privacy">Privacy</Link>
            <Link href="/disclosures">Disclosures</Link>
            <a href="/feed.xml">RSS</a>
          </nav>
          <p className="small">
            © {new Date().getFullYear()} {siteConfig.name}. Not medical advice.
          </p>
        </footer>
      </body>
    </html>
  )
}
