import { chromium } from 'playwright'
const browser = await chromium.launch({
  executablePath: process.env.CHROMIUM || '/usr/bin/chromium',
  args: ['--no-sandbox'],
})
const page = await browser.newPage()
page.on('pageerror', (e) => console.error(e.message))
await page.goto(process.env.BASE_URL || 'http://localhost:3100')
for (const width of [1440, 375, 768, 1024]) {
  await page.setViewportSize({ width, height: width === 375 ? 875 : 990 })
  await page.evaluate(() => document.fonts.ready)
  await page.waitForTimeout(550)
  await page.screenshot({ path: 'screens/' + width + '.jpg', quality: 89 })
}
await browser.close()
