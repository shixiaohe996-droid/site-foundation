import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AffiliateDisclosure, HealthDisclaimer } from '@/core/compliance/Disclaimers'
import { MediaImage } from '@/core/components/MediaImage'
import { asDocs, asMedia } from '@/core/lib/media'
import { SubscribeForm } from '@/core/newsletter/SubscribeForm'
import { ProductCard, hasAffiliateProducts } from '@/core/products/ProductCard'
import { JsonLd } from '@/core/seo/JsonLd'
import { recipeJsonLd } from '@/core/seo/jsonLd'
import { pageMetadata } from '@/core/seo/metadata'
import { getRecipe, listRecipes } from '@/niche/data'
import type { Ingredient, Product } from '@/payload-types'
import { siteConfig } from '@/site.config'

export const revalidate = 600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const recipes = await listRecipes(500)
  return recipes.filter((r) => r.slug).map((r) => ({ slug: r.slug as string }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const recipe = await getRecipe(slug)
  if (!recipe) return {}
  return pageMetadata({
    title: recipe.title,
    description: recipe.description,
    path: `/recipes/${slug}`,
    image: asMedia(recipe.image)?.url,
    type: 'article',
  })
}

export default async function RecipePage({ params }: Props) {
  const { slug } = await params
  const recipe = await getRecipe(slug)
  if (!recipe) notFound()

  const image = asMedia(recipe.image)
  const products = asDocs<Product>(recipe.products)
  const linked = asDocs<Ingredient>(recipe.ingredients)
  const lines = (recipe.ingredientLines ?? []).map((l) => l.line)
  const steps = (recipe.steps ?? []).map((s) => s.text)

  return (
    <article>
      <JsonLd
        data={[
          recipeJsonLd({
            title: recipe.title,
            description: recipe.description,
            path: `/recipes/${slug}`,
            image: image?.url,
            prepMinutes: recipe.prepMinutes,
            cookMinutes: recipe.cookMinutes,
            servings: recipe.servings,
            ingredients: lines,
            steps,
          }),
        ]}
      />
      <h1>{recipe.title}</h1>
      <p className="lead">{recipe.description}</p>
      <p className="meta">
        {recipe.prepMinutes ? `Prep ${recipe.prepMinutes} min · ` : ''}
        {recipe.cookMinutes ? `Cook ${recipe.cookMinutes} min · ` : ''}
        {recipe.servings ? `Serves ${recipe.servings}` : ''}
      </p>
      {hasAffiliateProducts(products) ? <AffiliateDisclosure /> : null}
      {image ? <MediaImage media={image} priority /> : null}

      {recipe.story ? <RichText data={recipe.story} /> : null}

      <h2>Ingredients</h2>
      <ul>
        {lines.map((line, i) => (
          <li key={i}>{line}</li>
        ))}
      </ul>

      <h2>Steps</h2>
      <ol>
        {steps.map((step, i) => (
          <li key={i}>{step}</li>
        ))}
      </ol>

      {linked.length ? (
        <p className="meta">
          Learn more:{' '}
          {linked.map((i, idx) => (
            <span key={i.id}>
              {idx ? ', ' : ''}
              <Link href={`/ingredients/${i.slug}`}>{i.name}</Link>
            </span>
          ))}
        </p>
      ) : null}

      {products.length ? (
        <>
          <h2>What I use</h2>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </>
      ) : null}

      <HealthDisclaimer />
      {siteConfig.features.newsletter ? <SubscribeForm source={`/recipes/${slug}`} /> : null}
    </article>
  )
}
