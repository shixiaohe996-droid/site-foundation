import type { CollectionConfig } from 'payload'

import { claimsReviewedField, requireClaimsReview } from '@/core/compliance/claimsReview'
import { slugField } from '@/core/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/core/lib/revalidate'

/** One page per ingredient (goji, huangjing, jujube...). Good long-tail search targets. */
export const Ingredients: CollectionConfig = {
  slug: 'ingredients',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'chineseName', '_status', 'updatedAt'],
    group: 'Content',
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  hooks: {
    beforeChange: [requireClaimsReview],
    afterChange: [revalidateAfterChange('/ingredients')],
    afterDelete: [revalidateAfterDelete('/ingredients')],
  },
  fields: [
    { name: 'name', type: 'text', required: true, admin: { description: 'English name, e.g. Goji berry' } },
    slugField('name'),
    {
      type: 'row',
      fields: [
        { name: 'chineseName', type: 'text', admin: { description: 'e.g. 枸杞' } },
        { name: 'pinyin', type: 'text', admin: { description: 'e.g. gǒuqǐ' } },
      ],
    },
    { name: 'summary', type: 'textarea', required: true, maxLength: 300 },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'traditionalUse',
      type: 'richText',
      admin: { description: 'How it is traditionally used in Chinese food culture. No disease claims.' },
    },
    {
      name: 'howToEat',
      type: 'richText',
      admin: { description: 'Practical: where to buy, how to prepare, typical amounts in recipes.' },
    },
    {
      name: 'cautions',
      type: 'textarea',
      admin: { description: 'Who should be careful (e.g. pregnancy, medication interactions). Keep it factual.' },
    },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true },
    claimsReviewedField,
  ],
}
