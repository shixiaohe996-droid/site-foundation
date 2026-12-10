import Link from 'next/link'

import { pageMetadata } from '@/core/seo/metadata'
import { listArticles } from '@/niche/data'

export const revalidate = 600
export const metadata = pageMetadata({ title: 'Articles', path: '/articles' })

export default async function ArticlesPage() {
  const articles = await listArticles(100)
  return (
    <>
      <h1>Articles</h1>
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
    </>
  )
}
