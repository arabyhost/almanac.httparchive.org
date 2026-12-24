import { chromium } from 'playwright';
const b = await chromium.launch();
const P = [['home','/ar/2025/'],['toc','/ar/2025/table-of-contents'],['chapter','/ar/2025/ecommerce'],['people','/ar/2025/contributors'],['search','/ar/search?q=web'],['en','/en/2025/ecommerce'],['enhome','/en/2025/'],['enpeople','/en/2025/contributors'],['missing','/ar/2025/nothing']];
for (const w of [1300, 800, 390]) {
  const c = await b.newContext({ viewport: { width: w, height: 900 } });
  for (const [n, u] of P) {
    const p = await c.newPage(); const r = await p.goto('http://127.0.0.1:8080' + u, { waitUntil: 'load' }); await p.waitForTimeout(800);
    const o = await p.evaluate(() => [document.documentElement.dir, document.documentElement.scrollWidth, innerWidth]);
    console.log(w, n, r.status(), JSON.stringify(o));
    if (n === 'chapter') { const H = await p.evaluate(() => document.documentElement.scrollHeight); for (let i = 0; i * 900 < Math.min(H, w === 390 ? 3600 : 8100); i++) { await p.evaluate(y => scrollTo(0, y), i * 900); await p.waitForTimeout(250); await p.screenshot({ path: `${w}-${n}-${String(i).padStart(2, '0')}.png` }); }
      await p.evaluate(() => scrollTo(0, document.documentElement.scrollHeight)); await p.waitForTimeout(300); await p.screenshot({ path: `${w}-${n}-end.png` });
      await p.evaluate(() => { const e = document.querySelector('.authors'); e && e.scrollIntoView(); }); await p.waitForTimeout(300); await p.screenshot({ path: `${w}-${n}-authors.png` }); }
    else await p.screenshot({ path: `${w}-${n}.png`, fullPage: n === 'home' || n === 'toc' || n === 'enhome' });
    if (n === 'home') { const m = w > 1160 ? '.table-of-contents .nav-dropdown-btn' : '.menu-btn'; const e = p.locator(m).first(); await p.evaluate(() => scrollTo(0, 0)); await e.click().catch(x => console.log('no menu', String(x).slice(0, 80))); await p.waitForTimeout(400); await p.screenshot({ path: `${w}-menu.png` }); }
    await p.close();
  }
  await c.close();
}
await b.close();
