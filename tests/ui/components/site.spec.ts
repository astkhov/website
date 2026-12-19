import { test, expect } from '@playwright/test'
import { stubFonts } from '../helpers/console'

test.beforeEach(async ({ page }) => {
  await stubFonts(page)
  await page.goto('/')
})

test.describe('Main menu', () => {
  const items = [
    { label: 'Главная', href: '#/' },
    { label: 'Портфолио', href: '#/proekty' },
    { label: 'Какой проект заказать дизайнеру?', href: '#/kakoj-proekt' },
    { label: 'Пресса', href: '#/pressa' },
    { label: 'Партнеры', href: '#/partnery' },
    { label: 'Контакты', href: '#/contacts' },
  ]

  test('lists all items in order', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('listitem')).toHaveText(items.map((i) => i.label))
  })

  for (const { label, href } of items) {
    test(`"${label}" links to ${href}`, async ({ page }) => {
      await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: label })).toHaveAttribute('href', href)
    })
  }

  test('highlights the current section only', async ({ page }) => {
    await expect(page.locator('.menu a.active')).toHaveText('Главная')
    await page.getByRole('link', { name: 'Партнеры' }).click()
    await expect(page.locator('.menu a.active')).toHaveText('Партнеры')
  })
})

test.describe('Footer', () => {
  test('shows copyright with the current year and the rights notice', async ({ page }) => {
    await page.clock.setFixedTime(new Date('2031-06-15T12:00:00'))
    await page.reload()
    const footer = page.locator('footer')
    await expect(footer).toContainText('© 2031')
    await expect(footer).toContainText('Елена Астахова')
    await expect(footer).toContainText('ВСЕ ПРАВА ЗАЩИЩЕНЫ')
  })

  test('email is a mailto link', async ({ page }) => {
    await expect(page.getByRole('link', { name: 'lenaasta@mail.ru' })).toHaveAttribute('href', 'mailto:lenaasta@mail.ru')
  })

  test('has four labelled social links to the real profiles, opening in a new tab', async ({ page }) => {
    const socials = [
      { name: 'Houzz', href: 'https://www.houzz.ru/pro/lenaasta' },
      { name: 'Instagram', href: 'https://instagram.com/lenaasta' },
      { name: 'VK', href: 'https://vk.com/elenaastakhovadesign' },
      { name: 'Telegram', href: 'https://t.me/lenaasta' },
    ]
    const footer = page.locator('footer')
    await expect(footer.getByText('Соцсети')).toBeVisible()
    for (const { name, href } of socials) {
      const link = footer.getByRole('link', { name, exact: true })
      await expect(link).toHaveAttribute('href', href)
      await expect(link).toHaveAttribute('target', '_blank')
      await expect(link).toHaveAttribute('rel', 'noreferrer')
    }
  })
})

test.describe('Desktop layout', () => {
  test.skip(({ isMobile }) => isMobile, 'fixed desktop geometry')

  test('sidebar is offset 230px and the hero fills the rest', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    const sidebar = await page.locator('.sidebar').boundingBox()
    const hero = await page.locator('.hero').boundingBox()
    expect(sidebar!.x).toBeCloseTo(230, 0)
    expect(hero!.x).toBeCloseTo(873, 0)
    expect(hero!.x + hero!.width).toBeCloseTo(1440, 0)
  })
})
