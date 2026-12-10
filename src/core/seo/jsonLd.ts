/**
 * schema.org structured data builders. Search engines and AI answer engines read these
 * to understand a page; keep them accurate to what is visibly on the page.
 */
import { siteConfig } from '@/site.config'

type JsonLd = Record<string, unknown>

export const absoluteUrl = (path: string) => new URL(path, siteConfig.url).toString()

export function websiteJsonLd(): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.name,
    description: siteConfig.description,
    url: siteConfig.url,
  }
}

export function articleJsonLd(input: {
  title: string
  description?: string | null
  path: string
  image?: string | null
  publishedAt?: string | null
  updatedAt?: string | null
}): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: input.title,
    description: input.description ?? undefined,
    mainEntityOfPage: absoluteUrl(input.path),
    image: input.image ? [absoluteUrl(input.image)] : undefined,
    datePublished: input.publishedAt ?? undefined,
    dateModified: input.updatedAt ?? input.publishedAt ?? undefined,
    author: { '@type': 'Person', name: siteConfig.author.name },
    publisher: { '@type': 'Organization', name: siteConfig.name },
  }
}

export function faqJsonLd(items: { question: string; answer: string }[]): JsonLd | null {
  if (!items.length) return null
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: item.answer },
    })),
  }
}

/** Minutes to an ISO 8601 duration, e.g. 90 -> PT1H30M. */
export function isoDuration(minutes?: number | null): string | undefined {
  if (!minutes || minutes <= 0) return undefined
  const h = Math.floor(minutes / 60)
  const m = minutes % 60
  return `PT${h ? `${h}H` : ''}${m ? `${m}M` : ''}`
}

export function recipeJsonLd(input: {
  title: string
  description?: string | null
  path: string
  image?: string | null
  prepMinutes?: number | null
  cookMinutes?: number | null
  servings?: number | null
  ingredients: string[]
  steps: string[]
}): JsonLd {
  const total = (input.prepMinutes ?? 0) + (input.cookMinutes ?? 0)
  return {
    '@context': 'https://schema.org',
    '@type': 'Recipe',
    name: input.title,
    description: input.description ?? undefined,
    url: absoluteUrl(input.path),
    image: input.image ? [absoluteUrl(input.image)] : undefined,
    author: { '@type': 'Person', name: siteConfig.author.name },
    prepTime: isoDuration(input.prepMinutes),
    cookTime: isoDuration(input.cookMinutes),
    totalTime: isoDuration(total),
    recipeYield: input.servings ? `${input.servings} servings` : undefined,
    recipeIngredient: input.ingredients,
    recipeInstructions: input.steps.map((text) => ({ '@type': 'HowToStep', text })),
  }
}
