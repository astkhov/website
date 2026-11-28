import { test, expect } from '@playwright/test'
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
