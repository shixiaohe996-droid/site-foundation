import type { CollectionConfig } from 'payload'

import { slugField } from '@/core/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/core/lib/revalidate'

/** Recipes get Recipe structured data, which search engines show as rich results. */
export const Recipes: CollectionConfig = {
  slug: 'recipes',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', '_status', 'updatedAt'],
    group: 'Content',
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  hooks: {
    afterChange: [revalidateAfterChange('/recipes')],
    afterDelete: [revalidateAfterDelete('/recipes')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    { name: 'description', type: 'textarea', required: true, maxLength: 300 },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      type: 'row',
      fields: [
        { name: 'prepMinutes', type: 'number', min: 0 },
        { name: 'cookMinutes', type: 'number', min: 0 },
        { name: 'servings', type: 'number', min: 1 },
      ],
    },
    {
      name: 'ingredientLines',
      label: 'Ingredients',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [{ name: 'line', type: 'text', required: true, admin: { description: 'e.g. 1 tbsp dried goji berries' } }],
    },
    {
      name: 'steps',
      type: 'array',
      required: true,
      minRows: 1,
      fields: [{ name: 'text', type: 'textarea', required: true }],
    },
    { name: 'story', type: 'richText', admin: { description: 'Where this recipe comes from. Your own story.' } },
    { name: 'ingredients', type: 'relationship', relationTo: 'ingredients', hasMany: true },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true },
  ],
}
