import { revalidatePath } from 'next/cache'
import type { CollectionAfterChangeHook, CollectionAfterDeleteHook } from 'payload'

/**
 * Pages are statically generated and refreshed every few minutes. These hooks refresh
 * the affected pages, the sitemap and the RSS feed as soon as an editor publishes or deletes.
 */
const refresh = (basePath: string, slug?: string | null) => {
  const paths = ['/', basePath, '/sitemap.xml', '/feed.xml']
  if (slug) paths.push(`${basePath}/${slug}`)
  for (const path of paths) {
    try {
      revalidatePath(path)
    } catch {
      // Outside a Next.js request (scripts, migrations, tests) there is nothing to refresh.
    }
  }
}

export const revalidateAfterChange =
  (basePath: string): CollectionAfterChangeHook =>
  ({ doc, previousDoc }) => {
    refresh(basePath, doc?.slug)
    if (previousDoc?.slug && previousDoc.slug !== doc?.slug) refresh(basePath, previousDoc.slug)
    return doc
  }

export const revalidateAfterDelete =
  (basePath: string): CollectionAfterDeleteHook =>
  ({ doc }) => {
    refresh(basePath, doc?.slug)
    return doc
  }
