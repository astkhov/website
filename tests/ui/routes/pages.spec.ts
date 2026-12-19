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
