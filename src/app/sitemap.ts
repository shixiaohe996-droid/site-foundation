import type { MetadataRoute } from 'next'

import { absoluteUrl } from '@/core/seo/jsonLd'
import { listArticles, listIngredients, listRecipes } from '@/niche/data'

export const revalidate = 3600

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [articles, ingredients, recipes] = await Promise.all([
    listArticles(1000),
    listIngredients(1000),
    listRecipes(1000),
  ])
  const staticPages = ['/', '/articles', '/ingredients', '/recipes'].map((path) => ({
    url: absoluteUrl(path),
  }))
  return [
    ...staticPages,
    ...articles.map((a) => ({ url: absoluteUrl(`/articles/${a.slug}`), lastModified: a.updatedAt })),
    ...ingredients.map((i) => ({ url: absoluteUrl(`/ingredients/${i.slug}`), lastModified: i.updatedAt })),
    ...recipes.map((r) => ({ url: absoluteUrl(`/recipes/${r.slug}`), lastModified: r.updatedAt })),
  ]
}
