import { test, expect } from '@playwright/test'
import { trackErrors } from '../helpers/console'

test.describe('Home page (/)', () => {
  test('loads with correct title, meta and heading', async ({ page }) => {
    await page.goto('/')
    await expect(page).toHaveURL(/\/$/)
    await expect(page).toHaveTitle('Your Name — Business Card')
    await expect(page.locator('meta[name="description"]')).toHaveAttribute('content', 'Personal business card website')
    await expect(page.getByRole('main')).toBeVisible()
    await expect(page.getByRole('heading', { level: 1, name: 'Your Name' })).toBeVisible()
  })

  test('renders profile details', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByText('Software Engineer')).toBeVisible()
    await expect(page.getByText('City, Country')).toBeVisible()
    await expect(page.getByText('I build fast, accessible and well-crafted software.')).toBeVisible()
  })

  test('article is labelled by the name heading', async ({ page }) => {
    await page.goto('/')
    await expect(page.getByRole('article', { name: 'Your Name' })).toBeVisible()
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

  test('unknown route falls back to the card (no router, no 404 page)', async ({ page }) => {
    await page.goto('/does-not-exist')
    await expect(page.getByRole('heading', { level: 1, name: 'Your Name' })).toBeVisible()
  })
})
