import { test, expect, type Page } from '@playwright/test'
import { stubFonts } from '../helpers/console'

test.beforeEach(async ({ page }) => {
  await stubFonts(page)
  await page.goto('/')
})

test.describe('Main menu', () => {
  test.beforeEach(async ({ page }) => {
    const toggle = page.getByRole('button', { name: 'Меню' })
    if (await toggle.isVisible()) await toggle.click()
  })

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

test.describe('Dropdown menu when the page is one column', () => {
  test.beforeEach(async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 })
    await page.goto('/')
  })

  const toggle = (page: Page) => page.getByRole('button', { name: 'Меню' })
  const menu = (page: Page) => page.getByRole('navigation', { name: 'Main' })

  test('starts closed: brand on the left, menu button on the right', async ({ page }) => {
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false')
    await expect(menu(page)).toBeHidden()
    const brand = (await page.locator('.brand').boundingBox())!
    const button = (await toggle(page).boundingBox())!
    expect(brand.x).toBeLessThan(button.x)
    expect(button.x + button.width).toBeLessThanOrEqual(800)
    await expect(page.getByText('ARCHITECTURE & INTERIOR DESIGN')).toBeVisible()
  })

  test('opens with all items, the current one in yellow', async ({ page }) => {
    await toggle(page).click()
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'true')
    await expect(menu(page).getByRole('link')).toHaveCount(6)
    await expect(menu(page).getByRole('link', { name: 'Главная' })).toHaveCSS('color', 'rgb(255, 227, 15)')
    await expect(menu(page).getByRole('link', { name: 'Пресса' })).toHaveCSS('color', 'rgb(255, 255, 255)')
  })

  test('closes with the button, Escape, the dimmed area and a chosen item', async ({ page }) => {
    await toggle(page).click()
    await toggle(page).click()
    await expect(menu(page)).toBeHidden()

    await toggle(page).click()
    await page.keyboard.press('Escape')
    await expect(menu(page)).toBeHidden()

    await toggle(page).click()
    await menu(page).click({ position: { x: 5, y: 700 } })
    await expect(menu(page)).toBeHidden()

    await toggle(page).click()
    await menu(page).getByRole('link', { name: 'Партнеры' }).click()
    await expect(page).toHaveURL(/#\/partnery$/)
    await expect(menu(page)).toBeHidden()
    await expect(toggle(page)).toHaveAttribute('aria-expanded', 'false')
  })

  test('widening the window to desktop closes the menu and unlocks scrolling', async ({ page }) => {
    await toggle(page).click()
    expect(await page.evaluate(() => document.documentElement.style.overflow)).toBe('hidden')
    await page.setViewportSize({ width: 1280, height: 900 })
    await expect(toggle(page)).toBeHidden()
    await expect.poll(() => page.evaluate(() => document.documentElement.style.overflow)).toBe('')
    await page.setViewportSize({ width: 800, height: 900 })
    await expect(menu(page)).toBeHidden()
  })

  test('the header scrolls away with the page', async ({ page }) => {
    await page.evaluate(() => window.scrollTo(0, 600))
    expect((await toggle(page).boundingBox())!.y).toBeLessThan(0)
  })
})

test('on desktop the menu is always shown and there is no menu button', async ({ page, isMobile }) => {
  test.skip(isMobile, 'fixed desktop geometry')
  await page.goto('/')
  await expect(page.getByRole('navigation', { name: 'Main' })).toBeVisible()
  await expect(page.getByRole('button', { name: 'Меню' })).toBeHidden()
})

test.describe('Brand in the header', () => {
  const brand = (page: Page) => page.getByRole('link', { name: /ELENA ASTAKHOVA/ })

  for (const part of ['.brand__name', '.brand__subtitle']) {
    test(`clicking ${part} goes to Home`, async ({ page }) => {
      await page.goto('/#/partnery')
      await page.locator(part).click()
      await expect(page).toHaveURL(/#\/$/)
      await expect(page.locator('.intro')).toBeVisible()
    })
  }

  test('looks like plain text but is a link for mouse and keyboard', async ({ page }) => {
    await page.goto('/#/partnery')
    await expect(brand(page)).toHaveCSS('cursor', 'pointer')
    await expect(brand(page)).toHaveCSS('text-decoration-line', 'none')
    await expect(brand(page)).toHaveCSS('color', 'rgb(255, 255, 255)')
    await brand(page).focus()
    await page.keyboard.press('Enter')
    await expect(page).toHaveURL(/#\/$/)
  })

  test('closes the open menu, also when already on Home', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 })
    for (const start of ['/#/', '/#/partnery']) {
      await page.goto(start)
      const toggle = page.getByRole('button', { name: 'Меню' })
      await toggle.click()
      await brand(page).click()
      await expect(toggle).toHaveAttribute('aria-expanded', 'false')
      await expect(page).toHaveURL(/#\/$/)
    }
  })
})

