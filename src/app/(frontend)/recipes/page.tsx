import Link from 'next/link'

import { pageMetadata } from '@/core/seo/metadata'
import { listRecipes } from '@/niche/data'

export const revalidate = 600
export const metadata = pageMetadata({ title: 'Recipes', path: '/recipes' })

export default async function RecipesPage() {
  const recipes = await listRecipes()
  return (
    <>
      <h1>Recipes</h1>
      <ul className="cards">
        {recipes.map((r) => (
          <li key={r.id}>
            <Link href={`/recipes/${r.slug}`}>
              <strong>{r.title}</strong>
              <p>{r.description}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
