import { test, expect } from '@playwright/test'

const viewports = [
  { name: 'mobile-small', width: 320, height: 700 },
  { name: 'mobile', width: 375, height: 812 },
  { name: 'mobile-large', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'large-desktop', width: 1920, height: 1080 },
]

// Viewport size is controlled explicitly here, so run once on desktop Chromium.
test.skip(({ isMobile }) => isMobile, 'covered by explicit viewports')

for (const vp of viewports) {
  test.describe(`${vp.name} ${vp.width}x${vp.height}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } })

    test('no horizontal overflow', async ({ page }) => {
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
    })

    test('card and all contact links fit within the viewport width', async ({ page }) => {
      await page.goto('/')
      const boxes = [page.getByRole('article'), ...(await page.getByRole('link').all())]
      for (const el of boxes) {
        const box = await el.boundingBox()
        expect(box).not.toBeNull()
        expect(box!.x).toBeGreaterThanOrEqual(0)
        expect(box!.x + box!.width).toBeLessThanOrEqual(vp.width)
      }
    })

    test('all content is present and reachable', async ({ page }) => {
      await page.goto('/')
      await expect(page.getByRole('link')).toHaveCount(4)
      await page.getByRole('link', { name: /^LinkedIn/ }).scrollIntoViewIfNeeded()
      await expect(page.getByRole('link', { name: /^LinkedIn/ })).toBeInViewport()
    })
  })
}
