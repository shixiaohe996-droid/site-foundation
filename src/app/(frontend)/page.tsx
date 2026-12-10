import Link from 'next/link'

import { SubscribeForm } from '@/core/newsletter/SubscribeForm'
import { siteConfig } from '@/site.config'
import { listArticles } from '@/niche/data'

export const revalidate = 600

export default async function HomePage() {
  const articles = await listArticles(10)

  return (
    <>
      <h1>{siteConfig.name}</h1>
      <p className="lead">{siteConfig.tagline}</p>

      <h2>Latest</h2>
      {articles.length ? (
        <ul className="cards">
          {articles.map((a) => (
            <li key={a.id}>
              <Link href={`/articles/${a.slug}`}>
                <strong>{a.title}</strong>
                <p>{a.excerpt}</p>
              </Link>
            </li>
          ))}
        </ul>
      ) : (
        <p className="meta">No articles yet. Publish the first one from /admin.</p>
      )}

      {siteConfig.features.newsletter ? <SubscribeForm source="/" /> : null}
    </>
  )
}
