import { RichText } from '@payloadcms/richtext-lexical/react'
import Link from 'next/link'
import { notFound } from 'next/navigation'

import { AffiliateDisclosure, HealthDisclaimer } from '@/core/compliance/Disclaimers'
import { MediaImage } from '@/core/components/MediaImage'
import { asDocs, asMedia } from '@/core/lib/media'
import { SubscribeForm } from '@/core/newsletter/SubscribeForm'
import { ProductCard, hasAffiliateProducts } from '@/core/products/ProductCard'
import { JsonLd } from '@/core/seo/JsonLd'
import { articleJsonLd, faqJsonLd } from '@/core/seo/jsonLd'
import { pageMetadata } from '@/core/seo/metadata'
import { getArticle, listArticles } from '@/niche/data'
import type { Ingredient, Product } from '@/payload-types'
import { siteConfig } from '@/site.config'

export const revalidate = 600

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  const articles = await listArticles(200)
  return articles.filter((a) => a.slug).map((a) => ({ slug: a.slug as string }))
}

export async function generateMetadata({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) return {}
  return pageMetadata({
    title: article.title,
    description: article.excerpt,
    path: `/articles/${slug}`,
    image: asMedia(article.heroImage)?.url,
    type: 'article',
  })
}

export default async function ArticlePage({ params }: Props) {
  const { slug } = await params
  const article = await getArticle(slug)
  if (!article) notFound()

  const hero = asMedia(article.heroImage)
  const products = asDocs<Product>(article.products)
  const ingredients = asDocs<Ingredient>(article.ingredients)
  const faq = (article.faq ?? []).map((f) => ({ question: f.question, answer: f.answer }))

  return (
    <article>
      <JsonLd
        data={[
          articleJsonLd({
            title: article.title,
            description: article.excerpt,
            path: `/articles/${slug}`,
            image: hero?.url,
            publishedAt: article.publishedAt,
            updatedAt: article.updatedAt,
          }),
          faqJsonLd(faq),
        ]}
      />
      <h1>{article.title}</h1>
      <p className="meta">
        By {siteConfig.author.name}
        {article.publishedAt ? ` · ${new Date(article.publishedAt).toLocaleDateString('en-US', { dateStyle: 'long' })}` : ''}
      </p>
      {hasAffiliateProducts(products) ? <AffiliateDisclosure /> : null}
      {hero ? <MediaImage media={hero} priority /> : null}

      <RichText data={article.content} />

      {faq.length ? (
        <>
          <h2>Common questions</h2>
          <dl className="faq">
            {faq.map((f) => (
              <div key={f.question}>
                <dt>{f.question}</dt>
                <dd>{f.answer}</dd>
              </div>
            ))}
          </dl>
        </>
      ) : null}

      {ingredients.length ? (
        <>
          <h2>Ingredients in this article</h2>
          <ul>
            {ingredients.map((i) => (
              <li key={i.id}>
                <Link href={`/ingredients/${i.slug}`}>{i.name}</Link>
              </li>
            ))}
          </ul>
        </>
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
      {siteConfig.features.newsletter ? <SubscribeForm source={`/articles/${slug}`} /> : null}
    </article>
  )
}
