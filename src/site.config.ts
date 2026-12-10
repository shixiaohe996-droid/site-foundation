/**
 * Everything that differs between sites lives here.
 * Pivoting to a new niche = edit this file + the files under src/niche/.
 */
export const siteConfig = {
  name: 'Kitchen Wisdom from China',
  tagline: 'Everyday Chinese food traditions, explained for American kitchens.',
  description:
    'Traditional Chinese food therapy (食补), seasonal eating and home recipes, written by someone who grew up with them.',
  url: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
  locale: 'en-US',
  author: {
    name: 'Site Author',
    bio: 'Grew up in Sanmenxia, Henan; now cooking the family recipes in California.',
  },
  nav: [
    { label: 'Articles', href: '/articles' },
    { label: 'Ingredients', href: '/ingredients' },
    { label: 'Recipes', href: '/recipes' },
  ],
  theme: {
    accent: '#a33b2b',
    background: '#fbf8f3',
    text: '#1f1b16',
    muted: '#6b6157',
  },
  /** Feature switches. Build the switch, not the feature, until a site needs it. */
  features: {
    newsletter: true,
    affiliateLinks: true,
    digitalProducts: false,
    membership: false,
    aiAdvisor: false,
  },
  compliance: {
    /** Shown on every article and ingredient page. */
    healthDisclaimer:
      'This content shares traditional Chinese food culture for general information only. It is not medical advice and has not been evaluated by the FDA. Nothing here is intended to diagnose, treat, cure or prevent any disease. Talk to your doctor before changing your diet, especially if you are pregnant, nursing, taking medication or managing a health condition.',
    /** Shown on any page that contains an affiliate link. */
    affiliateDisclosure:
      'Some links on this page are affiliate links. If you buy through them we may earn a small commission at no extra cost to you. We only link to products we would use ourselves.',
    contactEmail: 'hello@example.com',
  },
} as const

export type SiteConfig = typeof siteConfig
