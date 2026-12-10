import { pageMetadata } from '@/core/seo/metadata'
import { siteConfig } from '@/site.config'

export const metadata = pageMetadata({ title: 'Disclosures', path: '/disclosures' })

export default function DisclosuresPage() {
  return (
    <>
      <h1>Disclosures</h1>
      <h2>Health information</h2>
      <p>{siteConfig.compliance.healthDisclaimer}</p>
      <h2>Affiliate links</h2>
      <p>{siteConfig.compliance.affiliateDisclosure}</p>
      <h2>Contact</h2>
      <p>
        Questions or corrections: <a href={`mailto:${siteConfig.compliance.contactEmail}`}>{siteConfig.compliance.contactEmail}</a>
      </p>
    </>
  )
}
