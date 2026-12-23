import { test, expect, type Page } from '@playwright/test'
import { stubFonts, trackErrors } from '../helpers/console'

test.beforeEach(async ({ page }) => {
  await stubFonts(page)
})

test.describe('Home page (/)', () => {
  test('loads with correct title, language, meta and heading', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/$/)
    await expect(page).toHaveTitle('Дизайнер интерьера | Санкт-Петербург | Астахова Елена')
    await expect(page.locator('html')).toHaveAttribute('lang', 'ru')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'Дизайн интерьера в Санкт-Петербурге')
    await expect(page.getByRole('heading', { level: 1, name: 'ELENA ASTAKHOVA' })).toBeVisible()
  })

  test('renders brand subtitle, headline and tagline', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('ARCHITECTURE & INTERIOR DESIGN')).toBeVisible()
    await expect(page.getByText('Елена Астахова — Архитектор, Дизайнер интерьера.')).toBeVisible()
    await expect(page.getByText('Создаю интерьеры продуманные до мелочей.')).toBeVisible()
  })

  test('has no console errors or uncaught exceptions', async ({ page }) => {
    const errors = trackErrors(page)
    await page.goto('/')
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible()
    expect(errors).toEqual([])
  })

  test('favicon is served', async ({ request }) => {
    const res = await request.get('/favicon.svg')
    expect(res.ok()).toBe(true)
    expect(res.headers()['content-type']).toContain('svg')
  })

  test('unknown route falls back to the home page (no router, no 404 page)', async ({ page }) => {
    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { level: 1, name: 'ELENA ASTAKHOVA' })).toBeVisible()
  })
})

test.describe('Home page: the text about the designer slides in', () => {
  const animations = (page: Page) => page.locator('.intro').evaluate((el) => el.getAnimations().length)

  test('starts hidden and 60px to the right, then settles with a slow finish', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the animation is off on narrow screens')
    await page.goto('/')
    const run = await page.locator('.intro').evaluate((el) => {
      const [animation] = el.getAnimations()
      const state = () => ({ opacity: getComputedStyle(el).opacity, translate: getComputedStyle(el).translate })
      animation.pause()
      animation.currentTime = 0
      const start = state()
      animation.currentTime = 2000
      const effect = animation.effect as KeyframeEffect
      return { timing: effect.getComputedTiming(), easing: effect.getKeyframes()[0].easing, start, end: state() }
    })
    expect(run.timing).toMatchObject({ delay: 300, duration: 1700 })
    expect(run.easing).toBe('ease-in-out')
    expect(run.start).toEqual({ opacity: '0', translate: '60px' })
    expect(run.end).toEqual({ opacity: '1', translate: 'none' })
  })

  test('plays again every time the home page is opened', async ({ page, isMobile }) => {
    test.skip(isMobile, 'the animation is off on narrow screens')
    await page.goto('/')
    await page.getByRole('link', { name: 'Партнеры' }).click()
    await page.getByRole('link', { name: 'Главная' }).click()
    await expect(page.locator('.intro')).toBeVisible()
    expect(await animations(page)).toBe(1)
    expect(await page.locator('.intro').evaluate((el) => Number(el.getAnimations()[0].currentTime))).toBeLessThan(1500)
  })

  test('is off with the reduced motion setting', async ({ page }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' })
    await page.goto('/')
    await expect(page.locator('.intro')).toHaveCSS('opacity', '1')
    expect(await animations(page)).toBe(0)
  })

  test('is off on a narrow screen', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 })
    await page.goto('/')
    await expect(page.locator('.intro')).toHaveCSS('opacity', '1')
    expect(await animations(page)).toBe(0)
  })
})
