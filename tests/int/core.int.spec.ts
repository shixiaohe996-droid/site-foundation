import { describe, expect, it } from 'vitest'

import { slugify } from '@/core/fields/slug'
import { faqJsonLd, isoDuration, recipeJsonLd } from '@/core/seo/jsonLd'

describe('slugify', () => {
  it('makes clean URL slugs', () => {
    expect(slugify('Goji Berry Tea: A Winter Habit!')).toBe('goji-berry-tea-a-winter-habit')
    expect(slugify('  Jujube & Ginger  ')).toBe('jujube-ginger')
  })
})

describe('structured data', () => {
  it('formats ISO durations', () => {
    expect(isoDuration(90)).toBe('PT1H30M')
    expect(isoDuration(15)).toBe('PT15M')
    expect(isoDuration(0)).toBeUndefined()
  })

  it('skips an empty FAQ', () => {
    expect(faqJsonLd([])).toBeNull()
  })

  it('builds a Recipe object search engines can read', () => {
    const data = recipeJsonLd({
      title: 'Goji and jujube tea',
      path: '/recipes/goji-jujube-tea',
      prepMinutes: 5,
      cookMinutes: 10,
      servings: 2,
      ingredients: ['1 tbsp goji berries', '4 dried jujubes'],
      steps: ['Rinse', 'Simmer 10 minutes'],
    })
    expect(data['@type']).toBe('Recipe')
    expect(data.totalTime).toBe('PT15M')
    expect(data.recipeInstructions).toHaveLength(2)
  })
})
