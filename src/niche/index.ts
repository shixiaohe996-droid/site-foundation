/**
 * The niche layer: content types for this site. Pivoting = replacing this folder
 * (and the matching routes in src/app/(frontend)) while src/core stays untouched.
 */
import { Articles } from './collections/Articles'
import { Ingredients } from './collections/Ingredients'
import { Recipes } from './collections/Recipes'

export const nicheCollections = [Articles, Ingredients, Recipes]

/** Collections that have public pages, used by the sitemap and RSS feed. */
export const publicRoutes = [
  { collection: 'articles', basePath: '/articles' },
  { collection: 'ingredients', basePath: '/ingredients' },
  { collection: 'recipes', basePath: '/recipes' },
] as const
