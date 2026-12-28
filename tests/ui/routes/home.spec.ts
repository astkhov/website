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

  test('tab icon is the black EA monogram in SVG and PNG, all files served', async ({ page, request }) => {
    await page.goto('/')
    const icons = await page.locator('link[rel~="icon"], link[rel="apple-touch-icon"]').evaluateAll((links) =>
      links.map((l) => ({ rel: l.getAttribute('rel'), type: l.getAttribute('type'), sizes: l.getAttribute('sizes'), href: (l as HTMLLinkElement).href })),
    )
    expect(icons.map((i) => i.type ?? i.rel)).toEqual(['image/svg+xml', 'image/png', 'apple-touch-icon'])
    for (const icon of icons) {
      const res = await request.get(icon.href)
      expect(res.ok(), icon.href).toBe(true)
      expect(res.headers()['content-type'], icon.href).toContain(icon.type === 'image/svg+xml' ? 'svg' : 'png')
    }
    const svg = await (await request.get(icons[0].href)).text()
    expect(svg).toContain('fill="#000"')
    expect(svg).toContain('fill="#fff"')
    expect(svg).not.toContain('<text')
    expect(svg).not.toContain('YN')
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

test.describe('Home page: a dark strip shades the edge of the big photo', () => {
  const strip = (page: Page) =>
    page.locator('.hero').evaluate((el) => {
      const style = getComputedStyle(el, '::after')
      const box = el.getBoundingClientRect()
      return {
        color: style.backgroundColor,
        width: style.width,
        height: style.height,
        left: style.left,
        top: style.top,
        heroWidth: `${box.width}px`,
        heroHeight: `${box.height}px`,
      }
    })

  test('is a vertical strip along the left edge on desktop', async ({ page, isMobile }) => {
    test.skip(isMobile, 'fixed desktop geometry')
    await page.goto('/')
    const s = await strip(page)
    expect(s).toMatchObject({ color: 'rgba(36, 36, 36, 0.78)', width: '28px', top: '0px' })
    expect(s.height).toBe(s.heroHeight)
    // the portrait stays clear of the strip
    const portrait = (await page.locator('.portrait').boundingBox())!
    const hero = (await page.locator('.hero').boundingBox())!
    expect(portrait.x + portrait.width).toBeLessThanOrEqual(hero.x + parseFloat(s.left))
  })

  test('is not shown when the page is one column', async ({ page }) => {
    await page.setViewportSize({ width: 800, height: 900 })
    await page.goto('/')
    const display = await page.locator('.hero').evaluate((el) => getComputedStyle(el, '::after').display)
    expect(display).toBe('none')
    const box = (await page.locator('.hero').boundingBox())!
    expect(box.x).toBeGreaterThanOrEqual(0)
    expect(box.x + box.width).toBeLessThanOrEqual(800)
  })
})

test.describe('Text and portrait side by side when the page is one column', () => {
  test.skip(({ isMobile }) => isMobile, 'viewport is set explicitly')
  const geometry = (page: Page) =>
    page.evaluate(() => {
      const box = (sel: string) => document.querySelector(sel)!.getBoundingClientRect()
      return { about: box('.about'), intro: box('.intro'), portrait: box('.portrait'), font: parseFloat(getComputedStyle(document.querySelector('.intro')!).fontSize) }
    })

  test('phone: text on the left (72%), portrait on the right (28%), same top and height', async ({ page }) => {
    await stubFonts(page)
    await page.setViewportSize({ width: 412, height: 900 })
    await page.goto('/')
    await expect(page.locator('.intro')).toBeVisible()
    const g = await geometry(page)
    expect(g.intro.right).toBeLessThanOrEqual(g.portrait.left + 1)
    expect(g.portrait.top).toBeCloseTo(g.intro.top, 0)
    expect(g.portrait.height).toBeCloseTo(g.intro.height, 0)
    expect(g.portrait.width / g.about.width).toBeCloseTo(0.28, 1)
    expect(g.font).toBeCloseTo(16.5, 1)
  })

  test('tablet: the row is 600px wide, centred, text at most 18px', async ({ page }) => {
    await stubFonts(page)
    await page.setViewportSize({ width: 900, height: 900 })
    await page.goto('/')
    await expect(page.locator('.intro')).toBeVisible()
    const g = await geometry(page)
    expect(g.about.width).toBeCloseTo(600, 0)
    expect(g.about.left + g.about.width / 2).toBeCloseTo(450, 0)
    expect(g.font).toBe(18)
    expect(g.intro.right).toBeLessThanOrEqual(g.portrait.left + 1)
  })
})

test.describe('Houzz badges when the page is one column', () => {
  test.skip(({ isMobile }) => isMobile, 'viewport is set explicitly')
  for (const width of [320, 412, 800]) {
    test(`${width}px: 2019 and 2020 are the same size, on one line, centred`, async ({ page }) => {
      await stubFonts(page)
      await page.setViewportSize({ width, height: 900 })
      await page.goto('/')
      const a = (await page.locator('.badge--houzz2019').boundingBox())!
      const b = (await page.locator('.badge--houzz2020').boundingBox())!
      const idea = (await page.locator('.badge--idea').boundingBox())!
      expect(a.y).toBeCloseTo(b.y, 0)
      expect(a.width).toBeCloseTo(b.width, 0)
      expect(a.height).toBeCloseTo(b.height, 0)
      expect(a.x + a.width).toBeLessThan(b.x)
      expect(b.x - (a.x + a.width)).toBeCloseTo(8, 0)
      // symmetric about the page centre
      expect(a.x).toBeCloseTo(width - (b.x + b.width), 0)
      expect(idea.width).toBeCloseTo(227, 0) // keeps its size and is not stretched
      // below the Idea badge, not beside it
      expect(a.y).toBeGreaterThanOrEqual(idea.y + idea.height)
    })
  }
})

test.describe('Years of practice in the text about herself', () => {
  // practice started in 2008; the number and the word follow the current year
  for (const [date, phrase] of [
    ['2026-12-27', 'более 18 лет'],
    ['2027-01-01', 'более 19 лет'],
    ['2029-06-15', 'более 21 года '],
    ['2030-06-15', 'более 22 лет'],
    ['2033-06-15', 'более 25 лет'],
    ['2039-06-15', 'более 31 года '],
  ]) {
    test(`${date}: «${phrase.trim()}»`, async ({ page }) => {
      await page.clock.setFixedTime(new Date(`${date}T12:00:00`))
      await page.goto('/')
      await expect(page.locator('.intro__story')).toContainText(`и уже ${phrase}`)
      await expect(page.locator('.intro__story')).not.toContainText('более 10 лет')
    })
  }
})
