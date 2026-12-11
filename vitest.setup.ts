// Load .env files
import 'dotenv/config'

// Integration tests run Payload in dev mode, which pushes schema changes straight to the database.
// Keep them off the database that `pnpm start` uses, or production migrations will refuse to run there.
process.env.DATABASE_URL =
  process.env.TEST_DATABASE_URL || (process.env.DATABASE_URL ?? '').replace(/\/([^/?]+)(\?|$)/, '/$1_test$2')
