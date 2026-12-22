// Draws link-preview.html as public/link-preview.png. It needs no FSM: it uses the site's own logo, colors and dashboard picture.
import { chromium } from 'playwright';

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1200, height: 630 } });
await page.goto(new URL('link-preview.html', import.meta.url).href);
await page.evaluate(() => document.fonts.ready);
const wide = await page.$$eval('h1, p', (all) => all.filter((e) => e.scrollWidth > e.clientWidth).map((e) => e.textContent));
if (wide.length) throw new Error(`doesn't fit: ${wide}`);
await page.screenshot({ path: new URL('../../public/link-preview.png', import.meta.url).pathname });
await browser.close();
