import { chromium } from 'playwright'
import { AxeBuilder } from '@axe-core/playwright'
import assert from 'node:assert/strict'
import fs from 'node:fs'
const base = process.env.BASE_URL || 'http://localhost:3000'
const browser = await chromium.launch({
  ...(process.env.CHROMIUM ? { executablePath: process.env.CHROMIUM } : {}),
})
const context = await browser.newContext({ baseURL: base, reducedMotion: 'reduce' })
const page = await context.newPage()
page.setDefaultTimeout(6000)
const failures = new Set(),
  links = new Set(),
  titles = new Set()
page.on('pageerror', (e) => failures.add(e.message))
page.on('response', (r) => {
  if (r.status() >= 400 && r.request().resourceType() === 'image') failures.add(r.url())
})
fs.mkdirSync('screens', { recursive: true })
try {
  const sitemap = await (await context.request.get('/sitemap.xml')).text()
  const paths = [...sitemap.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => new URL(m[1]).pathname)
  assert(paths.length >= 12)
  for (const width of [1440, 375, 768, 1024]) {
    await page.setViewportSize({ width, height: width === 375 ? 840 : 960 })
    for (const path of [...paths, '/missing-page']) {
      const response = await page.goto(path)
      if (response.status() !== (path === '/missing-page' ? 404 : 200))
        failures.add(path + ' ' + response.status())
      await page.evaluate(async () => {
        await document.fonts.ready
        await Promise.all(
          [...document.images].map((img) => {
            img.loading = 'eager'
            return img.decode().catch(() => {})
          }),
        )
      })
      const issues = await page.evaluate(() => {
        const errors = []
        if (document.documentElement.scrollWidth > innerWidth) errors.push('overflow')
        for (const el of document.querySelectorAll(
          'a,button,h1,h2,h3,p,img,input,select,textarea,li,blockquote',
        )) {
          if (!el.getClientRects().length || el.closest('.sr-only,.skip')) continue
          const box = el.getBoundingClientRect()
          if ((box.x < -1 || box.right > innerWidth + 1) && !el.closest('.hero img'))
            errors.push(el.outerHTML.slice(0, 95))
          if (el.tagName === 'IMG' && !el.naturalWidth) errors.push('image ' + el.src)
        }
        if (document.querySelectorAll('h1').length !== 1) errors.push('h1')
        return errors
      })
      if (issues.length) failures.add(width + ' ' + path + ' ' + issues.join(','))
      if (width === 1440 && path !== '/missing-page') {
        const title = await page.title()
        if (titles.has(title)) failures.add('duplicate title ' + title)
        titles.add(title)
        for (const selector of [
          'link[rel=canonical]',
          'meta[name=description]',
          'meta[property="og:image"]',
        ])
          assert(await page.locator(selector).count(), path + ' ' + selector)
        for (const link of await page
          .locator('a[href^="/"]')
          .evaluateAll((as) => as.map((a) => a.getAttribute('href').split('#')[0])))
          links.add(link)
      }
      if (
        [1440, 375].includes(width) &&
        [
          '/',
          '/about',
          '/teachings',
          '/contact',
          '/reflections',
          '/outreach',
          '/events',
          '/testimonials',
          '/teachings/biblical-basis',
          '/events/exceed-2026',
          '/mission',
          '/get-involved',
        ].includes(path)
      ) {
        const result = await new AxeBuilder({ page })
          .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
          .analyze()
        for (const v of result.violations)
          failures.add(
            path +
              ' ' +
              v.id +
              ' ' +
              v.nodes.slice(0, 2).map((n) => n.target + ':' + n.failureSummary.slice(0, 130)),
          )
      }
      if ([1440, 375].includes(width) || path === '/')
        await page.screenshot({
          path: 'screens/' + width + (path === '/' ? '' : path.replaceAll('/', '-')) + '.jpg',
          fullPage: true,
          quality: 82,
        })
    }
    console.log(width, 'checked', paths.length + 1, 'pages', failures.size, 'issues')
  }
  for (const link of links)
    if (!paths.includes(link) && !(await context.request.get(link)).ok())
      failures.add('broken link ' + link)
  for (const old of [
    'sample-page',
    'welcome-to-pietas-teachings',
    'basic-questions-for-reflections',
    'foreign-outreaches',
    'pietas-exceed-seminar-2026',
  ]) {
    const response = await context.request.get('/' + old, { maxRedirects: 0 })
    assert.equal(response.status(), 308)
    assert(paths.includes(response.headers().location))
  }
  await page.goto('/')
  await page.getByRole('button', { name: 'Next slide' }).click()
  await page.getByText('Read Reflections').waitFor()
  await page.getByRole('button', { name: 'Previous slide' }).click()
  await page.locator('.drop').first().focus()
  await page.keyboard.press('Enter')
  await page.keyboard.press('Tab')
  assert.equal(await page.evaluate(() => document.activeElement.textContent), 'Our History')
  await page.keyboard.press('Escape')
  assert.equal(await page.locator('.drop').first().getAttribute('aria-expanded'), 'false')
  await page.setViewportSize({ width: 375, height: 830 })
  await page.locator('#hamburger').click()
  await page.getByRole('button', { name: 'Teachings' }).click()
  await page.locator('nav').getByText('Teaching Library').click()
  await page.waitForURL('**/teachings')
  await page.getByRole('searchbox').fill('seven steps')
  await page.getByText('1 resource', { exact: true }).waitFor()
  await page.getByLabel('Format').selectOption('PDF')
  await page.getByText('0 resources').waitFor()
  await page.getByText('Clear filters').click()
  await page.getByLabel('Category').selectOption('Foundations')
  assert.equal(await page.locator('.resource').count(), 4)
  await page.goto('/outreach')
  await page.locator('.countries').getByText('Finland').click()
  await page.locator('.profile h3').getByText('Finland').waitFor()
  for (const pin of await page.locator('.world button').all()) {
    await pin.click()
    assert.equal(await pin.getAttribute('aria-pressed'), 'true')
  }
  await page.locator('.world button[title="India"]').click()
  await page.locator('.profile h3').getByText('India').waitFor()
  await page.goto('/contact')
  assert(await page.getByRole('button', { name: 'Send inquiry' }).isDisabled())
  assert.equal((await context.request.post('/api/inquiry', { data: {} })).status(), 503)
  await page.goto('/reflections')
  await page.emulateMedia({ media: 'print' })
  assert.equal(await page.locator('.questions li').count(), 7)
  assert(!(await page.locator('header').isVisible()))
  console.log('Interactions passed.', [...failures])
  assert.equal(failures.size, 0)
} finally {
  await browser.close()
}
