// Local-only browser acceptance. Install the pinned test dependency outside the site.
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const { spawn } = require('node:child_process');
const { setTimeout: delay } = require('node:timers/promises');
const { chromium, expect } = require(process.env.PLAYWRIGHT_TEST_MODULE || '@playwright/test');

async function main() {
  const root = path.resolve(__dirname, '..');
  const server = spawn('python3', ['-u', '-m', 'http.server', '4173', '--bind', '127.0.0.1'], {
    cwd: root, stdio: 'ignore',
  });
  let browser;
  try {
    let ready = false;
    for (let attempt = 0; attempt < 50; attempt += 1) {
      if (server.exitCode !== null) throw new Error('Local server exited before acceptance');
      try { ready = (await fetch('http://127.0.0.1:4173/')).ok; } catch {}
      if (ready) break;
      await delay(100);
    }
    assert.ok(ready, 'Local server must start');
    browser = await chromium.launch();
    const pages = fs.readdirSync(root).filter(name => name.endsWith('.html')).sort();
    assert.equal(pages.length, 13, 'Update the explicit page inventory for added/removed pages');
    for (const width of [1280, 390]) {
      const context = await browser.newContext({ viewport: { width, height: 900 } });
      await context.route('**/*', route => new URL(route.request().url()).origin === 'http://127.0.0.1:4173'
        ? route.continue() : route.abort());
      for (const name of pages) {
        const page = await context.newPage();
        const errors = [];
        page.on('pageerror', error => errors.push(error.message));
        const response = await page.goto(`http://127.0.0.1:4173/${name}`, { waitUntil: 'load' });
        assert.equal(response.status(), 200);
        await expect(page.locator('body')).toBeVisible();
        const overflow = await page.evaluate(() => document.documentElement.scrollWidth - document.documentElement.clientWidth);
        assert.ok(overflow <= 0, `${name} overflows at ${width}px by ${overflow}px`);
        const broken = await page.locator('img').evaluateAll(images => images.filter(image =>
          new URL(image.src).origin === location.origin && image.complete && image.naturalWidth === 0
        ).map(image => image.getAttribute('src')));
        assert.deepEqual(broken, [], `${name} has broken local images`);
        if (width === 390) {
          const menu = page.locator('button.responsive');
          await menu.click();
          await expect(menu).toHaveAttribute('aria-expanded', 'true');
          await expect(page.locator('.nav-menu')).toBeVisible();
          await menu.click();
          await expect(menu).toHaveAttribute('aria-expanded', 'false');
        }
        if (name === 'houseiq.html') {
          const viewer = page.locator('.slide-viewer');
          await viewer.getByRole('button', { name: 'Next slide', exact: true }).click();
          await expect(viewer.locator('.slide-count')).toHaveText('2 / 27');
          const expand = viewer.locator('.slide-expand');
          if (width <= 991) {
            await expand.click();
            await expect(page.locator('.slide-lightbox')).toBeVisible();
            await page.getByRole('button', { name: 'Close full screen', exact: true }).click();
            await expect(page.locator('.slide-lightbox')).toBeHidden();
          } else {
            await expect(expand).toBeHidden();
          }
        }
        assert.deepEqual(errors, [], `${name} script errors at ${width}px`);
        console.log(`PASS ${width}px ${name}`);
        await page.close();
      }
      await context.close();
    }
    console.log('PASS: 26 local page/viewport checks, 13 mobile menus and slide navigation at both widths, and phone-only full-screen controls. External services blocked.');
  } finally {
    if (browser) await browser.close();
    server.kill('SIGTERM');
  }
}
main().catch(error => { console.error(error); process.exitCode = 1; });
