import type { Product } from '@/payload-types'
import { siteConfig } from '@/site.config'

/**
 * Renders a product. Affiliate links always carry rel="sponsored" so search engines
 * do not treat them as editorial endorsements. Callers must also render <AffiliateDisclosure />.
 */
export function ProductCard({ product }: { product: Product }) {
  if (product.type === 'affiliate') {
    if (!siteConfig.features.affiliateLinks || !product.affiliateUrl) return null
    return (
      <div className="product">
        <strong>{product.name}</strong>
        {product.summary ? <p>{product.summary}</p> : null}
        <a href={product.affiliateUrl} rel="sponsored nofollow noopener" target="_blank">
          View on {product.merchant || 'the store'}
        </a>
      </div>
    )
  }

  // Digital products and memberships need the payments module (Stripe Managed Payments).
  // Until it exists they stay hidden even if a record is created.
  return null
}

export const hasAffiliateProducts = (products: (Product | number | null | undefined)[] = []) =>
  products.some((p) => typeof p === 'object' && p?.type === 'affiliate' && Boolean(p.affiliateUrl))
