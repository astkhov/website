import { test, expect, type Page } from '@playwright/test'
import { stubFonts, trackErrors } from '../helpers/console'

test.beforeEach(async ({ page }) => {
  await stubFonts(page)
})

/** Waits until every image on the page has loaded and none is broken. */
const expectImages = async (page: Page, count: number) => {
  await expect(page.locator('main img')).toHaveCount(count)
  await expect
    .poll(() => page.locator('main img').evaluateAll((imgs) => imgs.filter((i) => !(i as HTMLImageElement).naturalWidth).length))
    .toBe(0)
}

for (const { path, images } of [
  { path: '/', images: 7 },
  { path: '/#/proekty', images: 1 },
  { path: '/#/pressa', images: 6 },
  { path: '/#/partnery', images: 9 },
]) {
  test(`${path} loads its images without errors`, async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto(path)
    await expectImages(page, images)
    expect(errors).toEqual([])
  })
}

test('portfolio arrows move through the photos and wrap around', async ({ page }) => {
  await page.goto('/#/proekty')
  const photo = page.locator('.slideshow img')
  await expect(photo).toHaveAttribute('alt', 'Фото 1 из 93')
  const landscape = await page.locator('.slideshow').boundingBox()
  await page.getByRole('button', { name: 'Назад' }).click()
  await expect(photo).toHaveAttribute('alt', 'Фото 93 из 93')
  // the last photo has a different shape; the frame must keep its size
  await expect.poll(async () => (await page.locator('.slideshow').boundingBox())!.height).toBeCloseTo(landscape!.height, 0)
  await page.getByRole('button', { name: 'Вперед' }).click()
  await expect(photo).toHaveAttribute('alt', 'Фото 1 из 93')
})

test('press thumbnails switch the publication', async ({ page }) => {
  await page.goto('/#/pressa')
  await page.getByRole('button', { name: 'Публикация 3' }).click()
  await expect(page.locator('.press__main img')).toHaveAttribute('alt', 'Публикация 3 из 4')
})

test('project types lead to project pages with downloadable PDFs', async ({ page, request }) => {
  await page.goto('/#/kakoj-proekt')
  const types = page.locator('.types a')
  await expect(types).toHaveCount(5)
  let documents = 0
  for (const id of ['1', '2', '3', '4', '5']) {
    await page.goto(`/#/kakoj-proekt/${id}`)
    await expect(page.getByRole('heading', { level: 2 })).toBeVisible()
    for (const link of await page.locator('.project__docs a').all()) {
      const res = await request.head((await link.getAttribute('href'))!)
      expect(res.headers()['content-type']).toContain('pdf')
      documents++
    }
  }
  expect(documents).toBe(6)
})

