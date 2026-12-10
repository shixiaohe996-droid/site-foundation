import { siteConfig } from '@/site.config'

/** Required on every page that discusses food and health. */
export function HealthDisclaimer() {
  return (
    <aside className="notice" role="note" aria-label="Health disclaimer">
      {siteConfig.compliance.healthDisclaimer}
    </aside>
  )
}

/** Required (FTC) near the top of any page that contains an affiliate link. */
export function AffiliateDisclosure() {
  if (!siteConfig.features.affiliateLinks) return null
  return (
    <aside className="notice" role="note" aria-label="Affiliate disclosure">
      {siteConfig.compliance.affiliateDisclosure}
    </aside>
  )
}
