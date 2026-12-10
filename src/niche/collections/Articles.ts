import type { CollectionConfig } from 'payload'

import { claimsReviewedField, requireClaimsReview } from '@/core/compliance/claimsReview'
import { slugField } from '@/core/fields/slug'
import { revalidateAfterChange, revalidateAfterDelete } from '@/core/lib/revalidate'

export const Articles: CollectionConfig = {
  slug: 'articles',
  admin: {
    useAsTitle: 'title',
    defaultColumns: ['title', 'category', '_status', 'updatedAt'],
    group: 'Content',
  },
  versions: { drafts: true },
  access: {
    read: ({ req }) => (req.user ? true : { _status: { equals: 'published' } }),
  },
  hooks: {
    beforeChange: [requireClaimsReview],
    afterChange: [revalidateAfterChange('/articles')],
    afterDelete: [revalidateAfterDelete('/articles')],
  },
  fields: [
    { name: 'title', type: 'text', required: true },
    slugField('title'),
    {
      name: 'excerpt',
      type: 'textarea',
      required: true,
      maxLength: 300,
      admin: { description: 'One or two sentences. Used as the meta description.' },
    },
    { name: 'heroImage', type: 'upload', relationTo: 'media' },
    {
      name: 'category',
      type: 'select',
      options: [
        { label: 'Food therapy basics', value: 'basics' },
        { label: 'Seasonal eating', value: 'seasonal' },
        { label: 'Family traditions', value: 'traditions' },
      ],
    },
    { name: 'content', type: 'richText', required: true },
    {
      name: 'faq',
      type: 'array',
      admin: { description: 'Questions readers actually ask. Output as FAQ structured data.' },
      fields: [
        { name: 'question', type: 'text', required: true },
        { name: 'answer', type: 'textarea', required: true },
      ],
    },
    { name: 'ingredients', type: 'relationship', relationTo: 'ingredients', hasMany: true },
    { name: 'products', type: 'relationship', relationTo: 'products', hasMany: true },
    { name: 'publishedAt', type: 'date', admin: { position: 'sidebar' } },
    claimsReviewedField,
  ],
}
