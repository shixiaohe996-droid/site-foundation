import type { CollectionConfig } from 'payload'

/** Admin users (you). Reader accounts, if a site ever needs them, get their own collection. */
export const Users: CollectionConfig = {
  slug: 'users',
  admin: {
    useAsTitle: 'email',
    group: 'System',
  },
  auth: true,
  fields: [],
}
