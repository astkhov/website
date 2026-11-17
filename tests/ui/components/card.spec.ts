import { test, expect } from '@playwright/test'

test.beforeEach(async ({ page }) => {
  await page.goto('/')
})

test.describe('Avatar', () => {
  test('shows initials derived from the name and is hidden from assistive tech', async ({ page }) => {
    const avatar = page.locator('.avatar')
    await expect(avatar).toHaveText('YN')
    await expect(avatar).toHaveAttribute('aria-hidden', 'true')
  })
})

test.describe('Skills', () => {
  test('lists all skills in order', async ({ page }) => {
    const items = page.getByRole('region', { name: 'Skills' }).getByRole('listitem')
    await expect(items).toHaveText(['TypeScript', 'React', 'Node.js', 'Java', 'Cloud'])
  })
})

test.describe('Contact links', () => {
  const links = [
    { name: /^Email/, href: 'mailto:hello@example.com', external: false },
    { name: /^Phone/, href: 'tel:+10000000000', external: false },
    { name: /^GitHub/, href: 'https://github.com/your-handle', external: true },
    { name: /^LinkedIn/, href: 'https://linkedin.com/in/your-handle', external: true },
  ]

  for (const { name, href, external } of links) {
    test(`${name} link points to ${href}`, async ({ page }) => {
      const link = page.getByRole('region', { name: 'Contact' }).getByRole('link', { name })
      await expect(link).toBeVisible()
      await expect(link).toHaveAttribute('href', href)
      if (external) {
        await expect(link).toHaveAttribute('target', '_blank')
      } else {
        await expect(link).not.toHaveAttribute('target', /.+/)
      }
      await expect(link).toHaveAttribute('rel', 'noreferrer')
    })
  }

  test('there are exactly four contact links', async ({ page }) => {
    await expect(page.getByRole('region', { name: 'Contact' }).getByRole('link')).toHaveCount(4)
  })

  test('external links open a new tab without navigating the current page', async ({ page, context }) => {
    // Block the real external site: only the opened tab's URL is asserted.
    await context.route(/^https:\/\/(github|linkedin)\.com\//, (route) => route.fulfill({ body: 'stub' }))
    const popupPromise = page.waitForEvent('popup')
    await page.getByRole('link', { name: /^GitHub/ }).click()
    const popup = await popupPromise
    await expect(popup).toHaveURL('https://github.com/your-handle')
    await expect(page).toHaveURL(/localhost:5173\/$/)
  })

  test('links are keyboard focusable and show a focus ring', async ({ page }) => {
    const first = page.getByRole('link', { name: /^Email/ })
    await first.focus()
    await expect(first).toBeFocused()
    await expect(first).toHaveCSS('outline-style', 'solid')
  })

  test('links respond to hover', async ({ page, isMobile }) => {
    test.skip(isMobile, 'hover is not meaningful on touch devices')
    const link = page.getByRole('link', { name: /^Email/ })
    const before = await link.evaluate((el) => getComputedStyle(el).borderColor)
    await link.hover()
    await expect.poll(() => link.evaluate((el) => getComputedStyle(el).borderColor)).not.toBe(before)
  })
})

test.describe('Dark mode', () => {
  test('page background changes with prefers-color-scheme', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'light' })
    const light = await page.evaluate(() => getComputedStyle(document.body).backgroundColor)
    await page.emulateMedia({ colorScheme: 'dark' })
    await expect.poll(() => page.evaluate(() => getComputedStyle(document.body).backgroundColor)).not.toBe(light)
  })
})
