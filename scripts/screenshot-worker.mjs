import { chromium } from 'playwright'
import fs from 'node:fs'
import path from 'node:path'

function parseArgs(argv) {
  const args = {}
  for (const item of argv.slice(2)) {
    const idx = item.indexOf('=')
    if (item.startsWith('--') && idx > 2) {
      args[item.slice(2, idx)] = item.slice(idx + 1)
    }
  }
  return args
}

const VIEWPORTS = {
  mobile: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true },
  mobile_large: { width: 430, height: 932, deviceScaleFactor: 2, isMobile: true },
  tablet: { width: 768, height: 1024, deviceScaleFactor: 2, isMobile: false },
  desktop: { width: 1440, height: 900, deviceScaleFactor: 1, isMobile: false },
}

async function main() {
  const args = parseArgs(process.argv)
  const targetUrl = args.url || ''
  const viewportKey = args.viewport || 'mobile'
  const mode = args.mode || 'viewport'
  const scrollY = Math.max(0, Number(args.scrollY || 0))
  const openCover = args.openCover === '1'
  const outPath = args.out || ''

  if (!targetUrl || !outPath) {
    console.error('Missing required --url or --out parameter.')
    process.exit(1)
  }

  // SSRF Protection: Strictly allow local template-preview URLs only
  let parsed
  try {
    parsed = new URL(targetUrl)
  } catch {
    console.error('Invalid preview URL.')
    process.exit(1)
  }

  if (
    !['http:', 'https:'].includes(parsed.protocol) ||
    !['localhost', '127.0.0.1'].includes(parsed.hostname) ||
    !parsed.pathname.startsWith('/template-preview/')
  ) {
    console.error('Blocked by SSRF policy: only local /template-preview/ URLs are permitted.')
    process.exit(1)
  }

  const vp = VIEWPORTS[viewportKey] || VIEWPORTS.mobile
  fs.mkdirSync(path.dirname(outPath), { recursive: true })

  let browser
  try {
    browser = await chromium.launch({
      headless: true,
      args: ['--no-sandbox', '--disable-dev-shm-usage'],
    })

    const context = await browser.newContext({
      viewport: { width: vp.width, height: vp.height },
      deviceScaleFactor: vp.deviceScaleFactor,
      isMobile: vp.isMobile,
      reducedMotion: 'reduce',
    })

    const page = await context.newPage()
    page.setDefaultTimeout(30000)

    await page.goto(targetUrl, { waitUntil: 'load', timeout: 35000 })

    // Give async component + template initial loader time to mount, then wait until loading overlay clears
    await page.waitForTimeout(1200)
    await page
      .waitForFunction(
        () => {
          const text = (document.body?.innerText || '').trim()
          const hasContent = document.querySelectorAll('h1, h2, button, img').length > 0
          return (
            hasContent &&
            text.length > 20 &&
            !text.includes('Memuat Undangan') &&
            !text.includes('Menyiapkan')
          )
        },
        { timeout: 12000 }
      )
      .catch(() => {})

    // Wait for fonts and all images to finish loading
    await page.evaluate(async () => {
      if (document.fonts && document.fonts.ready) {
        await document.fonts.ready
      }
      const imgs = Array.from(document.querySelectorAll('img'))
      imgs.forEach((img) => {
        if (img.loading === 'lazy') img.loading = 'eager'
      })
      await Promise.all(
        imgs.map(
          (img) =>
            new Promise((resolve) => {
              if (img.complete) return resolve(true)
              img.addEventListener('load', () => resolve(true), { once: true })
              img.addEventListener('error', () => resolve(true), { once: true })
              setTimeout(() => resolve(true), 5000)
            })
        )
      )
      document.documentElement.classList.add('svara-screenshot-ready')
    })

    // If user already opened the cover in emulator (or requested openCover), click the open button
    if (openCover) {
      const openBtn = page
        .locator('button, a')
        .filter({ hasText: /Buka Undangan|Open|Enter|Let's Celebrate/i })
        .first()
      if ((await openBtn.count()) > 0) {
        await openBtn.click().catch(() => {})
        await page.waitForTimeout(800)
      }
    }

    // Scroll to the exact Y position the user positioned in the emulator
    if (scrollY > 0) {
      await page.evaluate((y) => {
        window.scrollTo({ top: y, behavior: 'instant' })
      }, scrollY)
      await page.waitForTimeout(400)
    }

    // Deterministic settle pause for layout/paint
    await page.waitForTimeout(500)

    const fullPage = mode === 'full_page'
    await page.screenshot({
      path: outPath,
      type: 'jpeg',
      quality: 92,
      fullPage,
    })

    const dimensions = await page.evaluate((isFull) => {
      return {
        width: window.innerWidth,
        height: isFull ? document.documentElement.scrollHeight : window.innerHeight,
      }
    }, fullPage)

    console.log(
      JSON.stringify({
        width: dimensions.width * vp.deviceScaleFactor,
        height: dimensions.height * vp.deviceScaleFactor,
        path: outPath,
      })
    )
  } finally {
    if (browser) {
      await browser.close()
    }
  }
}

main().catch((err) => {
  console.error(err?.message || String(err))
  process.exit(1)
})
