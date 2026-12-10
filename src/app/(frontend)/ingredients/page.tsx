import Link from 'next/link'

import { pageMetadata } from '@/core/seo/metadata'
import { listIngredients } from '@/niche/data'

export const revalidate = 600
export const metadata = pageMetadata({ title: 'Ingredients', path: '/ingredients' })

export default async function IngredientsPage() {
  const ingredients = await listIngredients()
  return (
    <>
      <h1>Ingredients</h1>
      <ul className="cards">
        {ingredients.map((i) => (
          <li key={i.id}>
            <Link href={`/ingredients/${i.slug}`}>
              <strong>
                {i.name}
                {i.chineseName ? ` (${i.chineseName})` : ''}
              </strong>
              <p>{i.summary}</p>
            </Link>
          </li>
        ))}
      </ul>
    </>
  )
}
