// ============================================
// Functional test: opens the app in a real (headless) browser and uses it
// like a shopper would. Optional: it needs Playwright and a Chrome browser.
//
//   npm install playwright        (once)
//   npx playwright install chromium   (once, if you have no Chrome)
//   node tests/functional.js
//
// Set CHROME_PATH to use an installed Chrome instead. Set AXE_PATH to the
// file axe.min.js (from the axe-core package) to add accessibility checks.
// ============================================
const http = require('http'), fs = require('fs'), path = require('path');
const { chromium } = require('playwright');
const dir = path.join(__dirname, '..');
const TYPES = { '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json',
  '.webmanifest': 'application/manifest+json', '.png': 'image/png', '.woff2': 'font/woff2', '.svg': 'image/svg+xml' };

const server = http.createServer((req, res) => {
  const url = decodeURIComponent(req.url.split('?')[0]);
  const file = path.join(dir, url === '/' ? 'index.html' : url);
  if (!file.startsWith(dir) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) { res.writeHead(404); return res.end(); }
  res.writeHead(200, { 'Content-Type': TYPES[path.extname(file)] || 'application/octet-stream' });
  fs.createReadStream(file).pipe(res);
});

const results = [];
async function step(name, fn) {
  try { await fn(); results.push(['ok  ', name]); }
  catch (e) { results.push(['FAIL', `${name}: ${e.message.split('\n')[0]}`]); }
}
const expect = (cond, msg) => { if (!cond) throw new Error(msg); };

