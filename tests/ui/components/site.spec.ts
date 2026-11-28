import { test, expect } from '@playwright/test'
import { stubFonts } from '../helpers/console'

test.beforeEach(async ({ page }) => {
  await stubFonts(page)
  await page.goto('/')
})

test.describe('Main menu', () => {
  const items = [
    { label: 'Главная', href: 'https://www.elenaastakhova.com' },
    { label: 'Портфолио', href: 'https://www.elenaastakhova.com/proekty' },
    { label: 'Какой проект заказать дизайнеру?', href: 'https://www.elenaastakhova.com/kakoj-proekt-zakazat-dizajneru' },
    { label: 'Пресса', href: 'https://www.elenaastakhova.com/pressa' },
    { label: 'Партнеры', href: 'https://www.elenaastakhova.com/partnery' },
    { label: 'Контакты', href: 'https://www.elenaastakhova.com/contacts' },
  ]

  test('lists all items in order', async ({ page }) => {
    await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('listitem')).toHaveText(items.map((i) => i.label))
  })

  for (const { label, href } of items) {
    test(`"${label}" links to ${href}`, async ({ page }) => {
      await expect(page.getByRole('navigation', { name: 'Main' }).getByRole('link', { name: label })).toHaveAttribute('href', href)
    })
  }

  test('only the first item is highlighted', async ({ page }) => {
    const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link')
    await expect(links.first()).toHaveClass(/active/)
    await expect(page.locator('.menu a.active')).toHaveCount(1)
  })
})

test.describe('Photos', () => {
  test('portrait, hero and three badges render as placeholders until real images are set', async ({ page }) => {
    await expect(page.locator('.portrait')).toBeVisible()
    await expect(page.locator('.hero')).toBeVisible()
    await expect(page.locator('.badge')).toHaveCount(3)
    await expect(page.getByRole('img')).toHaveCount(5)
  })
})

test.describe('Footer', () => {
  test('shows copyright and rights notice', async ({ page }) => {
    const footer = page.locator('footer')
    await expect(footer).toContainText('© 2023')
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
    await expect(footer.getByRole('link', { name: /^(Houzz|Instagram|VK|Telegram)$/ })).toHaveCount(4)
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

  test('dark panel is offset 230px and the hero fills the rest', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    const panel = await page.locator('.panel').boundingBox()
    const hero = await page.locator('.hero').boundingBox()
    expect(panel!.x).toBeCloseTo(230, 0)
    expect(panel!.width).toBeCloseTo(643, 0)
    expect(hero!.x).toBeCloseTo(873, 0)
    expect(hero!.x + hero!.width).toBeCloseTo(1440, 0)
  })
})
