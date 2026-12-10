/**
 * Payments seam. Not implemented yet: the first site only uses affiliate links.
 *
 * Plan (see docs/decisions/0002-monetization-affiliate-first.md):
 * - US entity: Stripe Checkout with Managed Payments (Stripe is merchant of record and
 *   handles sales tax / VAT; digital products only; +3.5% per transaction).
 * - Mainland China entity (client sites): Stripe does not onboard these businesses, so a
 *   second provider (Airwallex / PayPal / WorldFirst) implements the same interface.
 */
export interface CheckoutRequest {
  productId: string
  customerEmail?: string
  successPath: string
  cancelPath: string
}

export interface PaymentProvider {
  readonly name: string
  createCheckout(request: CheckoutRequest): Promise<{ url: string }>
}

export function getPaymentProvider(): PaymentProvider {
  throw new Error(
    'Payments are not enabled. Turn on features.digitalProducts or features.membership and implement a PaymentProvider first.',
  )
}