(async () => {
  await new Promise(r => server.listen(0, r));
  const base = `http://127.0.0.1:${server.address().port}/`;
  const browser = await chromium.launch(process.env.CHROME_PATH ? { executablePath: process.env.CHROME_PATH } : {});
  const context = await browser.newContext({ viewport: { width: 390, height: 844 }, acceptDownloads: true });
  const page = await context.newPage();
  const errors = [], external = [];
  page.on('pageerror', e => errors.push(e.message));
  page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('request', r => { if (!r.url().startsWith(base)) external.push(r.url()); });

  const check = async (garment, label) => {
    await page.goto(base + '#check');
    await page.selectOption('#garment-type', garment);
    await page.fill('#composition-input', label);
    await page.click('#check-btn');
    await page.waitForSelector('#check-result .answer');
  };

  await page.goto(base);
  await page.waitForSelector('#garment-type option[value="tshirt"]', { state: 'attached' });

  await step('Opens on the Check, with the new message', async () => {
    expect(await page.isVisible('#v-check'), 'Check view not visible');
    expect((await page.textContent('#v-check .view-lede')).includes("Know what you're buying"), 'lede text missing');
  });
  await step('Shop is renamed Buying Guide', async () => {
    expect((await page.textContent('.nav-item[data-view="shop"]')).trim() === 'Guide', 'nav label');
    await page.click('.nav-item[data-view="shop"]');
    expect((await page.textContent('#shop-title')).trim() === 'Buying Guide', 'view title');
  });
  await step('Women/Men: lists change and Wardrobe follows', async () => {
    await page.goto(base + '#check');
    await page.check('input[name="who"][value="men"]');
    const men = await page.$$eval('#garment-type option', os => os.map(o => o.value));
    expect(men.includes('tie') && !men.includes('leggings'), 'men list wrong');
    await page.check('input[name="who"][value="women"]');
    const women = await page.$$eval('#garment-type option', os => os.map(o => o.value));
    expect(women.includes('leggings') && !women.includes('tie'), 'women list wrong');
    await page.goto(base + '#wardrobe');
    expect(await page.getAttribute('#wardrobe-for .who-btn[data-for="women"]', 'aria-pressed') === 'true', 'wardrobe not on women');
  });
  await step('A result has every section, a scale and sources', async () => {
    await check('coat', 'Shell: 80% wool, 20% polyamide. Lining: 100% viscose');
    const text = await page.textContent('#check-result');
    ['Promising composition', 'What works', 'Limitation', 'Full assessment', 'Breakdown', 'Checks before buying', 'Care',
      'Limits of this assessment', 'Evidence', 'Rule COA-01'].forEach(t => expect(text.includes(t), `missing "${t}"`));
    expect(await page.getAttribute('.scale', 'aria-label') === 'Assessment: Promising composition, 3 of 3', 'scale label');
    expect(await page.$$eval('#check-result .src-list a', a => a.length) > 0, 'no source links');
    expect(!/\b(High|Moderate|Low)\b/.test(text), 'old High/Moderate/Low ratings still shown');
  });
  await step('Example chips work', async () => {
    await page.goto(base + '#check');
    await page.click('.example-chip >> nth=1');
    await page.waitForSelector('#check-result .answer');
    expect((await page.textContent('#check-result')).includes('Suitable with considerations'), 'wool/acrylic example');
  });
  await step('Missing main fabric is explained', async () => {
    await check('coat', 'Lining: 100% viscose');
    expect((await page.textContent('#check-result')).includes('The main fabric is missing'), 'message');
    expect((await page.textContent('#check-result')).includes('Not enough information to assess'), 'label');
  });
  await step('Lining total is checked separately', async () => {
    await check('coat', 'Shell: 100% wool. Lining: 60% viscose');
    expect((await page.textContent('#check-result')).includes('lining adds up to 60%'), 'message');
  });
  await step('Negative and missing percentages are explained', async () => {
    await check('tshirt', '-20% cotton, 120% polyester');
    expect((await page.textContent('#check-result')).includes("can't be negative"), 'negative');
    await check('tshirt', '80% wool, polyamide');
    expect((await page.textContent('#check-result')).includes('polyamide has no percentage'), 'missing %');
  });
  await step('Spelling suggestion fixes the label', async () => {
    await check('tshirt', '95% cottn, 5% elastane');
    await page.click('[data-fix]');
    await page.waitForSelector('#check-result .v-well');
  });
  await step('Online mode changes the checks', async () => {
    await page.goto(base + '#check');
    await page.check('input[name="mode"][value="online"]');
    await check('tshirt', '100% cotton');
    expect((await page.textContent('#check-result')).includes('Check online'), 'online label');
    await page.check('input[name="mode"][value="shop"]');
  });
  await step('Save a find, then export and import it', async () => {
    await check('jeans', '98% cotton, 2% elastane');
    await page.click('#save-open');
    await page.fill('#sf-name', 'Test jeans');
    await page.click('.save-form button[type="submit"]');
    await page.goto(base + '#saved');
    expect((await page.textContent('#saved-list')).includes('Test jeans'), 'not saved');
    const [download] = await Promise.all([page.waitForEvent('download'), page.click('#export-btn')]);
    const file = await download.path();
    const data = JSON.parse(fs.readFileSync(file, 'utf8'));
    expect(JSON.stringify(data).includes('Test jeans'), 'export missing find');
    await page.evaluate(() => localStorage.clear());
    await page.reload();
    await page.goto(base + '#saved');
    await page.setInputFiles('#import-file', file);
    await page.waitForFunction(() => document.querySelector('#saved-list').textContent.includes('Test jeans'));
  });
  await step('Library shows evidence levels and the sources page', async () => {
    await page.goto(base + '#library');
    expect(await page.$$eval('#lib-fibres .ev-level', e => e.length) > 30, 'few evidence badges');
    await page.click('.chip[data-sub="lib-about"]');
    expect(await page.$$eval('#lib-about .src-list li', e => e.length) === 13, 'sources list');
  });
  await step('No requests to other sites while analytics is off', async () => {
    expect(external.length === 0, `external requests: ${external.slice(0, 3).join(', ')}`);
  });
  if (process.env.AXE_PATH) {
    await step('Accessibility (axe-core): no serious issues on Check result and Library', async () => {
      await check('coat', 'Shell: 80% wool, 20% polyamide. Lining: 100% viscose');
      await page.click('.more summary');
      for (const where of ['#check', '#library']) {
        if (where !== '#check') await page.goto(base + where);
        await page.addScriptTag({ path: process.env.AXE_PATH });
        const r = await page.evaluate(async () => (await axe.run()).violations.filter(v => ['serious', 'critical'].includes(v.impact)).map(v => v.id));
        expect(r.length === 0, `${where}: ${r.join(', ')}`);
      }
    });
  }
  await step('No script errors', async () => { expect(errors.length === 0, errors.slice(0, 3).join(' | ')); });

  await browser.close(); server.close();
  results.forEach(([s, n]) => console.log(s, n));
  const failed = results.filter(r => r[0] === 'FAIL').length;
  console.log(failed ? `\n${failed} of ${results.length} failed` : `\nAll ${results.length} functional checks passed`);
  process.exit(failed ? 1 : 0);
})();
