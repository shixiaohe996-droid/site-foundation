import { pageMetadata } from '@/core/seo/metadata'
import { siteConfig } from '@/site.config'

export const metadata = pageMetadata({ title: 'Privacy policy', path: '/privacy' })

// Starting template only. Have it reviewed before launch (CCPA applies to California readers).
export default function PrivacyPage() {
  return (
    <>
      <h1>Privacy policy</h1>
      <p className="meta">Draft template: review before launch.</p>
      <h2>What we collect</h2>
      <p>
        If you subscribe, we store your email address and the page you signed up on. We use
        privacy-friendly, cookie-free analytics to count page views. We do not sell your personal information.
      </p>
      <h2>Affiliate links</h2>
      <p>
        When you click an affiliate link, the store you visit may set its own cookies under its own privacy policy.
      </p>
      <h2>Your choices</h2>
      <p>
        You can unsubscribe at any time, or ask us to see or delete your data by emailing{' '}
        <a href={`mailto:${siteConfig.compliance.contactEmail}`}>{siteConfig.compliance.contactEmail}</a>.
      </p>
    </>
  )
}
