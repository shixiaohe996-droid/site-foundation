import config from '@payload-config'
import { getPayload } from 'payload'

/** Shared Payload client for server components, server actions and route handlers. */
export const getPayloadClient = async () => getPayload({ config: await config })
