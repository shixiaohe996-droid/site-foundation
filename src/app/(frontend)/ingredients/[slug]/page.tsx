import { RichText } from '@payloadcms/richtext-lexical/react'
import { notFound } from 'next/navigation'

import { AffiliateDisclosure, HealthDisclaimer } from '@/core/compliance/Disclaimers'
import { MediaImage } from '@/core/components/MediaImage'
import { asDocs, asMedia } from '@/core/lib/media'
import { SubscribeForm } from '@/core/newsletter/SubscribeForm'
import { ProductCard, hasAffiliateProducts } from '@/core/products/ProductCard'
import { JsonLd } from '@/core/seo/JsonLd'
import { articleJsonLd } from '@/core/seo/jsonLd'
import { pageMetadata } from '@/core/seo/metadata'
import { getIngredient, listIngredients } from '@/niche/data'
import type { Product } from '@/payload-types'
import { siteConfig } from '@/site.config'

export const revalidate = 600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const items = await listIngredients(500)
  return items.filter((i) => i.slug).map((i) => ({ slug: i.slug as string }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const item = await getIngredient(slug)
  if (!item) return {}
  return pageMetadata({
    title: item.chineseName ? `${item.name} (${item.chineseName})` : item.name,
    description: item.summary,
    path: `/ingredients/${slug}`,
    image: asMedia(item.image)?.url,
    type: 'article',
  })
}

export default async function IngredientPage({ params }: Props) {
  const { slug } = await params
  const item = await getIngredient(slug)
  if (!item) notFound()

  const image = asMedia(item.image)
  const products = asDocs<Product>(item.products)

  return (
    <article>
      <JsonLd
        data={[
          articleJsonLd({
            title: item.name,
            description: item.summary,
            path: `/ingredients/${slug}`,
            image: image?.url,
            updatedAt: item.updatedAt,
          }),
        ]}
      />
      <h1>
        {item.name}
        {item.chineseName ? ` · ${item.chineseName}` : ''}
      </h1>
      {item.pinyin ? <p className="meta">Pinyin: {item.pinyin}</p> : null}
      <p className="lead">{item.summary}</p>
      {hasAffiliateProducts(products) ? <AffiliateDisclosure /> : null}
      {image ? <MediaImage media={image} priority /> : null}

      {item.traditionalUse ? (
        <>
          <h2>In Chinese food tradition</h2>
          <RichText data={item.traditionalUse} />
        </>
      ) : null}
      {item.howToEat ? (
        <>
          <h2>How to eat it</h2>
          <RichText data={item.howToEat} />
        </>
      ) : null}
      {item.cautions ? (
        <>
          <h2>Who should be careful</h2>
          <p>{item.cautions}</p>
        </>
      ) : null}

      {products.length ? (
        <>
          <h2>Where to buy</h2>
          {products.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </>
      ) : null}

      <HealthDisclaimer />
      {siteConfig.features.newsletter ? <SubscribeForm source={`/ingredients/${slug}`} /> : null}
    </article>
  )
}
