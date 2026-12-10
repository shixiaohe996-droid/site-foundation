import { getPayloadClient } from '@/core/lib/payload'

const PUBLISHED = { _status: { equals: 'published' } } as const

export async function listArticles(limit = 20) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'articles',
    where: PUBLISHED,
    sort: '-publishedAt',
    limit,
    depth: 1,
  })
  return res.docs
}

export async function getArticle(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'articles',
    where: { and: [PUBLISHED, { slug: { equals: slug } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}

export async function listIngredients(limit = 100) {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'ingredients', where: PUBLISHED, sort: 'name', limit, depth: 1 })
  return res.docs
}

export async function getIngredient(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'ingredients',
    where: { and: [PUBLISHED, { slug: { equals: slug } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}

export async function listRecipes(limit = 50) {
  const payload = await getPayloadClient()
  const res = await payload.find({ collection: 'recipes', where: PUBLISHED, sort: '-updatedAt', limit, depth: 1 })
  return res.docs
}

export async function getRecipe(slug: string) {
  const payload = await getPayloadClient()
  const res = await payload.find({
    collection: 'recipes',
    where: { and: [PUBLISHED, { slug: { equals: slug } }] },
    limit: 1,
    depth: 2,
  })
  return res.docs[0] ?? null
}
