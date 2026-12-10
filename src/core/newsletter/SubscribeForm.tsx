'use client'

import { useActionState } from 'react'

import { subscribe, type SubscribeState } from './actions'

export function SubscribeForm({ source, heading }: { source: string; heading?: string }) {
  const [state, action, pending] = useActionState<SubscribeState, FormData>(subscribe, {
    status: 'idle',
  })

  return (
    <form action={action} className="subscribe">
      <p className="subscribe-heading">{heading ?? 'Get one new recipe and food tradition each week.'}</p>
      <input type="hidden" name="source" value={source} />
      <input type="text" name="company" tabIndex={-1} autoComplete="off" className="hp" aria-hidden="true" />
      <label htmlFor="subscribe-email" className="sr-only">
        Email address
      </label>
      <input id="subscribe-email" type="email" name="email" required placeholder="you@example.com" />
      <button type="submit" disabled={pending}>
        {pending ? 'Subscribing...' : 'Subscribe'}
      </button>
      {state.message ? (
        <p role="status" className={state.status === 'error' ? 'error' : 'ok'}>
          {state.message}
        </p>
      ) : null}
    </form>
  )
}