test('the menu never leaves for the original site', async ({ page }) => {
  await page.goto('/')
  const toggle = page.getByRole('button', { name: 'Меню' })
  if (await toggle.isVisible()) await toggle.click()
  const links = page.getByRole('navigation', { name: 'Main' }).getByRole('link')
  await expect(links).toHaveCount(6)
  for (const link of await links.all()) await expect(link).toHaveAttribute('href', /^#\//)
})

test('contacts page has the address and a form with required fields', async ({ page }) => {
  await page.goto('/#/contacts')
  await expect(page.locator('main').getByRole('link', { name: 'lenaasta@mail.ru' })).toHaveAttribute('href', 'mailto:lenaasta@mail.ru')
  await expect(page.getByRole('textbox', { name: 'Имя' })).toHaveAttribute('required', '')
  await expect(page.getByRole('textbox', { name: 'Email' })).toHaveAttribute('required', '')
  await expect(page.getByRole('button', { name: 'Отправить' })).toBeVisible()
})

test('home and project pages show their texts', async ({ page }) => {
  await page.goto('/')
  await expect(page.locator('.intro__story p')).not.toHaveCount(0)
  for (const id of ['1', '2', '3', '4', '5']) {
    await page.goto(`/#/kakoj-proekt/${id}`)
    await expect(page.locator('.project__text p').first()).toBeVisible()
  }
})

test('texts do not overlap other blocks on desktop', async ({ page, isMobile }) => {
  test.skip(isMobile, 'fixed desktop geometry')
  await page.unrouteAll()
  await page.setViewportSize({ width: 1440, height: 900 })
  const box = async (selector: string) => (await page.locator(selector).first().boundingBox())!

  await page.goto('/')
  await page.evaluate(() => document.fonts.ready)
  const intro = await box('.intro')
  expect(intro.y + intro.height).toBeLessThanOrEqual((await box('.badge--diploma1')).y)

  for (const id of ['1', '2', '3', '4', '5']) {
    await page.goto(`/#/kakoj-proekt/${id}`)
    const back = await box('.project__back')
    expect(back.y + back.height).toBeLessThanOrEqual((await box('footer')).y)
  }
})

test('a press spread opens full screen, can be browsed and closed', async ({ page }) => {
  await page.goto('/#/pressa')
  await page.getByRole('button', { name: 'Увеличить' }).click()
  const viewer = page.getByRole('dialog', { name: 'Просмотр' })
  await expect(viewer.getByRole('img')).toHaveAttribute('alt', 'Публикация 1 из 4')
  await viewer.getByRole('button', { name: 'Вперед' }).click()
  await expect(viewer.getByRole('img')).toHaveAttribute('alt', 'Публикация 2 из 4')
  await page.keyboard.press('Escape')
  await expect(viewer).toHaveCount(0)
})

test('tab titles follow the page', async ({ page }) => {
  await page.goto('/#/kakoj-proekt')
  await expect(page).toHaveTitle('Какой проект заказать дизайнеру? | astakhova')
  await page.goto('/#/kakoj-proekt/3')
  await expect(page).toHaveTitle('3 | astakhova')
  await page.goto('/#/pressa')
  await expect(page).toHaveTitle('Дизайнер интерьера | Санкт-Петербург | Астахова Елена')
})

test('every page has a dark full-width background down to the white footer', async ({ page }) => {
  for (const hash of ['', 'proekty', 'kakoj-proekt', 'kakoj-proekt/1', 'pressa', 'partnery', 'contacts']) {
    await page.goto(`/#/${hash}`)
    const stage = page.locator('.stage')
    await expect(stage, hash).toHaveCSS('background-color', 'rgb(36, 36, 36)')
    await expect(page.locator('.content'), hash).toHaveCSS('background-color', /rgba\(0, 0, 0, 0\)|rgb\(36, 36, 36\)/)
    await expect(page.locator('body'), hash).toHaveCSS('background-color', 'rgb(255, 255, 255)')
    await expect(page.locator('footer'), hash).toHaveCSS('background-color', 'rgba(0, 0, 0, 0)')
    const box = (await stage.boundingBox())!
    expect(box.x, hash).toBe(0)
    expect(box.width, hash).toBeCloseTo(await page.evaluate(() => document.documentElement.clientWidth), 0)
    expect((await page.locator('footer').boundingBox())!.y, hash).toBeCloseTo(box.y + box.height, 0)
  }
})

test.describe('Partners: "Показать больше" when the page is one column', () => {
  test.skip(({ isMobile }) => isMobile, 'viewport is set explicitly')
  const logos = (page: Page) => page.locator('.partners li')
  const more = (page: Page) => page.getByRole('button', { name: 'Показать больше' })

  test.beforeEach(async ({ page }) => {
    await stubFonts(page)
    await page.setViewportSize({ width: 412, height: 900 })
    await page.goto('/#/partnery')
  })

  test('starts with 6 logos in two columns and the button under them', async ({ page }) => {
    await expect(logos(page).locator('visible=true')).toHaveCount(6)
    const xs = new Set((await logos(page).locator('visible=true').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().x)))))
    expect(xs.size).toBe(2)
    const last = (await logos(page).nth(5).boundingBox())!
    const button = (await more(page).boundingBox())!
    expect(button.y).toBeGreaterThanOrEqual(last.y + last.height)
    expect(button.x + button.width / 2).toBeCloseTo(206, 0)
    await expect(more(page)).toHaveCSS('text-decoration-line', 'underline')
    await expect(more(page)).toHaveCSS('font-size', '18px')
    await expect(more(page)).toHaveCSS('color', 'rgb(255, 255, 255)')
  })

  test('shows the other 3, removes the button and moves focus to the first new logo', async ({ page }) => {
    await more(page).click()
    await expect(logos(page).locator('visible=true')).toHaveCount(9)
    await expect(more(page)).toHaveCount(0)
    await expect(logos(page).nth(6)).toBeFocused()
  })

  test('coming back to the page starts with 6 again', async ({ page }) => {
    await more(page).click()
    await page.goto('/#/')
    await page.goto('/#/partnery')
    await expect(logos(page).locator('visible=true')).toHaveCount(6)
    await expect(more(page)).toBeVisible()
  })

  test('on a tablet the rows are 600px wide, centred, still two columns', async ({ page }) => {
    await page.setViewportSize({ width: 900, height: 900 })
    const box = (await page.locator('.partners').boundingBox())!
    expect(box.width).toBeCloseTo(600, 0)
    expect(box.x + box.width / 2).toBeCloseTo(450, 0)
    const xs = new Set(await logos(page).locator('visible=true').evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().x))))
    expect(xs.size).toBe(2)
  })
})

test('on desktop all 9 partners are shown and there is no button', async ({ page, isMobile }) => {
  test.skip(isMobile, 'fixed desktop geometry')
  await page.goto('/#/partnery')
  await expect(page.locator('.partners li').locator('visible=true')).toHaveCount(9)
  await expect(page.getByRole('button', { name: 'Показать больше' })).toBeHidden()
})