test.describe('Desktop left block stands clear of the page content', () => {
  test.skip(({ isMobile }) => isMobile, 'fixed desktop geometry')

  /** Edges of the menu's real text and the nearest content beside it. */
  const edges = (page: Page) =>
    page.evaluate(() => {
      const textRects = (el: Element) => {
        const range = document.createRange()
        range.selectNodeContents(el)
        return [...range.getClientRects()]
      }
      const links = [...document.querySelectorAll('.menu a')]
      const rects = links.flatMap(textRects)
      const right = Math.max(...rects.map((r) => r.right))
      const left = Math.min(...rects.map((r) => r.left))
      const top = Math.min(...rects.map((r) => r.top))
      const bottom = Math.max(...rects.map((r) => r.bottom))
      const beside = [...document.querySelectorAll('main img, main p, main li, main a, main input, main textarea')]
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 5 && r.bottom > top && r.top < bottom)
      const long = links.find((a) => a.textContent!.startsWith('Какой'))!
      return { left, gap: Math.min(...beside.map((r) => r.left)) - right, longLines: textRects(long).length }
    })

  const routes = ['', 'proekty', 'kakoj-proekt', 'kakoj-proekt/1', 'pressa', 'partnery', 'contacts']
  for (const width of [1001, 1027, 1043, 1044, 1440]) {
    test(`${width}px: the menu keeps its distance on every page`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 })
      for (const hash of routes) {
        await page.goto(`/#/${hash}`)
        await expect(page.locator('main')).toBeVisible()
        const e = await edges(page)
        expect(e.gap, hash).toBeGreaterThanOrEqual(18)
        expect(e.left, hash).toBeGreaterThanOrEqual(0)
        expect(e.longLines, hash).toBe(width < 1044 ? 2 : 1)
      }
    })
  }

  test('brand and menu move 24px left together', async ({ page }) => {
    await page.setViewportSize({ width: 1440, height: 900 })
    await page.goto('/')
    const sidebar = (await page.locator('.sidebar').boundingBox())!
    expect((await page.locator('.brand').boundingBox())!.x - sidebar.x).toBeCloseTo(7 - 24, 0)
    expect((await page.locator('.menu').boundingBox())!.x - sidebar.x).toBeCloseTo(-24, 0)
  })
})

test.describe('No empty space below the footer', () => {
  test.skip(({ isMobile }) => isMobile, 'viewports are set explicitly')

  const measure = (page: Page) =>
    page.evaluate(() => {
      const footer = document.querySelector('footer')!
      const last = Math.max(...[...footer.querySelectorAll('p, a, svg')].map((el) => el.getBoundingClientRect().bottom))
      return {
        below: document.documentElement.scrollHeight - (last + window.scrollY),
        stageToFooter: footer.getBoundingClientRect().top - document.querySelector('.stage')!.getBoundingClientRect().bottom,
      }
    })

  const routes = ['', 'proekty', 'kakoj-proekt', 'kakoj-proekt/1', 'pressa', 'partnery', 'contacts']
  for (const [width, height] of [[1440, 900], [1920, 1080], [1280, 1400], [412, 839], [800, 1400]]) {
    test(`${width}x${height}: 4px under the last footer item on every page`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      for (const hash of routes) {
        await page.goto(`/#/${hash}`)
        await expect(page.locator('main')).toBeVisible()
        const m = await measure(page)
        expect(m.below, hash).toBeGreaterThanOrEqual(3)
        expect(m.below, hash).toBeLessThanOrEqual(6)
        expect(m.stageToFooter, hash).toBeCloseTo(0, 0)
      }
    })
  }
})

test.describe('Page content is centred on the dark background', () => {
  test.skip(({ isMobile }) => isMobile, 'viewports are set explicitly')

  /** Dark space above and below the content; on narrow screens it starts under the header. */
  const space = async (page: Page) => {
    await page.waitForFunction(() => [...document.querySelectorAll('main img')].every((img) => (img as HTMLImageElement).complete))
    return page.evaluate(() => {
      const desktop = window.innerWidth > 1000
      const stage = document.querySelector('.stage')!.getBoundingClientRect()
      const top = desktop ? stage.top : document.querySelector('.sidebar')!.getBoundingClientRect().bottom
      // the big Home photo is a full-height backdrop on desktop, part of the content on narrow screens
      const boxes = [...document.querySelectorAll('main *')]
        .filter((el) => !el.closest('dialog') && !(desktop && el.closest('.hero')))
        .map((el) => el.getBoundingClientRect())
        .filter((r) => r.width > 2 && r.height > 2)
      return { above: Math.min(...boxes.map((r) => r.top)) - top, below: stage.bottom - Math.max(...boxes.map((r) => r.bottom)) }
    })
  }

  const routes = ['', 'proekty', 'kakoj-proekt', 'kakoj-proekt/1', 'kakoj-proekt/4', 'pressa', 'partnery', 'contacts']
  for (const [width, height] of [[1440, 900], [1920, 1080], [1001, 700], [412, 839], [800, 1400]]) {
    test(`${width}x${height}: as much dark space above as below on every page`, async ({ page }) => {
      await page.setViewportSize({ width, height })
      for (const hash of routes) {
        await page.goto(`/#/${hash}`)
        await expect(page.locator('main')).toBeVisible()
        const s = await space(page)
        expect(Math.abs(s.above - s.below), `${hash} above=${s.above} below=${s.below}`).toBeLessThanOrEqual(2)
        expect(s.above, hash).toBeGreaterThanOrEqual(23)
      }
    })
  }

  test('stays centred after «Показать больше»', async ({ page }) => {
    await page.setViewportSize({ width: 412, height: 839 })
    await page.goto('/#/partnery')
    await page.getByRole('button', { name: 'Показать больше' }).click()
    const s = await space(page)
    expect(Math.abs(s.above - s.below)).toBeLessThanOrEqual(2)
  })
})
