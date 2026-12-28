import { test, expect, type Page } from '@playwright/test'
import { stubFonts } from '../helpers/console'

const viewports = [
  { name: 'mobile-small', width: 320, height: 700 },
  { name: 'mobile', width: 375, height: 812 },
  { name: 'mobile-large', width: 430, height: 932 },
  { name: 'tablet', width: 768, height: 1024 },
  { name: 'small-desktop', width: 1024, height: 768 },
  { name: 'desktop', width: 1280, height: 800 },
  { name: 'large-desktop', width: 1920, height: 1080 },
]

// Viewport size is controlled explicitly here, so run once on desktop Chromium.
test.skip(({ isMobile }) => isMobile, 'covered by explicit viewports')

for (const vp of viewports) {
  test.describe(`${vp.name} ${vp.width}x${vp.height}`, () => {
    test.use({ viewport: { width: vp.width, height: vp.height } })

    test.beforeEach(async ({ page }) => {
      await stubFonts(page)
      await page.goto('/')
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    })

    test('no horizontal overflow', async ({ page }) => {
      const { scrollWidth, clientWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        clientWidth: document.documentElement.clientWidth,
      }))
      expect(scrollWidth).toBeLessThanOrEqual(clientWidth)
    })

    // when the page is one column the menu is behind a button
    const openMenuIfCollapsed = async (page: Page) => {
      if (vp.width <= 1000) await page.getByRole('button', { name: 'Меню' }).click()
    }

    test('brand, menu, footer text and all links fit within the viewport width', async ({ page }) => {
      await openMenuIfCollapsed(page)
      const targets = [page.locator('.brand'), page.locator('.menu'), page.locator('.footer__legal'), page.locator('.hero'), ...(await page.getByRole('link').all())]
      for (const el of targets) {
        const box = await el.boundingBox()
        expect(box).not.toBeNull()
        expect(box!.x).toBeGreaterThanOrEqual(0)
        expect(box!.x + box!.width).toBeLessThanOrEqual(vp.width)
      }
    })

    test('all content is present and the footer is reachable', async ({ page }) => {
      await openMenuIfCollapsed(page)
      await expect(page.getByRole('link')).toHaveCount(12) // 1 brand + 6 menu + 1 email + 4 social
      if (vp.width <= 1000) await page.keyboard.press('Escape')
      const email = page.getByRole('link', { name: 'lenaasta@mail.ru' })
      await email.scrollIntoViewIfNeeded()
      await expect(email).toBeInViewport()
    })

    for (const path of ['proekty', 'pressa', 'partnery', 'kakoj-proekt', 'kakoj-proekt/1', 'kakoj-proekt/4', 'contacts']) {
      test(`#/${path}: no horizontal overflow`, async ({ page }) => {
        await page.goto(`/#/${path}`)
        await expect(page.locator('main')).toBeVisible()
        const overflow = await page.evaluate(() =>
          [...document.querySelectorAll('main *, footer *')].filter((el) => {
            const r = el.getBoundingClientRect()
            return r.width > 0 && (r.right > document.documentElement.clientWidth + 1 || r.left < -1)
          }).length,
        )
        expect(overflow).toBe(0)
      })
    }
  })
}
