import { absoluteUrl } from '@/core/seo/jsonLd'
import { listArticles } from '@/niche/data'
import { siteConfig } from '@/site.config'

export const revalidate = 3600

const escape = (s: string) =>
  s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')

export async function GET() {
  const articles = await listArticles(50)
  const items = articles
    .map((a) => {
      const url = absoluteUrl(`/articles/${a.slug}`)
      const date = new Date(a.publishedAt ?? a.updatedAt).toUTCString()
      return `<item><title>${escape(a.title)}</title><link>${url}</link><guid>${url}</guid><pubDate>${date}</pubDate><description>${escape(a.excerpt)}</description></item>`
    })
    .join('')

  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0"><channel><title>${escape(siteConfig.name)}</title><link>${siteConfig.url}</link><description>${escape(siteConfig.description)}</description>${items}</channel></rss>`

  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } })
}
