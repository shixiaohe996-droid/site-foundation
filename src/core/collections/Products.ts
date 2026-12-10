import type { CollectionConfig } from 'payload'

/**
 * Everything the site can earn money from.
 * - affiliate: an outbound link (Amazon etc.). Implemented.
 * - digital: ebook / guide sold through Stripe Managed Payments. Not implemented yet.
 * - membership: recurring subscription. Not implemented yet.
 * Physical goods are deliberately absent: importing food means FDA registration, prior notice and sales tax.
 */
export const PRODUCT_TYPES = ['affiliate', 'digital', 'membership'] as const
export type ProductType = (typeof PRODUCT_TYPES)[number]

export const Products: CollectionConfig = {
  slug: 'products',
  admin: {
    useAsTitle: 'name',
    defaultColumns: ['name', 'type', 'merchant', 'updatedAt'],
    group: 'Monetization',
  },
  access: {
    read: () => true,
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    {
      name: 'type',
      type: 'select',
      required: true,
      defaultValue: 'affiliate',
      options: PRODUCT_TYPES.map((value) => ({ label: value, value })),
    },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'summary',
      type: 'textarea',
      admin: { description: 'Why you recommend it. Honest, first-hand, no health claims.' },
    },
    {
      name: 'affiliateUrl',
      type: 'text',
      admin: { condition: (_, sibling) => sibling?.type === 'affiliate' },
      validate: (value: string | null | undefined, { siblingData }: { siblingData: { type?: string } }) => {
        if (siblingData?.type !== 'affiliate') return true
        if (!value) return 'Affiliate products need a link.'
        if (!/^https:\/\//.test(value)) return 'Use a full https:// link.'
        return true
      },
    },
    {
      name: 'merchant',
      type: 'text',
      admin: {
        condition: (_, sibling) => sibling?.type === 'affiliate',
        description: 'e.g. Amazon',
      },
    },
    {
      name: 'stripePriceId',
      type: 'text',
      admin: {
        condition: (_, sibling) => sibling?.type !== 'affiliate',
        description: 'Reserved for digital products and memberships (Stripe Managed Payments).',
      },
    },
  ],
}
