import { expect, test } from '@playwright/test'

import { siteConfig } from '../../src/site.config'

test.describe('Frontend smoke', () => {
  test('home page shows the brand and the subscribe form', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await expect(page.locator('h1').first()).toHaveText(siteConfig.name)
    await expect(page.getByRole('button', { name: 'Subscribe' })).toBeVisible()
  })

  test('a reader can subscribe', async ({ page }) => {
    await page.goto('http://localhost:3000')
    await page.getByLabel('Email address').fill(`reader-${Date.now()}@example.com`)
    await page.getByRole('button', { name: 'Subscribe' }).click()
    await expect(page.getByRole('status')).toHaveText('Thanks for subscribing!')
  })

  test('legal pages and SEO files respond', async ({ request }) => {
    for (const path of ['/privacy', '/disclosures', '/sitemap.xml', '/robots.txt', '/feed.xml']) {
      const res = await request.get(`http://localhost:3000${path}`)
      expect(res.status(), path).toBe(200)
    }
  })
})
