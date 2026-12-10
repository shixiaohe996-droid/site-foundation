import type { Metadata } from 'next'

import { siteConfig } from '@/site.config'

import { absoluteUrl } from './jsonLd'

/** Page metadata with canonical URL and Open Graph, so every page is indexed the same way. */
export function pageMetadata(input: {
  title?: string
  description?: string | null
  path: string
  image?: string | null
  type?: 'website' | 'article'
}): Metadata {
  const title = input.title ? `${input.title} | ${siteConfig.name}` : siteConfig.name
  const description = input.description ?? siteConfig.description
  const url = absoluteUrl(input.path)
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      siteName: siteConfig.name,
      type: input.type ?? 'website',
      images: input.image ? [absoluteUrl(input.image)] : undefined,
    },
  }
}
