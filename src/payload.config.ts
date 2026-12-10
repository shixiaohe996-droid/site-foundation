import { postgresAdapter } from '@payloadcms/db-postgres'
import { lexicalEditor } from '@payloadcms/richtext-lexical'
import path from 'path'
import { buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Media } from './core/collections/Media'
import { Products } from './core/collections/Products'
import { Subscribers } from './core/collections/Subscribers'
import { Users } from './core/collections/Users'
import { migrations } from './migrations'
import { nicheCollections } from './niche'
import { siteConfig } from './site.config'

const filename = fileURLToPath(import.meta.url)
const dirname = path.dirname(filename)

export default buildConfig({
  admin: {
    user: Users.slug,
    importMap: {
      baseDir: path.resolve(dirname),
    },
    meta: { titleSuffix: ` | ${siteConfig.name}` },
  },
  // Core collections first, then the niche layer.
  collections: [Users, Media, Products, Subscribers, ...nicheCollections],
  editor: lexicalEditor(),
  secret: process.env.PAYLOAD_SECRET || '',
  typescript: {
    outputFile: path.resolve(dirname, 'payload-types.ts'),
  },
  db: postgresAdapter({
    pool: {
      connectionString: process.env.DATABASE_URL || '',
    },
    // Dev pushes schema changes automatically. Production applies these migrations on startup.
    // After changing collections: pnpm payload migrate:create <name>
    prodMigrations: migrations,
  }),
  sharp,
  plugins: [],
})
