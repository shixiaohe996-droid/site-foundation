'use server'

import { getPayloadClient } from '@/core/lib/payload'

export type SubscribeState = { status: 'idle' | 'ok' | 'error'; message?: string }

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export async function subscribe(_prev: SubscribeState, formData: FormData): Promise<SubscribeState> {
  const email = String(formData.get('email') ?? '').trim().toLowerCase()
  const source = String(formData.get('source') ?? '').slice(0, 200)
  // Honeypot: real people leave this hidden field empty.
  if (formData.get('company')) return { status: 'ok', message: 'Thanks for subscribing!' }
  if (!EMAIL.test(email) || email.length > 254) {
    return { status: 'error', message: 'Please enter a valid email address.' }
  }

  const payload = await getPayloadClient()
  const existing = await payload.find({
    collection: 'subscribers',
    where: { email: { equals: email } },
    limit: 1,
    overrideAccess: true,
  })
  if (existing.docs[0]) {
    if (existing.docs[0].status !== 'subscribed') {
      await payload.update({
        collection: 'subscribers',
        id: existing.docs[0].id,
        data: { status: 'subscribed' },
        overrideAccess: true,
      })
    }
  } else {
    await payload.create({
      collection: 'subscribers',
      data: { email, source, status: 'subscribed' },
      overrideAccess: true,
    })
  }
  return { status: 'ok', message: 'Thanks for subscribing!' }
}
